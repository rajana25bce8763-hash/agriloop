import React from 'react';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <footer id="contact" className="bg-white border-t border-[#222222]/8 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 pb-12">
          {/* Brand & Purpose */}
          <div className="max-w-sm">
            <span className="text-xl font-bold tracking-tight text-[#1E4D2B]">
              AgriLoop
            </span>
            <p className="mt-3 text-sm text-[#222222]/70 leading-relaxed">
              Urban organic waste upcycled into premium botanical soil amendments and sustainable cultivation media.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#222222]">
              Inquiries & Orders
            </h3>
            <div className="mt-3 space-y-1.5 text-sm text-[#222222]/80">
              <p>
                <a
                  href="mailto:inquiries@agriloop.eco"
                  className="hover:text-[#1E4D2B] transition-colors"
                >
                  inquiries@agriloop.eco
                </a>
              </p>
              <p>+1 (800) 427-LOOP</p>
              <button
                type="button"
                onClick={onOpenContact}
                className="text-xs font-semibold text-[#1E4D2B] hover:underline pt-1 block cursor-pointer"
              >
                Send a message &rarr;
              </button>
            </div>
          </div>

          {/* Policy Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#222222]">
              Information
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#222222]/70">
              <li>
                <a href="#shipping" onClick={(e) => { e.preventDefault(); alert('Standard domestic carbon-neutral shipping delivered in 2–4 business days.'); }} className="hover:text-[#1E4D2B] transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('AgriLoop strictly respects your privacy. We never share customer data.'); }} className="hover:text-[#1E4D2B] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service: All products guaranteed 100% organic and laboratory certified.'); }} className="hover:text-[#1E4D2B] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Minimal Copyright Bottom Bar */}
        <div className="pt-8 border-t border-[#222222]/6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#222222]/50">
          <p>© {new Date().getFullYear()} AgriLoop Technologies Inc. All rights reserved.</p>
          <p>Zero-waste agriculture for regenerative growers.</p>
        </div>
      </div>
    </footer>
  );
};
