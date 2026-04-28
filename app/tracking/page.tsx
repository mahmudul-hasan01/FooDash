'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle, Clock, ChefHat, Bike, MapPin, Phone, MessageCircle, Star, Home, RotateCcw } from 'lucide-react';

const STEPS = [
  { id: 'confirmed', label: 'Order Confirmed', desc: 'We received your order!', icon: CheckCircle, color: 'text-green-500' },
  { id: 'preparing', label: 'Preparing', desc: 'Kitchen is cooking your food', icon: ChefHat, color: 'text-orange-500' },
  { id: 'on_the_way', label: 'On the Way', desc: 'Your driver is heading to you', icon: Bike, color: 'text-blue-500' },
  { id: 'delivered', label: 'Delivered!', desc: 'Enjoy your meal 🎉', icon: MapPin, color: 'text-purple-500' },
];

const DRIVER = {
  name: 'Marcus Rivera',
  photo: 'MR',
  rating: 4.97,
  deliveries: 1843,
  vehicle: 'Red Honda PCX · LMN 4829',
  eta: '12 min',
};

export default function TrackingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [rated, setRated] = useState(0);
  const [showRating, setShowRating] = useState(false);

  useEffect(() => {
    // Simulate order progress
    const stepTimings = [0, 3000, 7000, 13000];
    stepTimings.forEach((delay, i) => {
      setTimeout(() => {
        setCurrentStep(i);
        if (i === 3) setTimeout(() => setShowRating(true), 1000);
      }, delay);
    });

    // Progress bar animation
    const interval = setInterval(() => {
      setProgress(p => Math.min(p + 0.5, 100));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const stepProgress = Math.min(currentStep / (STEPS.length - 1), 1);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10 animate-fade-up stagger-1">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Order #FD-{Math.floor(Math.random() * 90000 + 10000)} is live
        </div>
        <h1 className="font-display font-black text-4xl text-gray-900 mb-2">Tracking Your Order</h1>
        <p className="text-gray-400">Sit back and relax — your food is on its way</p>
      </div>

      {/* ETA Card */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-6 mb-6 text-white animate-fade-up stagger-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm mb-1">Estimated Arrival</p>
            <p className="font-display font-black text-5xl">
              {currentStep === 3 ? 'Now!' : DRIVER.eta}
            </p>
            {currentStep < 3 && <p className="text-orange-100 text-sm mt-1">minutes away</p>}
          </div>
          <div className="text-right">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
              <Bike size={40} className={currentStep >= 2 ? 'animate-pulse' : ''} />
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${stepProgress * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white rounded-3xl p-6 mb-6 border border-gray-100 animate-fade-up stagger-3">
        <h2 className="font-semibold text-gray-900 mb-5">Order Progress</h2>
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gray-100">
            <div
              className="w-full bg-orange-400 transition-all duration-700 rounded-full"
              style={{ height: `${stepProgress * 100}%` }}
            />
          </div>

          <div className="flex flex-col gap-6">
            {STEPS.map((step, i) => {
              const isComplete = i < currentStep;
              const isActive = i === currentStep;
              const isPending = i > currentStep;
              const Icon = step.icon;

              return (
                <div key={step.id} className="flex gap-4 relative">
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 transition-all duration-300 ${
                    isComplete ? 'bg-green-500 text-white' :
                    isActive ? 'bg-orange-500 text-white ring-4 ring-orange-100' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {isComplete ? <CheckCircle size={18} /> : <Icon size={18} />}
                  </div>

                  {/* Content */}
                  <div className={`flex-1 pt-1.5 transition-all duration-300 ${isPending ? 'opacity-40' : ''}`}>
                    <div className="flex items-center justify-between">
                      <p className={`font-semibold text-sm ${isActive ? 'text-orange-500' : isComplete ? 'text-green-600' : 'text-gray-600'}`}>
                        {step.label}
                      </p>
                      {isActive && (
                        <span className="flex items-center gap-1 text-xs text-orange-500 font-medium bg-orange-50 px-2 py-0.5 rounded-full">
                          <Clock size={10} className="animate-pulse" /> Now
                        </span>
                      )}
                      {isComplete && (
                        <span className="text-xs text-green-500 font-medium">Done ✓</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Driver Card */}
      <div className="bg-white rounded-3xl p-6 mb-6 border border-gray-100 animate-fade-up stagger-4">
        <h2 className="font-semibold text-gray-900 mb-4">Your Driver</h2>
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">{DRIVER.photo}</span>
          </div>

          <div className="flex-1">
            <p className="font-bold text-gray-900">{DRIVER.name}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Star size={12} className="text-yellow-400 fill-yellow-400" />
              <span>{DRIVER.rating}</span>
              <span className="text-gray-300">·</span>
              <span>{DRIVER.deliveries.toLocaleString()} deliveries</span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">{DRIVER.vehicle}</p>
          </div>

          {/* Contact */}
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center hover:bg-green-200 transition">
              <Phone size={16} />
            </button>
            <button className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-200 transition">
              <MessageCircle size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="bg-white rounded-3xl overflow-hidden mb-6 border border-gray-100 h-48 animate-fade-up stagger-5 relative">
        {/* Simulated map with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-orange-50">
          {/* Road lines */}
          <svg className="w-full h-full opacity-20" viewBox="0 0 400 200">
            <line x1="0" y1="100" x2="400" y2="100" stroke="#374151" strokeWidth="8" />
            <line x1="200" y1="0" x2="200" y2="200" stroke="#374151" strokeWidth="8" />
            <line x1="0" y1="50" x2="400" y2="150" stroke="#374151" strokeWidth="4" />
          </svg>
          {/* Driver dot */}
          <div
            className="absolute w-5 h-5 bg-orange-500 rounded-full border-2 border-white shadow-lg transition-all duration-1000"
            style={{
              left: `${20 + stepProgress * 50}%`,
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
          {/* Destination */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white shadow flex items-center justify-center">
              <Home size={14} className="text-white" />
            </div>
            <p className="text-xs font-medium text-gray-600 mt-1 text-center">You</p>
          </div>
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-gray-400 font-medium bg-white/80 px-3 py-1 rounded-full">
            Live map simulation
          </p>
        </div>
      </div>

      {/* Rating modal (appears after delivery) */}
      {showRating && (
        <div className="bg-white rounded-3xl p-6 border-2 border-orange-200 mb-6 animate-scale-in">
          <div className="text-center">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="font-display font-bold text-2xl text-gray-900 mb-1">Order Delivered!</h3>
            <p className="text-gray-400 text-sm mb-5">How was your experience?</p>
            <div className="flex justify-center gap-2 mb-4">
              {[1,2,3,4,5].map(s => (
                <button
                  key={s}
                  onClick={() => setRated(s)}
                  className={`text-3xl transition-transform hover:scale-125 ${s <= rated ? 'opacity-100' : 'opacity-30'}`}
                >
                  ⭐
                </button>
              ))}
            </div>
            {rated > 0 && (
              <button className="bg-orange-500 text-white rounded-xl px-6 py-2 text-sm font-semibold hover:bg-orange-600 transition">
                Submit Rating
              </button>
            )}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 animate-fade-up">
        <Link href="/" className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white rounded-2xl py-4 font-semibold hover:bg-gray-800 transition">
          <Home size={18} /> Home
        </Link>
        <Link href="/" className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white rounded-2xl py-4 font-semibold hover:bg-orange-600 transition">
          <RotateCcw size={18} /> Order Again
        </Link>
      </div>
    </div>
  );
}
