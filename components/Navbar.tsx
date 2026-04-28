'use client';

import Link from 'next/link';
import { ShoppingBag, MapPin, Search, Menu, X } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { count } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-6 transition-transform">
                <span className="text-white font-display font-bold text-sm">F</span>
              </div>
              <span className="font-display font-bold text-xl text-gray-900">
                Foo<span className="text-orange-500">Dash</span>
              </span>
            </Link>

            {/* Location */}
            <button className="hidden md:flex items-center gap-1.5 text-sm text-gray-600 hover:text-orange-500 transition-colors">
              <MapPin size={15} className="text-orange-500" />
              <span className="font-medium">New York, NY</span>
              <span className="text-xs text-gray-400">▾</span>
            </button>

            {/* Search - desktop */}
            <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 w-64">
              <Search size={15} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search food..."
                className="bg-transparent text-sm outline-none w-full placeholder-gray-400"
              />
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full px-4 py-2 text-sm font-medium transition-colors"
              >
                <ShoppingBag size={16} />
                <span className="hidden sm:inline">Cart</span>
                {count > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gray-900 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {count}
                  </span>
                )}
              </button>
              <button
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden py-3 border-t border-gray-100 animate-fade-in">
              <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 mb-3">
                <Search size={15} className="text-gray-400" />
                <input type="text" placeholder="Search food..." className="bg-transparent text-sm outline-none w-full placeholder-gray-400" />
              </div>
              <button className="flex items-center gap-1.5 text-sm text-gray-600 py-1">
                <MapPin size={15} className="text-orange-500" />
                <span>New York, NY</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
