'use client';

import { Check, Sparkles, Gift, Heart } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold">Special Launch Offer</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Pre-Order Your AI Toy Today
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Be among the first to experience the future of interactive play. Limited early bird pricing available now.
          </p>
        </div>

        {/* Centered Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-10 hover:shadow-md transition-all duration-300 relative overflow-hidden">
            {/* Popular Badge */}
            <div className="absolute top-0 right-0 bg-emerald-500 text-white px-6 py-2 rounded-bl-2xl font-semibold text-sm">
              Best Value
            </div>

            {/* Icon */}
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 mt-4">
              <Gift className="w-8 h-8 text-indigo-600" />
            </div>

            {/* Plan Name */}
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
              Early Bird Special
            </h3>
            <p className="text-slate-500 mb-6">
              Get your AI Toy at an exclusive pre-order price
            </p>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900">
                  $29
                </span>
                <span className="text-slate-500 line-through text-xl">$49</span>
              </div>
              <p className="text-sm text-emerald-500 font-semibold mt-2">
                Save $20 • Limited Time Only
              </p>
            </div>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md mb-8"
            >
              Pre-Order Now - $29
            </button>

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-slate-700">AI-powered interactive conversations</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-slate-700">Educational games and activities</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-slate-700">Voice recognition technology</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-slate-700">Safe, kid-friendly AI responses</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-slate-700">Free lifetime software updates</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-slate-700">1-year warranty included</span>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-500">
              <Heart className="w-4 h-4 text-emerald-500 fill-emerald-500" />
              <span className="text-sm">Loved by 10,000+ families worldwide</span>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm">
            Secure checkout powered by Stripe • 30-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
}
