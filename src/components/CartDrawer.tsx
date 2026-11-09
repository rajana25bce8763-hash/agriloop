import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    onClose();
    onProceedToCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-250">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#222222]/8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[#222222]">Your Cart</h2>
            <span className="text-xs text-[#222222]/60 tabular-nums">
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#222222]/60 hover:text-[#222222] transition-colors rounded-full"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 stroke-[1.75]" />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-[#222222]/60">
            <p className="text-base font-medium text-[#222222]">Your cart is empty.</p>
            <p className="mt-1 text-xs text-[#222222]/60">
              Explore our core biofertilizers and cocopeat to get started.
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-5 py-2 text-xs font-semibold text-[#1E4D2B] border border-[#1E4D2B] rounded-[6px] hover:bg-[#1E4D2B] hover:text-white transition-colors cursor-pointer"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#222222]/6">
            {items.map((item) => (
              <div key={item.product.id} className="py-4 flex gap-4 items-center">
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-16 h-16 object-cover rounded-[6px] border border-[#222222]/8 flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-[#222222] truncate">
                    {item.product.title}
                  </h4>
                  <p className="text-xs text-[#1E4D2B] font-medium truncate" lang="te">
                    {item.product.titleTelugu}
                  </p>
                  <p className="text-xs text-[#222222]/60 mt-0.5 tabular-nums">
                    ₹{item.product.price.toLocaleString('en-IN')} / {item.product.unit}
                  </p>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="inline-flex items-center border border-[#222222]/15 rounded-[4px] px-1.5 py-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="p-1 hover:text-[#1E4D2B] transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="p-1 hover:text-[#1E4D2B] transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-1 text-[#222222]/40 hover:text-red-600 transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-semibold text-[#222222] tabular-nums">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#222222]/8 bg-white space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#222222]/70">Subtotal</span>
              <span className="font-bold text-[#222222] tabular-nums text-base">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>

            <p className="text-xs text-[#222222]/60">
              Shipping and eco-packaging calculated at checkout.
            </p>

            <button
              onClick={handleCheckout}
              className="w-full py-3.5 bg-[#1E4D2B] text-white text-[15px] font-medium rounded-[6px] hover:bg-[#163820] active:scale-[0.99] transition-all cursor-pointer shadow-none"
            >
              Checkout (₹{subtotal.toLocaleString('en-IN')})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
