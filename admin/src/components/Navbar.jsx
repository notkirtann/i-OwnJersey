import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({ setToken }) => {
  return (
    <header className='sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200'>
      <div className='flex items-center justify-between h-16 sm:h-18 px-4 sm:px-6 lg:px-8'>
        {/* Logo & Admin Badge */}
        <div className='flex items-center gap-3'>
          <img
            className='h-8 sm:h-10 w-auto object-contain'
            src={assets.logo}
            alt='Admin Logo'
          />
          <span className='hidden sm:inline-flex items-center gap-1.5 rounded-full bg-zinc-100 border border-zinc-200 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-700'>
            <span className='w-1.5 h-1.5 rounded-full bg-red-600' />
            Admin Workspace
          </span>
        </div>

        {/* Logout Button */}
        <button
          type='button'
          onClick={() => setToken('')}
          className='inline-flex items-center gap-2 rounded-xl bg-[#0F1115] hover:bg-red-600 text-white px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-bold uppercase tracking-wider shadow-xs transition-colors cursor-pointer'
        >
          <svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9' />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
