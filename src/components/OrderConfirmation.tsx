import React from 'react';
import { CheckCircle, Package, ArrowRight, Phone, MapPin, CreditCard } from 'lucide-react';
import { PlacedOrder } from '../types';
import farmSunsetBg from '../assets/images/farm_sunset_bg.png';

interface OrderConfirmationProps {
  order: PlacedOrder;
  onContinueShopping: () => void;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  order,
  onContinueShopping,
}) => {
  return (
    <div className="min-h-screen text-[#222222] py-12 md:py-20 px-6 relative">
      {/* Vivid Agricultural Sunset Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none select-none"
        style={{
          backgroundImage: `url(${farmSunsetBg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-white/25 to-white/40" />
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Success Header Card */}
        <div className="bg-white rounded-[8px] border border-[#222222]/10 p-8 sm:p-10 shadow-sm text-center mb-8">
          <div className="w-16 h-16 bg-[#1E4D2B]/10 rounded-full flex items-center justify-center mx-auto mb-5 text-[#1E4D2B]">
            <CheckCircle className="w-10 h-10 stroke-[2]" />
          </div>

          <span className="text-xs font-bold tracking-wider uppercase text-[#1E4D2B]">
            Order Confirmed
          </span>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight mt-2">
            Thank you, {order.shippingAddress.fullName}!
          </h1>

          <p className="mt-3 text-sm text-[#222222]/70 max-w-md mx-auto">
            Your AgriLoop order has been placed. We are preparing your circular biofertilizers and cocopeat for dispatch.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 bg-neutral-100/80 rounded-[6px] text-xs font-semibold text-[#222222]">
            <span>Order ID:</span>
            <span className="font-mono text-[#1E4D2B] text-sm">{order.orderId}</span>
          </div>
        </div>

        {/* Order Details & Summary Card */}
        <div className="bg-white rounded-[8px] border border-[#222222]/10 p-6 sm:p-8 shadow-sm space-y-8">
          {/* Dispatch Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-[#222222]/8 text-xs">
            {/* Delivery Address */}
            <div className="space-y-1.5">
              <span className="font-semibold text-[#222222]/60 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#1E4D2B]" />
                Delivery Address
              </span>
              <p className="font-semibold text-[#222222] text-sm">
                {order.shippingAddress.fullName}
              </p>
              <p className="text-[#222222]/70 leading-relaxed">
                {order.shippingAddress.addressLine}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-1.5">
              <span className="font-semibold text-[#222222]/60 uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#1E4D2B]" />
                Phone &amp; Email
              </span>
              <p className="font-semibold text-[#222222] text-sm">
                +91 {order.shippingAddress.phone}
              </p>
              <p className="text-[#222222]/70 break-all">
                {order.shippingAddress.email}
              </p>
            </div>

            {/* Payment & Estimated Arrival */}
            <div className="space-y-1.5">
              <span className="font-semibold text-[#222222]/60 uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#1E4D2B]" />
                Payment Mode
              </span>
              <p className="font-semibold text-[#1E4D2B] text-sm">
                {order.paymentMethod === 'UPI' ? 'UPI (Prepaid / Linked)' : 'Cash on Delivery (COD)'}
              </p>
              <p className="text-[#222222]/70">
                Est. Delivery: <span className="font-medium text-[#222222]">{order.estimatedDelivery}</span>
              </p>
            </div>
          </div>

          {/* Ordered Products Breakdown */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#222222] mb-4 flex items-center gap-2">
              <Package className="w-4 h-4 text-[#1E4D2B]" />
              <span>Purchased Items</span>
            </h2>

            <div className="divide-y divide-[#222222]/6">
              {order.items.map((item) => (
                <div key={item.product.id} className="py-3.5 flex items-center gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-14 h-14 object-cover rounded-[6px] border border-[#222222]/8 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#222222] truncate">
                      {item.product.title}
                    </p>
                    <p className="text-xs font-medium text-[#1E4D2B]" lang="te">
                      {item.product.titleTelugu}
                    </p>
                    <p className="text-xs text-[#222222]/60 mt-0.5 tabular-nums">
                      Qty: {item.quantity} × ₹{item.product.price.toLocaleString('en-IN')} / {item.product.unit}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#222222] tabular-nums">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Totals */}
          <div className="pt-4 border-t border-[#222222]/8 space-y-2 text-sm">
            <div className="flex justify-between text-[#222222]/70">
              <span>Subtotal</span>
              <span className="font-medium text-[#222222] tabular-nums">
                ₹{order.subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between text-[#222222]/70">
              <span>Delivery Charges</span>
              <span className="font-semibold text-[#1E4D2B]">FREE</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#222222] pt-2 border-t border-[#222222]/8">
              <span>Total Amount Paid / Payable</span>
              <span className="text-[#1E4D2B] tabular-nums text-lg">
                ₹{order.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#222222]/60">
              A receipt has been dispatched to {order.shippingAddress.email}.
            </p>
            <button
              onClick={onContinueShopping}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1E4D2B] text-white text-sm font-medium rounded-[6px] hover:bg-[#163820] transition-colors cursor-pointer"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
