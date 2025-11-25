'use client';

import { Sparkles, Brain, Heart, Shield } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Interactive toys that adapt to your child\'s learning pace, making education fun and personalized through advanced AI technology.',
      gradient: 'from-indigo-50 to-transparent'
    },
    {
      icon: Sparkles,
      title: 'Creative Play',
      description: 'Spark imagination with toys that respond to creativity, encouraging children to explore, build, and create without limits.',
      gradient: 'from-emerald-50 to-transparent'
    },
    {
      icon: Heart,
      title: 'Emotional Intelligence',
      description: 'Smart companions that help children develop empathy, social skills, and emotional awareness through engaging interactions.',
      gradient: 'from-indigo-50 to-transparent'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Privacy-first design with parental controls, ensuring a safe digital environment for your child\'s development and exploration.',
      gradient: 'from-emerald-50 to-transparent'
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            The Future of Play is Here
          </h2>
          <p className="text-lg text-slate-500">
            AI Toys combines cutting-edge artificial intelligence with childhood wonder, creating toys that grow with your child.
          </p>
        </div>

        {/* Dynamic Grid with Gradient Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isIndigo = index % 2 === 0;
            
            return (
              <div
                key={index}
                className={`relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br ${service.gradient} border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group`}
              >
                {/* Icon with gradient background */}
                <div className={`inline-flex p-4 rounded-xl mb-6 ${isIndigo ? 'bg-indigo-100' : 'bg-emerald-100'} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-8 h-8 ${isIndigo ? 'text-indigo-600' : 'text-emerald-500'}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {service.description}
                </p>

                {/* Decorative gradient orb */}
                <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full ${isIndigo ? 'bg-indigo-100' : 'bg-emerald-100'} opacity-50 blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Get Started
            <Sparkles className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
