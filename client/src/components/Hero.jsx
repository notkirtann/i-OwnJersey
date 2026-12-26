import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-4'>
      <div className='relative overflow-hidden rounded-3xl bg-[#0B0D11] text-white border border-zinc-800/80 shadow-2xl shadow-zinc-900/15 grid grid-cols-1 lg:grid-cols-12 min-h-[460px] sm:min-h-[540px]'>
        {/* Subtle pitch-grid & ambient crimson glow */}
        <div
          className='pointer-events-none absolute inset-0 opacity-20'
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 28%, rgba(220,38,38,0.45), transparent 48%), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 44px 44px, 44px 44px',
          }}
        />

        {/* Hero Left Content */}
        <div className='relative z-10 lg:col-span-6 flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-14 lg:py-16'>
          <div className='inline-flex items-center gap-2.5 self-start rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 mb-6'>
            <span className='w-2 h-2 rounded-full bg-red-500 animate-pulse' />
            <span className='text-[11px] font-bold uppercase tracking-[0.2em] text-red-400'>
              Our Bestsellers • 24/25 Drop
            </span>
          </div>

          <h1 className='font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-[0.95] text-white'>
            Latest{' '}
            <span className='bg-gradient-to-r from-red-500 via-orange-400 to-amber-300 bg-clip-text text-transparent'>
              Arrivals
            </span>
          </h1>

          <p className='mt-5 text-sm sm:text-base text-zinc-300 max-w-md leading-relaxed font-medium'>
            Own the pitch. Dominate the game. Authentic matchday jerseys, training kits, and elite studs engineered for champions.
          </p>

          <div className='mt-8 flex flex-wrap items-center gap-4'>
            <Link
              to='/collection'
              className='group inline-flex items-center gap-3 rounded-xl bg-red-600 hover:bg-red-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-red-600/25 transition-all duration-300 hover:-translate-y-0.5'
            >
              <span>Shop Now</span>
              <svg
                className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={2.5}
              >
                <path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3' />
              </svg>
            </Link>

            <Link
              to='/about'
              className='inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-zinc-200 transition-colors'
            >
              Our Story
            </Link>
          </div>

          <div className='mt-10 pt-6 border-t border-zinc-800/90 grid grid-cols-3 gap-4 max-w-md'>
            <div>
              <p className='font-display text-2xl font-extrabold text-white'>100%</p>
              <p className='text-[11px] uppercase tracking-wider text-zinc-400 font-semibold'>Authentic Kits</p>
            </div>
            <div>
              <p className='font-display text-2xl font-extrabold text-white'>7-Day</p>
              <p className='text-[11px] uppercase tracking-wider text-zinc-400 font-semibold'>Easy Returns</p>
            </div>
            <div>
              <p className='font-display text-2xl font-extrabold text-white'>24/7</p>
              <p className='text-[11px] uppercase tracking-wider text-zinc-400 font-semibold'>Fan Support</p>
            </div>
          </div>
        </div>

        {/* Hero Right Image */}
        <div className='relative lg:col-span-6 min-h-[300px] sm:min-h-[380px] lg:min-h-full overflow-hidden'>
          <img
            src={assets.hero_img}
            alt='Featured Matchday Jersey'
            className='w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105'
          />
          {/* Smooth seam blend on desktop and bottom edge */}
          <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0B0D11] lg:via-[#0B0D11]/25 lg:to-transparent' />

          <div className='absolute bottom-5 right-5 rounded-2xl bg-black/70 backdrop-blur-md border border-white/15 px-4 py-2.5'>
            <p className='text-[10px] font-bold uppercase tracking-[0.2em] text-red-400'>Matchday Ready</p>
            <p className='text-xs font-semibold text-white'>Player &amp; Stadium Editions</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
