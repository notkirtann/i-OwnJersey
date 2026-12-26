import React from 'react'

const Title = () => {
  return (
    <div className='bg-[#0B0D11] text-white border-b border-zinc-800/80'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-zinc-300'>
        <span className='inline-flex items-center gap-2'>
          <span className='w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse' />
          <span className='text-white font-bold'>OWN THE ORIGINAL</span>
        </span>
        <span className='hidden sm:inline text-zinc-600'>•</span>
        <span className='hidden sm:inline text-zinc-400'>
          Authentic Matchday Jerseys &amp; Pro Kits
        </span>
        <span className='hidden md:inline text-zinc-600'>•</span>
        <span className='hidden md:inline text-zinc-400'>
          7-Day Easy Exchange
        </span>
      </div>
    </div>
  )
}

export default Title
