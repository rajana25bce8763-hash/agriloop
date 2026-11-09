import React, { useState, useEffect } from 'react';
import { X, Package, Trash2, Calendar, CreditCard, MapPin, AlertCircle, RefreshCw } from 'lucide-react';
import { PlacedOrder } from '../types';
import { fetchUserOrdersFromSupabase, deleteOrderFromSupabase } from '../services/supabaseService';

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

export const OrdersModal: React.FC<OrdersModalProps> = ({
  isOpen,
  onClose,
  userId,
}) => {
  const [orders, setOrders] = useState<PlacedOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadOrders = async () => {
    setLoading(true);
    const data = await fetchUserOrdersFromSupabase(userId);
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen && userId) {
      loadOrders();
    }
  }, [isOpen, userId]);

  if (!isOpen) return null;

  const handleDelete = async (orderId: string) => {
    if (!window.confirm(`Are you sure you want to cancel order ${orderId}?`)) return;
    setDeletingId(orderId);
    const success = await deleteOrderFromSupabase(orderId, userId);
    if (success) {
      setOrders((prev) => prev.filter((o) => o.orderId !== orderId));
    }
    setDeletingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-[10px] shadow-2xl z-10 border border-[#222222]/10 max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#222222]/8 flex items-center justify-between bg-neutral-50/70">
          <div className="flex items-center gap-2.5">
            <Package className="w-5 h-5 text-[#1E4D2B]" />
            <h2 className="text-lg font-bold text-[#222222]">My Orders</h2>
            <span className="text-xs text-[#222222]/60 tabular-nums">
              ({orders.length} {orders.length === 1 ? 'order' : 'orders'})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadOrders}
              title="Refresh Orders"
              className="p-1.5 text-[#222222]/60 hover:text-[#1E4D2B] transition-colors rounded-full"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#222222]/60 hover:text-[#222222] transition-colors rounded-full"
              aria-label="Close"
            >
              <X className="w-5 h-5 stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {loading ? (
            <div className="py-12 text-center text-sm text-[#222222]/60">
              Loading orders from Supabase...
            </div>
          ) : orders.length === 0 ? (
            <div className="py-12 text-center">
              <Package className="w-12 h-12 text-[#222222]/20 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-[#222222]">No orders placed yet</h3>
              <p className="text-xs text-[#222222]/60 mt-1 max-w-sm mx-auto">
                Your past orders saved in Supabase will appear here with delivery details and cancellation options.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.orderId}
                className="bg-neutral-50/60 rounded-[8px] border border-[#222222]/8 p-5 space-y-3 transition-all hover:bg-neutral-50"
              >
                <div className="flex items-center justify-between border-b border-[#222222]/6 pb-3">
                  <div>
                    <span className="text-xs font-bold text-[#1E4D2B]">
                      {order.orderId}
                    </span>
                    <div className="flex items-center gap-3 text-[11px] text-[#222222]/60 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {order.orderDate}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <CreditCard className="w-3 h-3" />
                        {order.paymentMethod}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-bold text-[#1E4D2B] tabular-nums">
                      ₹{order.total.toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => handleDelete(order.orderId)}
                      disabled={deletingId === order.orderId}
                      title="Cancel / Delete Order"
                      className="p-1.5 text-[#222222]/40 hover:text-red-600 transition-colors cursor-pointer rounded-full"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Items preview */}
                <div className="space-y-1.5 pt-1">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-xs text-[#222222]/80">
                      <span>
                        {item.product.title}{' '}
                        <span className="text-[#1E4D2B]" lang="te">
                          ({item.product.titleTelugu})
                        </span>{' '}
                        × {item.quantity}
                      </span>
                      <span className="tabular-nums font-medium">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Address summary */}
                {order.shippingAddress && (
                  <div className="pt-2 border-t border-[#222222]/6 flex items-start gap-1.5 text-[11px] text-[#222222]/60">
                    <MapPin className="w-3 h-3 text-[#1E4D2B] shrink-0 mt-0.5" />
                    <span className="truncate">
                      Delivering to: {order.shippingAddress.fullName}, {order.shippingAddress.city} (Est: {order.estimatedDelivery})
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
