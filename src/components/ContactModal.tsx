import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

import { saveContactInquiryToSupabase } from '../services/supabaseService';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, userId }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await saveContactInquiryToSupabase(formData, userId);
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-white rounded-[8px] p-8 shadow-xl z-10 border border-[#222222]/8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-[#222222] tracking-tight">
            Contact AgriLoop
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-[#222222]/50 hover:text-[#222222] transition-colors rounded-full"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 stroke-[1.75]" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <div className="w-12 h-12 bg-[#1E4D2B]/10 text-[#1E4D2B] rounded-full flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 stroke-[2]" />
            </div>
            <h4 className="text-base font-semibold text-[#222222]">Message Received</h4>
            <p className="text-sm text-[#222222]/70 max-w-sm mx-auto">
              Our agronomist team will respond to your inquiry within one business day.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-[#222222]/70">
              For bulk commercial orders, municipal waste partnerships, or technical specifications:
            </p>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="Eleanor Vance"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-[#222222]/15 rounded-[6px] focus:outline-none focus:border-[#1E4D2B] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                Email Address
              </label>
              <input
                required
                type="email"
                placeholder="eleanor@farmstead.org"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-[#222222]/15 rounded-[6px] focus:outline-none focus:border-[#1E4D2B] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/80 mb-1">
                Message
              </label>
              <textarea
                required
                rows={3}
                placeholder="Inquiring about bulk biofertilizer delivery for 20 acres..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-[#222222]/15 rounded-[6px] focus:outline-none focus:border-[#1E4D2B] transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#222222]/70 hover:text-[#222222] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-[#1E4D2B] text-white text-sm font-medium rounded-[6px] hover:bg-[#163820] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
