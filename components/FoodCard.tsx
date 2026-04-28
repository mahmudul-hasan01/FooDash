'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, Flame, Plus, Check } from 'lucide-react';
import { Food } from '@/lib/data';
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';

export default function FoodCard({ food, index = 0 }: { food: Food; index?: number }) {
  const { addToCart, cart } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = cart.find(i => i.id === food.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const staggerClass = `stagger-${Math.min((index % 6) + 1, 6)}`;

  return (
    <Link
      href={`/food/${food.id}`}
      className={`food-card group bg-white rounded-3xl overflow-hidden border border-gray-100 flex flex-col animate-fade-up ${staggerClass}`}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={food.image}
          alt={food.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Badge */}
        {food.badge && (
          <div className="absolute top-3 left-3">
            <span className="badge">{food.badge}</span>
          </div>
        )}

        {/* Spicy */}
        {food.spicy && (
          <div className="absolute top-3 right-3 bg-red-500 text-white rounded-full p-1.5">
            <Flame size={12} />
          </div>
        )}

        {/* Time */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
          <Clock size={10} />
          {food.time}
        </div>

        {/* Add button */}
        <button
          onClick={handleAdd}
          className={`absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            added
              ? 'bg-green-500 scale-110'
              : 'bg-orange-500 hover:bg-orange-600 hover:scale-110'
          }`}
        >
          {added ? <Check size={16} className="text-white" /> : <Plus size={18} className="text-white" />}
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display font-bold text-gray-900 leading-tight line-clamp-1 group-hover:text-orange-500 transition-colors">
            {food.name}
          </h3>
        </div>

        <p className="text-xs text-gray-400 mb-3">{food.category}</p>

        <p className="text-xs text-gray-500 line-clamp-2 flex-1 mb-3">{food.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1">
            <Star size={13} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-bold text-gray-800">{food.rating}</span>
            <span className="text-xs text-gray-400">({food.reviews})</span>
          </div>
          <span className="font-display font-bold text-orange-500 text-lg">${food.price.toFixed(2)}</span>
        </div>

        {inCart && (
          <div className="mt-2 text-center text-xs text-green-600 font-medium bg-green-50 rounded-lg py-1">
            {inCart.quantity}× in cart
          </div>
        )}
      </div>
    </Link>
  );
}
