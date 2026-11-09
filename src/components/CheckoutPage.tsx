import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, CheckCircle2, QrCode } from 'lucide-react';
import { CartItem, ShippingAddress, PaymentMethod, PlacedOrder } from '../types';
import farmSunsetBg from '../assets/images/farm_sunset_bg.png';

interface CheckoutPageProps {
  items: CartItem[];
  onBackToCart: () => void;
  onOrderPlaced: (order: PlacedOrder) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  onBackToCart,
  onOrderPlaced,
}) => {
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    addressLine: '',
    city: '',
    state: 'Telangana',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiId, setUpiId] = useState('');
  const [upiApp, setUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'custom'>('gpay');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingFee = 0; // Free eco-shipping
  const total = subtotal + shippingFee;

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required for order updates';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.addressLine.trim()) newErrors.addressLine = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City / Town is required';
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'PIN Code is required';
    } else if (!/^[0-9]{6}$/.test(formData.pincode.replace(/[^0-9]/g, ''))) {
      newErrors.pincode = 'Please enter a valid 6-digit PIN code';
    }

    if (paymentMethod === 'UPI' && upiApp === 'custom' && !upiId.trim()) {
      newErrors.upiId = 'Please enter your UPI ID (e.g. name@oksbi)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const generatedOrderId = `AL-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const estimatedDeliveryStr = deliveryDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    const newOrder: PlacedOrder = {
      orderId: generatedOrderId,
      items,
      shippingAddress: formData,
      paymentMethod,
      upiId: paymentMethod === 'UPI' ? (upiApp === 'custom' ? upiId : `${formData.phone}@${upiApp}`) : undefined,
      subtotal,
      shippingFee,
      total,
      orderDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      estimatedDelivery: estimatedDeliveryStr,
    };

    setTimeout(() => {
      setIsSubmitting(false);
      onOrderPlaced(newOrder);
    }, 700);
  };

  const handleInputChange = (field: keyof ShippingAddress, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  return (
    <div className="min-h-screen text-[#222222] relative">
      {/* Vivid Agricultural Sunset Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none select-none"
        style={{
          backgroundImage: `url(${farmSunsetBg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-white/25 to-white/40" />
      </div>

      {/* Top Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#222222]/8 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={onBackToCart}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#222222]/70 hover:text-[#1E4D2B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Store</span>
            </button>
            <span className="text-xl font-bold tracking-tight text-[#1E4D2B]">
              AgriLoop
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#1E4D2B]">
            <ShieldCheck className="w-4 h-4 text-[#1E4D2B]" />
            <span>Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Checkout Container */}
      <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight mb-8">
          Delivery Address &amp; Payment
        </h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Columns: Address & Payment Mode */}
            <div className="lg:col-span-7 space-y-8">
              {/* Section 1: Customer & Address Details */}
              <div className="bg-white rounded-[8px] border border-[#222222]/10 p-6 sm:p-8 shadow-sm">
                <h2 className="text-lg font-bold text-[#222222] mb-1">
                  1. Shipping &amp; Contact Details
                </h2>
                <p className="text-xs text-[#222222]/60 mb-6">
                  Please provide the destination address and phone number for delivery updates.
                </p>

                <div className="space-y-4">
                  {/* Full Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder="e.g. Ramesh Chandra"
                        className={`w-full px-3.5 py-2.5 text-sm bg-neutral-50/50 border rounded-[6px] focus:bg-white focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#222222]/15 focus:border-[#1E4D2B]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                        Phone Number *
                      </label>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-xs font-semibold text-[#222222]/60 select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          maxLength={10}
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange(
                              'phone',
                              e.target.value.replace(/[^0-9]/g, '')
                            )
                          }
                          placeholder="9876543210"
                          className={`w-full pl-12 pr-3.5 py-2.5 text-sm bg-neutral-50/50 border rounded-[6px] focus:bg-white focus:outline-none transition-colors ${
                            errors.phone
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-[#222222]/15 focus:border-[#1E4D2B]'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="ramesh@farmgreen.in"
                      className={`w-full px-3.5 py-2.5 text-sm bg-neutral-50/50 border rounded-[6px] focus:bg-white focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#222222]/15 focus:border-[#1E4D2B]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Address Line */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                      Street Address / House &amp; Farm No. *
                    </label>
                    <input
                      type="text"
                      value={formData.addressLine}
                      onChange={(e) => handleInputChange('addressLine', e.target.value)}
                      placeholder="e.g. Plot No. 42, Green Meadows, Near Village Panchayat"
                      className={`w-full px-3.5 py-2.5 text-sm bg-neutral-50/50 border rounded-[6px] focus:bg-white focus:outline-none transition-colors ${
                        errors.addressLine
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#222222]/15 focus:border-[#1E4D2B]'
                      }`}
                    />
                    {errors.addressLine && (
                      <p className="text-xs text-red-600 mt-1">{errors.addressLine}</p>
                    )}
                  </div>

                  {/* City, State, PIN Code */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                        City / Town *
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="Hyderabad / Vijayawada"
                        className={`w-full px-3.5 py-2.5 text-sm bg-neutral-50/50 border rounded-[6px] focus:bg-white focus:outline-none transition-colors ${
                          errors.city
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#222222]/15 focus:border-[#1E4D2B]'
                        }`}
                      />
                      {errors.city && (
                        <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                        State *
                      </label>
                      <select
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-neutral-50/50 border border-[#222222]/15 rounded-[6px] focus:bg-white focus:outline-none focus:border-[#1E4D2B] transition-colors"
                      >
                        <option value="Telangana">Telangana</option>
                        <option value="Andhra Pradesh">Andhra Pradesh</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Other States">Other States</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={formData.pincode}
                        onChange={(e) =>
                          handleInputChange(
                            'pincode',
                            e.target.value.replace(/[^0-9]/g, '')
                          )
                        }
                        placeholder="500001"
                        className={`w-full px-3.5 py-2.5 text-sm bg-neutral-50/50 border rounded-[6px] focus:bg-white focus:outline-none transition-colors ${
                          errors.pincode
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#222222]/15 focus:border-[#1E4D2B]'
                        }`}
                      />
                      {errors.pincode && (
                        <p className="text-xs text-red-600 mt-1">{errors.pincode}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Mode of Payment (UPI and COD) */}
              <div className="bg-white rounded-[8px] border border-[#222222]/10 p-6 sm:p-8 shadow-sm">
                <h2 className="text-lg font-bold text-[#222222] mb-1">
                  2. Mode of Payment
                </h2>
                <p className="text-xs text-[#222222]/60 mb-6">
                  Select your preferred method. We currently support UPI and Cash on Delivery.
                </p>

                <div className="space-y-4">
                  {/* Mode 1: UPI */}
                  <label
                    className={`block p-4 rounded-[8px] border cursor-pointer transition-all ${
                      paymentMethod === 'UPI'
                        ? 'border-[#1E4D2B] bg-[#1E4D2B]/4 ring-1 ring-[#1E4D2B]'
                        : 'border-[#222222]/15 hover:border-[#222222]/30'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <input
                        type="radio"
                        name="payment"
                        value="UPI"
                        checked={paymentMethod === 'UPI'}
                        onChange={() => setPaymentMethod('UPI')}
                        className="mt-1 accent-[#1E4D2B] w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <span className="text-base font-bold text-[#222222]">
                            UPI (Google Pay / PhonePe / Paytm / BHIM)
                          </span>
                          <span className="text-xs font-semibold text-[#1E4D2B] bg-[#1E4D2B]/10 px-2 py-0.5 rounded-[4px]">
                            Instant &amp; Zero Surcharge
                          </span>
                        </div>
                        <p className="text-xs text-[#222222]/70 mt-1">
                          Pay directly from your linked bank account via any UPI app or UPI ID.
                        </p>

                        {/* UPI App Selector when UPI is chosen */}
                        {paymentMethod === 'UPI' && (
                          <div className="mt-4 pt-4 border-t border-[#1E4D2B]/15 space-y-3">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#222222]/70 block">
                              Select UPI App / Method:
                            </span>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {[
                                { id: 'gpay', label: 'Google Pay' },
                                { id: 'phonepe', label: 'PhonePe' },
                                { id: 'paytm', label: 'Paytm' },
                                { id: 'custom', label: 'Other UPI ID' },
                              ].map((app) => (
                                <button
                                  type="button"
                                  key={app.id}
                                  onClick={() => setUpiApp(app.id as any)}
                                  className={`py-2 px-2.5 text-xs font-medium rounded-[5px] border transition-colors cursor-pointer text-center ${
                                    upiApp === app.id
                                      ? 'bg-[#1E4D2B] text-white border-[#1E4D2B]'
                                      : 'bg-white text-[#222222] border-[#222222]/15 hover:border-[#1E4D2B]'
                                  }`}
                                >
                                  {app.label}
                                </button>
                              ))}
                            </div>

                            {upiApp === 'custom' ? (
                              <div className="mt-3">
                                <label className="block text-xs font-medium text-[#222222]/80 mb-1">
                                  Enter Virtual Payment Address (VPA / UPI ID)
                                </label>
                                <input
                                  type="text"
                                  value={upiId}
                                  onChange={(e) => {
                                    setUpiId(e.target.value);
                                    if (errors.upiId) {
                                      setErrors((prev) => {
                                        const next = { ...prev };
                                        delete next.upiId;
                                        return next;
                                      });
                                    }
                                  }}
                                  placeholder="e.g. ramesh@okaxis or 9876543210@paytm"
                                  className={`w-full px-3 py-2 text-sm bg-white border rounded-[6px] focus:outline-none transition-colors ${
                                    errors.upiId
                                      ? 'border-red-500'
                                      : 'border-[#222222]/20 focus:border-[#1E4D2B]'
                                  }`}
                                />
                                {errors.upiId && (
                                  <p className="text-xs text-red-600 mt-1">{errors.upiId}</p>
                                )}
                              </div>
                            ) : (
                              <p className="text-xs text-[#222222]/70 flex items-center gap-1.5 pt-1">
                                <QrCode className="w-3.5 h-3.5 text-[#1E4D2B]" />
                                <span>
                                  A payment request will be sent to your {upiApp === 'gpay' ? 'Google Pay' : upiApp === 'phonepe' ? 'PhonePe' : 'Paytm'} account ({formData.phone || 'linked mobile'}).
                                </span>
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </label>

                  {/* Mode 2: COD (Cash on Delivery) */}
                  <label
                    className={`block p-4 rounded-[8px] border cursor-pointer transition-all ${
                      paymentMethod === 'COD'
                        ? 'border-[#1E4D2B] bg-[#1E4D2B]/4 ring-1 ring-[#1E4D2B]'
                        : 'border-[#222222]/15 hover:border-[#222222]/30'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <input
                        type="radio"
                        name="payment"
                        value="COD"
                        checked={paymentMethod === 'COD'}
                        onChange={() => setPaymentMethod('COD')}
                        className="mt-1 accent-[#1E4D2B] w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <span className="text-base font-bold text-[#222222]">
                            Cash on Delivery (COD)
                          </span>
                          <span className="text-xs font-semibold text-[#222222]/70 bg-neutral-100 px-2 py-0.5 rounded-[4px]">
                            Pay at Doorstep
                          </span>
                        </div>
                        <p className="text-xs text-[#222222]/70 mt-1">
                          Pay with cash or scan delivery agent’s QR code upon arrival at your doorstep. No prepayment required.
                        </p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Order Summary Card */}
            <div className="lg:col-span-5 sticky top-24">
              <div className="bg-white rounded-[8px] border border-[#222222]/10 p-6 sm:p-7 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#222222]/8">
                  <h2 className="text-lg font-bold text-[#222222]">Order Summary</h2>
                  <span className="text-xs text-[#222222]/60 tabular-nums">
                    {items.reduce((s, i) => s + i.quantity, 0)} items
                  </span>
                </div>

                {/* Items List */}
                <div className="space-y-4 max-h-72 overflow-y-auto pr-1 divide-y divide-[#222222]/6">
                  {items.map((item) => (
                    <div key={item.product.id} className="pt-3 first:pt-0 flex items-center gap-3.5">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-14 h-14 object-cover rounded-[6px] border border-[#222222]/8 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#222222] truncate">
                          {item.product.title}
                        </h4>
                        <span className="text-xs font-medium text-[#1E4D2B] truncate block" lang="te">
                          {item.product.titleTelugu}
                        </span>
                        <span className="text-xs text-[#222222]/60 mt-0.5 block tabular-nums">
                          Qty: {item.quantity} × ₹{item.product.price.toLocaleString('en-IN')} / {item.product.unit}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-[#222222] tabular-nums shrink-0">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing Breakdown */}
                <div className="space-y-2.5 pt-4 border-t border-[#222222]/8 text-sm">
                  <div className="flex justify-between text-[#222222]/70">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#222222] tabular-nums">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#222222]/70">
                    <span>Eco-Freight Shipping</span>
                    <span className="font-semibold text-[#1E4D2B]">
                      FREE
                    </span>
                  </div>

                  <div className="flex justify-between text-[#222222]/70">
                    <span>Eco-Packaging</span>
                    <span className="text-xs text-[#222222]/60">100% Compostable</span>
                  </div>

                  <div className="flex justify-between text-base font-bold text-[#222222] pt-3 border-t border-[#222222]/8">
                    <span>Total Amount</span>
                    <span className="text-lg text-[#1E4D2B] tabular-nums">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Primary Place Order CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting || items.length === 0}
                  className="w-full py-4 bg-[#1E4D2B] text-white text-[15px] font-semibold rounded-[6px] hover:bg-[#163820] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 shadow-none hover:shadow-md flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Processing Order...</span>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5 stroke-[2]" />
                      <span>
                        Place Order ({paymentMethod === 'COD' ? 'COD' : 'UPI'} · ₹{total.toLocaleString('en-IN')})
                      </span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-[#222222]/50 text-center leading-normal">
                  By clicking Place Order, you confirm delivery details and consent to AgriLoop&apos;s chemical-free quality guarantee.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
