'use client';

import { FOODS } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, Clock, Flame, ArrowLeft, Plus, Minus, ShoppingBag, Check, ChevronRight } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';
import FoodCard from '@/components/FoodCard';

export default function FoodDetailPage({ params }: { params: { id: string } }) {
  const food = FOODS.find(f => f.id === params.id);
  if (!food) notFound();

  const { addToCart, updateQty, cart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const inCart = cart.find(i => i.id === food.id);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = FOODS.filter(f => f.category === food.category && f.id !== food.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-orange-500 transition-colors flex items-center gap-1">
          <ArrowLeft size={14} /> Home
        </Link>
        <ChevronRight size={14} />
        <span className="text-gray-600 font-medium">{food.name}</span>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="animate-fade-up stagger-1">
          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={food.image}
              alt={food.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            {food.badge && (
              <div className="absolute top-5 left-5">
                <span className="badge text-sm px-3 py-1.5">{food.badge}</span>
              </div>
            )}

            {food.spicy && (
              <div className="absolute top-5 right-5 bg-red-500 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-medium">
                <Flame size={14} /> Spicy
              </div>
            )}

            {/* Stats overlay */}
            <div className="absolute bottom-5 left-5 right-5 flex gap-3">
              <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 flex items-center gap-2 text-white">
                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                <span className="font-bold">{food.rating}</span>
                <span className="text-xs text-white/70">({food.reviews})</span>
              </div>
              <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 flex items-center gap-2 text-white">
                <Clock size={14} />
                <span className="text-sm font-medium">{food.time}</span>
              </div>
              <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 flex items-center gap-2 text-white">
                <span className="text-sm font-medium">{food.calories} cal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="animate-fade-up stagger-2 flex flex-col">
          <div className="mb-2">
            <span className="text-orange-500 text-sm font-semibold tracking-wide uppercase">{food.category}</span>
          </div>
          <h1 className="font-display font-black text-4xl text-gray-900 leading-tight mb-4">{food.name}</h1>
          <p className="text-gray-500 text-base leading-relaxed mb-8">{food.description}</p>

          {/* Ingredients */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 bg-orange-100 rounded flex items-center justify-center text-orange-500 text-xs">✓</span>
              Ingredients
            </h3>
            <div className="flex flex-wrap gap-2">
              {food.ingredients.map(ing => (
                <span key={ing} className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Price & Order */}
          <div className="mt-auto bg-gray-50 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Price</p>
                <p className="font-display font-black text-4xl text-orange-500">${food.price.toFixed(2)}</p>
              </div>

              {/* Qty selector */}
              <div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 p-1">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition"
                >
                  <Minus size={14} />
                </button>
                <span className="font-bold text-lg w-6 text-center">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-8 h-8 rounded-lg bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center transition"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold transition-all text-white ${
                  added
                    ? 'bg-green-500 scale-95'
                    : 'bg-orange-500 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-200'
                }`}
              >
                {added ? <><Check size={18} /> Added!</> : <><ShoppingBag size={18} /> Add to Cart — ${(food.price * qty).toFixed(2)}</>}
              </button>
              {inCart && (
                <Link
                  href="/order"
                  className="px-5 py-4 rounded-2xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition flex items-center gap-2 text-sm"
                >
                  Checkout <ChevronRight size={16} />
                </Link>
              )}
            </div>

            {inCart && (
              <p className="text-center text-xs text-green-600 mt-3 font-medium">
                ✓ {inCart.quantity} already in your cart
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">
            More from <span className="text-orange-500">{food.category}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((f, i) => <FoodCard key={f.id} food={f} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
