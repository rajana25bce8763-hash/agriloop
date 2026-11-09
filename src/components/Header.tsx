import React, { useState } from 'react';
import { ShoppingBag, Menu, X, User, LogOut } from 'lucide-react';
import { Product } from '../types';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  products: Product[];
  cartCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenCart: () => void;
  onOpenContact: () => void;
  showSearch?: boolean;
  user?: any;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onSignOut: () => void;
  onOpenOrders?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  products,
  cartCount,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onOpenCart,
  onOpenContact,
  showSearch = false,
  user,
  onOpenAuth,
  onSignOut,
  onOpenOrders,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#222222]/8 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="text-2xl font-bold tracking-tight text-[#1E4D2B] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          AgriLoop
        </a>

        {/* Search Bar - Only rendered when scrolled down to prevent duplication */}
        {showSearch && (
          <div className="flex-1 max-w-md mx-2 sm:mx-6 animate-in fade-in slide-in-from-top-2 duration-200">
            <SearchBar
              products={products}
              searchQuery={searchQuery}
              onSearchChange={onSearchChange}
              onAddToCart={onAddToCart}
              placeholder="Search products / వెతకండి (e.g. cocopeat, ఎరువు)..."
            />
          </div>
        )}

        {/* Minimal Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#222222] shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="hover:text-[#1E4D2B] transition-colors whitespace-nowrap"
          >
            Home
          </a>
          <a
            href="#shop"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('shop');
            }}
            className="hover:text-[#1E4D2B] transition-colors whitespace-nowrap"
          >
            Shop
          </a>
          <button
            onClick={onOpenContact}
            className="hover:text-[#1E4D2B] transition-colors whitespace-nowrap cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* User Auth & Cart Controls */}
        <div className="flex items-center gap-4 shrink-0">
          {user ? (
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenOrders}
                className="text-xs font-semibold text-[#1E4D2B] hover:text-[#163820] bg-[#1E4D2B]/8 hover:bg-[#1E4D2B]/15 px-2.5 py-1 rounded-[5px] transition-colors cursor-pointer"
              >
                My Orders
              </button>
              <span className="text-xs text-[#222222]/70 max-w-[120px] truncate" title={user.email}>
                {user.email}
              </span>
              <button
                onClick={onSignOut}
                title="Sign Out"
                className="p-1.5 text-[#222222]/60 hover:text-red-600 transition-colors cursor-pointer"
                aria-label="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('signin')}
                className="text-xs font-semibold text-[#222222] hover:text-[#1E4D2B] transition-colors px-2.5 py-1.5 cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="text-xs font-semibold text-white bg-[#1E4D2B] hover:bg-[#163820] transition-colors px-3 py-1.5 rounded-[5px] cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Action: Single Clean Cart Icon */}
          <button
            onClick={onOpenCart}
            aria-label={`View cart with ${cartCount} items`}
            className="group relative flex items-center gap-2 p-2 -mr-2 text-[#222222] hover:text-[#1E4D2B] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
            <span className="text-xs font-semibold tabular-nums text-[#222222] group-hover:text-[#1E4D2B] transition-colors">
              {cartCount > 0 ? `(${cartCount})` : 'Cart'}
            </span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 text-[#222222] hover:text-[#1E4D2B] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#222222]/8 bg-white px-6 py-5 space-y-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="block text-base font-medium text-[#222222] hover:text-[#1E4D2B] transition-colors py-1"
          >
            Home
          </a>
          <a
            href="#shop"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('shop');
            }}
            className="block text-base font-medium text-[#222222] hover:text-[#1E4D2B] transition-colors py-1"
          >
            Shop
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
            className="block w-full text-left text-base font-medium text-[#222222] hover:text-[#1E4D2B] transition-colors py-1 cursor-pointer"
          >
            Contact
          </button>

          <div className="pt-3 border-t border-[#222222]/8">
            {user ? (
              <div className="space-y-2 py-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#222222]/70 truncate">{user.email}</span>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSignOut();
                    }}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Sign Out
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenOrders) onOpenOrders();
                  }}
                  className="w-full text-left text-sm font-semibold text-[#1E4D2B] py-1"
                >
                  View My Orders
                </button>
              </div>
            ) : (
              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('signin');
                  }}
                  className="flex-1 py-2 text-center text-xs font-semibold border border-[#222222]/20 rounded-[5px]"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="flex-1 py-2 text-center text-xs font-semibold bg-[#1E4D2B] text-white rounded-[5px]"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
