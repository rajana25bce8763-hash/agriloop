import { supabase } from '../supabaseClient';
import { Product, CartItem, PlacedOrder } from '../types';
import { CORE_PRODUCTS } from '../data/products';

/**
 * 1. PRODUCTS
 * Fetches products from Supabase 'products' table.
 * Falls back to local CORE_PRODUCTS if the table is empty or pending setup.
 */
export async function fetchProductsFromSupabase(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('price', { ascending: true });

    if (error || !data || data.length === 0) {
      return CORE_PRODUCTS;
    }

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      titleTelugu: item.title_telugu || item.titleTelugu || '',
      price: Number(item.price),
      unit: item.unit || 'kg',
      subtitle: item.subtitle || '',
      subtitleTelugu: item.subtitle_telugu || item.subtitleTelugu || '',
      image: item.image,
      category: item.category || 'General',
      categoryTelugu: item.category_telugu || item.categoryTelugu || '',
    }));
  } catch {
    return CORE_PRODUCTS;
  }
}

/**
 * 2. CART ITEMS (CRUD)
 * Handles user cart items synced to Supabase with RLS (auth.uid() = user_id).
 */

// Load user's cart items from Supabase
export async function fetchUserCartFromSupabase(
  userId: string,
  allProducts: Product[]
): Promise<CartItem[]> {
  try {
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', userId);

    if (error || !data) return [];

    const items: CartItem[] = [];
    for (const row of data) {
      const product = allProducts.find((p) => p.id === row.product_id);
      if (product) {
        items.push({
          product,
          quantity: Number(row.quantity) || 1,
        });
      }
    }
    return items;
  } catch (err) {
    console.error('Error loading cart from Supabase:', err);
    return [];
  }
}

// Create or update item in cart
export async function syncCartItemToSupabase(
  userId: string,
  productId: string,
  quantity: number
): Promise<boolean> {
  try {
    if (quantity <= 0) {
      await removeCartItemFromSupabase(userId, productId);
      return true;
    }

    // Upsert into cart_items
    const { error } = await supabase.from('cart_items').upsert(
      {
        user_id: userId,
        product_id: productId,
        quantity,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,product_id' }
    );

    if (error) {
      console.warn('Supabase cart sync warning:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Supabase cart sync failed:', err);
    return false;
  }
}

// Delete item from cart
export async function removeCartItemFromSupabase(
  userId: string,
  productId: string
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId)
      .eq('product_id', productId);

    return !error;
  } catch {
    return false;
  }
}

// Clear all items in user's cart
export async function clearUserCartInSupabase(userId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId);

    return !error;
  } catch {
    return false;
  }
}

/**
 * 3. ORDERS (CRUD)
 * Stores and manages customer orders in Supabase with RLS.
 */

// Create new order
export async function saveOrderToSupabase(
  order: PlacedOrder,
  userId?: string
): Promise<boolean> {
  try {
    const { error } = await supabase.from('orders').insert({
      order_reference: order.orderId,
      user_id: userId || null,
      items: order.items,
      shipping_address: order.shippingAddress,
      payment_method: order.paymentMethod,
      upi_id: order.upiId || null,
      subtotal: order.subtotal,
      shipping_fee: order.shippingFee,
      total: order.total,
      order_date: order.orderDate,
      estimated_delivery: order.estimatedDelivery,
      status: 'Confirmed',
    });

    if (error) {
      console.warn('Could not save order to Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('Error saving order to Supabase:', err);
    return false;
  }
}

// Load user's past orders
export async function fetchUserOrdersFromSupabase(
  userId: string
): Promise<PlacedOrder[]> {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];

    return data.map((row: any) => ({
      orderId: row.order_reference,
      items: row.items || [],
      shippingAddress: row.shipping_address,
      paymentMethod: row.payment_method,
      upiId: row.upi_id,
      subtotal: Number(row.subtotal),
      shippingFee: Number(row.shipping_fee),
      total: Number(row.total),
      orderDate: row.order_date,
      estimatedDelivery: row.estimated_delivery,
    }));
  } catch {
    return [];
  }
}

// Delete / Cancel user order
export async function deleteOrderFromSupabase(
  orderReference: string,
  userId: string
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('order_reference', orderReference)
      .eq('user_id', userId);

    return !error;
  } catch {
    return false;
  }
}

/**
 * 4. CONTACT INQUIRIES
 */
export async function saveContactInquiryToSupabase(
  inquiry: { name: string; email: string; message: string },
  userId?: string
): Promise<boolean> {
  try {
    const { error } = await supabase.from('contact_messages').insert({
      user_id: userId || null,
      name: inquiry.name,
      email: inquiry.email,
      message: inquiry.message,
    });

    return !error;
  } catch {
    return false;
  }
}
