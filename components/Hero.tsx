import Image from 'next/image'
import { Sora, Inter } from 'next/font/google'

const sora = Sora({ subsets: ['latin'] })
const inter = Inter({ subsets: ['latin'] })

export default function Hero() {
  return (
    <section className="relative bg-slate-950 pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-indigo-950/50 border border-indigo-800/50 rounded-full px-5 py-2 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className={`${inter.className} text-sm font-medium text-indigo-200`}>
                AI-Powered Learning Toys
              </span>
            </div>

            {/* Headline */}
            <h1 className={`${sora.className} text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white mb-6`}>
              The Future of
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400 mt-2">
                Play & Learning
              </span>
            </h1>

            {/* Description */}
            <p className={`${inter.className} text-xl text-slate-400 mb-10 leading-relaxed max-w-xl`}>
              Discover intelligent toys that adapt to your child's learning style. AI Toys combine cutting-edge technology with educational play to inspire curiosity and creativity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className={`${inter.className} bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md text-center`}
              >
                Get Started
              </a>
              <a 
                href="#services"
                className={`${inter.className} border-2 border-indigo-600 text-indigo-400 hover:bg-indigo-600 hover:text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 text-center`}
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-slate-800">
              <div>
                <div className={`${sora.className} text-3xl md:text-4xl font-bold text-white mb-1`}>50K+</div>
                <div className={`${inter.className} text-sm text-slate-500`}>Happy Families</div>
              </div>
              <div>
                <div className={`${sora.className} text-3xl md:text-4xl font-bold text-white mb-1`}>98%</div>
                <div className={`${inter.className} text-sm text-slate-500`}>Satisfaction Rate</div>
              </div>
              <div>
                <div className={`${sora.className} text-3xl md:text-4xl font-bold text-white mb-1`}>24/7</div>
                <div className={`${inter.className} text-sm text-slate-500`}>AI Support</div>
              </div>
            </div>
          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative">
            {/* Main Product Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
              <Image
                src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1920&q=80"
                alt="AI Toys Collection"
                width={800}
                height={900}
                className="w-full h-auto object-cover"
                priority
              />
              
              {/* Floating Card - Top Right */}
              <div className="absolute top-8 right-8 bg-white rounded-2xl shadow-lg p-6 max-w-[200px] border border-slate-100 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className={`${sora.className} text-2xl font-bold text-slate-900`}>AI</div>
                    <div className={`${inter.className} text-xs text-slate-500`}>Powered</div>
                  </div>
                </div>
                <p className={`${inter.className} text-xs text-slate-600 leading-relaxed`}>
                  Adaptive learning algorithms
                </p>
              </div>

              {/* Floating Card - Bottom Left */}
              <div className="absolute bottom-8 left-8 bg-white rounded-2xl shadow-lg p-6 max-w-[220px] border border-slate-100 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className={`${sora.className} text-sm font-bold text-slate-900`}>Safe & Secure</div>
                    <div className={`${inter.className} text-xs text-slate-500 mt-1`}>Child-friendly design</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-indigo-600/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Feature Pills */}
        <div className="mt-24 flex flex-wrap justify-center gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-full px-6 py-3 flex items-center gap-3">
            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className={`${inter.className} text-sm font-medium text-slate-300`}>Educational & Fun</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-full px-6 py-3 flex items-center gap-3">
            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className={`${inter.className} text-sm font-medium text-slate-300`}>Age-Appropriate Content</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-full px-6 py-3 flex items-center gap-3">
            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className={`${inter.className} text-sm font-medium text-slate-300`}>Parent Dashboard</span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-full px-6 py-3 flex items-center gap-3">
            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className={`${inter.className} text-sm font-medium text-slate-300`}>Regular Updates</span>
          </div>
        </div>
      </div>
    </section>
  )
}
