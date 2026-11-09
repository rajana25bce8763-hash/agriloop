/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { CORE_PRODUCTS } from './data/products';
import { Product, CartItem, PlacedOrder } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { CoreValues } from './components/CoreValues';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ContactModal } from './components/ContactModal';
import { OrdersModal } from './components/OrdersModal';
import { Toast } from './components/Toast';
import { CheckoutPage } from './components/CheckoutPage';
import { OrderConfirmation } from './components/OrderConfirmation';
import { AuthPage } from './components/AuthPage';
import { supabase } from './supabaseClient';
import {
  fetchProductsFromSupabase,
  fetchUserCartFromSupabase,
  syncCartItemToSupabase,
  removeCartItemFromSupabase,
  clearUserCartInSupabase,
  saveOrderToSupabase,
} from './services/supabaseService';
import farmSunsetBg from './assets/images/farm_sunset_bg.png';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'checkout' | 'confirmation' | 'auth'>('home');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [user, setUser] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>(CORE_PRODUCTS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);

  // Check URL paths and listen for Supabase auth state changes
  useEffect(() => {
    // Check initial path for /signin or /signup
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path === '/signin' || hash === '#signin') {
      setCurrentView('auth');
      setAuthMode('signin');
    } else if (path === '/signup' || hash === '#signup') {
      setCurrentView('auth');
      setAuthMode('signup');
    }

    // Check active session from Supabase
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen to Supabase auth events (SIGNED_IN, SIGNED_OUT, etc.)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Load products from Supabase (with fallback to CORE_PRODUCTS)
  useEffect(() => {
    fetchProductsFromSupabase().then((data) => {
      if (data && data.length > 0) {
        setProducts(data);
      }
    });
  }, []);

  // Sync user cart with Supabase upon authentication
  useEffect(() => {
    if (user?.id) {
      fetchUserCartFromSupabase(user.id, products).then((remoteCart) => {
        if (remoteCart && remoteCart.length > 0) {
          setCartItems(remoteCart);
        }
      });
    }
  }, [user?.id, products]);

  // Monitor scroll to dock search bar into the sticky header when scrolled down
  useEffect(() => {
    const handleScroll = () => {
      // Reveal search bar in sticky header once user scrolls down past 110px
      setIsScrolledPastHero(window.scrollY > 110);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Sign Out
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setToastMessage('Signed out successfully');
    setTimeout(() => {
      setToastMessage((c) => (c === 'Signed out successfully' ? null : c));
    }, 2000);
  };

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthMode(mode);
    window.history.pushState({}, '', `/${mode}`);
    setCurrentView('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add product to cart with feedback toast & Supabase sync
  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      const newQty = existing ? existing.quantity + 1 : 1;
      if (user?.id) {
        syncCartItemToSupabase(user.id, product.id, newQty);
      }
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { product, quantity: 1 }];
    });

    // Subtle toast notification with English & Telugu product name and Rupee price
    const msg = `Added ${product.title} (${product.titleTelugu}) · ₹${product.price}/${product.unit}`;
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2500);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prevItems) => {
      const itemToUpdate = prevItems.find((item) => item.product.id === productId);
      if (itemToUpdate && user?.id) {
        const newQty = itemToUpdate.quantity + delta;
        if (newQty <= 0) {
          removeCartItemFromSupabase(user.id, productId);
        } else {
          syncCartItemToSupabase(user.id, productId, newQty);
        }
      }
      return prevItems
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (productId: string) => {
    if (user?.id) {
      removeCartItemFromSupabase(user.id, productId);
    }
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
  };

  const handleClearCart = () => {
    if (user?.id) {
      clearUserCartInSupabase(user.id);
    }
    setCartItems([]);
  };

  const scrollToShop = () => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const shopEl = document.getElementById('shop');
        if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const shopEl = document.getElementById('shop');
      if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Handle Checkout submission: saves to Supabase and clears cart
  const handleOrderPlaced = async (order: PlacedOrder) => {
    setPlacedOrder(order);
    setCartItems([]);
    setCurrentView('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Save order record to Supabase
    await saveOrderToSupabase(order, user?.id);
    if (user?.id) {
      await clearUserCartInSupabase(user.id);
    }
  };

  // Return to shopping from confirmation
  const handleContinueShopping = () => {
    setPlacedOrder(null);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If in Auth (Sign In / Sign Up) view
  if (currentView === 'auth') {
    return (
      <AuthPage
        initialMode={authMode}
        onNavigateHome={() => {
          setCurrentView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  // If in Checkout view
  if (currentView === 'checkout') {
    return (
      <CheckoutPage
        items={cartItems}
        onBackToCart={() => {
          setCurrentView('home');
          setIsCartOpen(true);
        }}
        onOrderPlaced={handleOrderPlaced}
      />
    );
  }

  // If in Order Confirmation view
  if (currentView === 'confirmation' && placedOrder) {
    return (
      <OrderConfirmation
        order={placedOrder}
        onContinueShopping={handleContinueShopping}
      />
    );
  }

  return (
    <div className="min-h-screen text-[#222222] flex flex-col font-sans selection:bg-[#1E4D2B] selection:text-white relative">
      {/* Vivid Agricultural Sunset Background (User-Provided Photo) */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none select-none"
        style={{
          backgroundImage: `url(${farmSunsetBg})`,
        }}
      >
        {/* Subtle, soft translucent scrim to ensure sunset & green crops are vividly clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/20 to-white/35" />
      </div>

      {/* 1. Clean Header with Docking Search Bar and Navigation */}
      <Header
        products={products}
        cartCount={totalCartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        showSearch={isScrolledPastHero}
        user={user}
        onOpenAuth={handleOpenAuth}
        onSignOut={handleSignOut}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 2. Hero Section: Top search bar, headline 'Put your money where the soil is.', Explore Products CTA */}
        <Hero
          products={products}
          onExploreClick={scrollToShop}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddToCart={handleAddToCart}
        />

        {/* 3. Core Values: 3-column Icon + Text */}
        <CoreValues />

        {/* 4. Core Solutions: Responsive grid with English and Telugu names */}
        <ProductGrid
          products={products}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onAddToCart={handleAddToCart}
        />
      </main>

      {/* 5. Minimal Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Interactive Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setCurrentView('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Minimal Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        userId={user?.id}
      />

      {/* Customer Orders History Modal */}
      {user && (
        <OrdersModal
          isOpen={isOrdersOpen}
          onClose={() => setIsOrdersOpen(false)}
          userId={user.id}
        />
      )}

      {/* Subtle Toast Alert on Add to Cart */}
      <Toast
        message={toastMessage}
        onViewCart={() => {
          setToastMessage(null);
          setIsCartOpen(true);
        }}
      />
    </div>
  );
}
