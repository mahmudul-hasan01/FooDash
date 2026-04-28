'use client';

import { useState, useMemo } from 'react';
import { FOODS, CATEGORIES } from '@/lib/data';
import FoodCard from '@/components/FoodCard';
import { Search, ChevronRight, Flame, Clock, Star } from 'lucide-react';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc' | 'rating'>('default');

  const filtered = useMemo(() => {
    let list = FOODS.filter(f => {
      const matchCat = activeCategory === 'All' || f.category === activeCategory;
      const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.category.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });

    if (sortBy === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, search, sortBy]);

  const featured = FOODS.filter(f => f.badge).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 md:p-12 mb-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10 max-w-xl">
          <p className="text-orange-100 text-sm font-medium tracking-widest uppercase mb-3">
            🔥 Hot & Fresh Delivery
          </p>
          <h1 className="font-display font-black text-4xl md:text-5xl text-white leading-tight mb-4">
            Food that fuels<br />your day
          </h1>
          <p className="text-orange-100 text-base mb-8 leading-relaxed">
            Extraordinary dishes from the city's finest kitchens, delivered fresh to your door in under 40 minutes.
          </p>
          <div className="flex items-center gap-3 bg-white rounded-2xl p-2 max-w-sm shadow-lg">
            <Search size={18} className="text-gray-400 ml-2" />
            <input
              type="text"
              placeholder="Search your craving..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400"
            />
            <button className="bg-orange-500 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-orange-600 transition">
              Search
            </button>
          </div>
          <div className="flex items-center gap-6 mt-6 text-orange-100">
            <div className="flex items-center gap-1.5 text-sm">
              <Clock size={14} /> <span>30 min avg</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <Star size={14} className="fill-current" /> <span>4.8 rated</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <Flame size={14} /> <span>50+ dishes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-2xl text-gray-900">Featured Today</h2>
          <button className="flex items-center gap-1 text-orange-500 text-sm font-medium hover:gap-2 transition-all">
            View all <ChevronRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((food, i) => (
            <FoodCard key={food.id} food={food} index={i} />
          ))}
        </div>
      </section>

      {/* All Foods */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-display font-bold text-2xl text-gray-900">Full Menu</h2>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none bg-white text-gray-600 cursor-pointer"
          >
            <option value="default">Sort: Default</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <p className="font-display font-bold text-xl text-gray-700">No results found</p>
            <p className="text-gray-400 mt-1 text-sm">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((food, i) => (
              <FoodCard key={food.id} food={food} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
