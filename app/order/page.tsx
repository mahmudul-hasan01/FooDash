'use client';

import { useCart } from '@/lib/cart-context';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, CreditCard, Smartphone, Banknote, Clock, ChevronRight, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit Card', icon: CreditCard },
  { id: 'mobile', label: 'Apple Pay', icon: Smartphone },
  { id: 'cash', label: 'Cash on Delivery', icon: Banknote },
];

export default function OrderPage() {
  const { cart, total, removeFromCart, updateQty, clearCart } = useCart();
  const router = useRouter();
  const [payment, setPayment] = useState('card');
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [placing, setPlacing] = useState(false);
  const [tip, setTip] = useState(2);

  const deliveryFee = 0;
  const finalTotal = total + tip;

  const handlePlaceOrder = () => {
    if (!address || !name) return;
    setPlacing(true);
    setTimeout(() => {
      clearCart();
      router.push('/tracking');
    }, 1500);
  };

  if (cart.length === 0 && !placing) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="font-display font-bold text-2xl text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-400 mb-8">Add some delicious food first!</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-orange-500 text-white rounded-2xl px-8 py-3 font-semibold hover:bg-orange-600 transition">
          <ShoppingBag size={18} /> Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/" className="p-2 rounded-xl hover:bg-gray-100 transition">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="font-display font-bold text-3xl text-gray-900">Checkout</h1>
          <p className="text-gray-400 text-sm">{cart.length} items · Est. 25–35 min</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left – Form */}
        <div className="lg:col-span-3 flex flex-col gap-6">

          {/* Delivery Address */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100">
            <h2 className="font-semibold text-lg text-gray-900 mb-5 flex items-center gap-2">
              <MapPin size={18} className="text-orange-500" /> Delivery Details
            </h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 transition"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 transition"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Delivery Address *</label>
                <textarea
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="123 Main St, Apt 4B, New York, NY 10001"
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 transition resize-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1.5 block">Delivery Instructions (optional)</label>
                <input
                  type="text"
                  placeholder="Leave at door, ring bell, etc."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 transition"
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100">
            <h2 className="font-semibold text-lg text-gray-900 mb-5 flex items-center gap-2">
              <CreditCard size={18} className="text-orange-500" /> Payment Method
            </h2>
            <div className="flex flex-col gap-3">
              {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
                <label key={id} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  payment === id ? 'border-orange-400 bg-orange-50' : 'border-gray-100 hover:border-gray-200'
                }`}>
                  <input type="radio" name="payment" value={id} checked={payment === id} onChange={() => setPayment(id)} className="hidden" />
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${payment === id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    <Icon size={18} />
                  </div>
                  <span className="font-medium text-sm text-gray-800">{label}</span>
                  {payment === id && <span className="ml-auto text-orange-500 text-xs font-bold">Selected ✓</span>}
                </label>
              ))}
            </div>

            {payment === 'card' && (
              <div className="mt-4 flex flex-col gap-3">
                <input type="text" placeholder="Card Number" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 transition" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="MM / YY" className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 transition" />
                  <input type="text" placeholder="CVV" className="border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-orange-400 transition" />
                </div>
              </div>
            )}
          </div>

          {/* Tip */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100">
            <h2 className="font-semibold text-lg text-gray-900 mb-4">Add a Tip for Your Driver</h2>
            <div className="flex gap-3">
              {[0, 1, 2, 3, 5].map(t => (
                <button
                  key={t}
                  onClick={() => setTip(t)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    tip === t ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {t === 0 ? 'None' : `$${t}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right – Order Summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-24">
            <div className="bg-white rounded-3xl p-6 border border-gray-100">
              <h2 className="font-semibold text-lg text-gray-900 mb-5">Order Summary</h2>

              {/* Items */}
              <div className="flex flex-col gap-4 mb-5">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                        <Minus size={10} />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center hover:bg-orange-200 transition">
                        <Plus size={10} />
                      </button>
                      <button onClick={() => removeFromCart(item.id)} className="ml-1 text-red-300 hover:text-red-500 transition">
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-gray-900 ml-1 w-14 text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span><span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Delivery fee</span><span className="text-green-500 font-medium">Free</span>
                </div>
                {tip > 0 && (
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Driver tip</span><span>${tip.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-orange-500">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 bg-orange-50 text-orange-700 rounded-xl p-3 text-sm">
                <Clock size={14} /> <span>Estimated delivery: <strong>25–35 min</strong></span>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={!address || !name || placing}
                className={`mt-5 w-full py-4 rounded-2xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
                  placing
                    ? 'bg-green-500 cursor-not-allowed'
                    : !address || !name
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-gray-900 hover:bg-gray-800 hover:shadow-lg'
                }`}
              >
                {placing ? (
                  <><span className="animate-spin">⚡</span> Placing Order...</>
                ) : (
                  <>Place Order · ${finalTotal.toFixed(2)} <ChevronRight size={18} /></>
                )}
              </button>

              {(!address || !name) && (
                <p className="text-xs text-gray-400 text-center mt-2">Please fill in your name and address</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
