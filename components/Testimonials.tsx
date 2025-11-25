'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "My daughter's AI Toys robot has become her best friend. It adapts to her learning pace and keeps her engaged for hours. The educational value is incredible!",
      author: "Sarah Mitchell",
      role: "Parent of 6-year-old",
      avatar: "https://i.pravatar.cc/150?img=10",
      rating: 5
    },
    {
      quote: "As an educator, I'm amazed by how AI Toys blend play with learning. The kids don't even realize they're developing critical thinking skills while having fun.",
      author: "Michael Chen",
      role: "Elementary School Teacher",
      avatar: "https://i.pravatar.cc/150?img=33",
      rating: 5
    },
    {
      quote: "The interactive storytelling feature is pure magic. My son creates entire worlds with his AI companion, and it's boosted his creativity and language skills tremendously.",
      author: "Emily Rodriguez",
      role: "Parent of 8-year-old",
      avatar: "https://i.pravatar.cc/150?img=5",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Loved by Parents & Educators
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Discover how AI Toys are transforming playtime into meaningful learning experiences
          </p>
        </div>

        <div className="relative">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 md:p-16">
            <Quote className="w-16 h-16 text-indigo-600 mb-8" />
            
            <div className="flex mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <span key={i} className="text-emerald-500 text-2xl">★</span>
              ))}
            </div>

            <blockquote className="text-2xl md:text-3xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-10">
              "{current.quote}"
            </blockquote>

            <div className="flex items-center gap-4">
              <Image
                src={current.avatar}
                alt={current.author}
                width={64}
                height={64}
                className="rounded-full"
              />
              <div>
                <div className="font-semibold text-slate-900 text-lg">{current.author}</div>
                <div className="text-slate-500">{current.role}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-xl bg-white border border-slate-100 text-slate-900 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-300 shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-indigo-600 w-8' : 'bg-slate-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-xl bg-white border border-slate-100 text-slate-900 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all duration-300 shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
