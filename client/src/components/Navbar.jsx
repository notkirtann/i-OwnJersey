import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

export const adminPanelUrl = import.meta.env.VITE_ADMIN_URL

const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContext)

  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
  }

  const cartCount = getCartCount()

  return (
    <header className='sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200/80'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4'>
        {/* Brand Logo */}
        <Link to='/' className='flex items-center shrink-0 group'>
          <img
            src={assets.logo}
            alt='i-OwnJersey'
            className='h-9 sm:h-11 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]'
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className='hidden sm:flex items-center gap-7 lg:gap-9 text-[13px] font-bold tracking-[0.12em] uppercase text-zinc-700'>
          <NavLink
            to='/'
            className='desktop-nav-link relative py-1.5 hover:text-red-600 transition-colors'
          >
            <span>Home</span>
            <span className='nav-indicator absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-300 opacity-0' />
          </NavLink>
          <NavLink
            to='/collection'
            className='desktop-nav-link relative py-1.5 hover:text-red-600 transition-colors'
          >
            <span>Collection</span>
            <span className='nav-indicator absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-300 opacity-0' />
          </NavLink>
          <NavLink
            to='/about'
            className='desktop-nav-link relative py-1.5 hover:text-red-600 transition-colors'
          >
            <span>About</span>
            <span className='nav-indicator absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-300 opacity-0' />
          </NavLink>
          <NavLink
            to='/contact'
            className='desktop-nav-link relative py-1.5 hover:text-red-600 transition-colors'
          >
            <span>Contact</span>
            <span className='nav-indicator absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-300 opacity-0' />
          </NavLink>
          {!token && (
            <a
              href={adminPanelUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 rounded-full bg-[#0F1115] text-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-red-600 transition-colors shadow-xs'
            >
              <span className='w-1.5 h-1.5 rounded-full bg-red-500' />
              <span>Admin</span>
            </a>
          )}
        </nav>

        {/* Action Icons */}
        <div className='flex items-center gap-2 sm:gap-3'>
          {/* Search Trigger */}
          <button
            type='button'
            onClick={() => setShowSearch(true)}
            aria-label='Search jerseys'
            className='p-2.5 rounded-full text-zinc-700 hover:text-red-600 hover:bg-zinc-100 transition-colors cursor-pointer'
          >
            <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
              <path strokeLinecap='round' strokeLinejoin='round' d='M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z' />
            </svg>
          </button>

          {/* Profile / Auth Dropdown */}
          <div className='group relative'>
            <button
              type='button'
              onClick={() => (token ? null : navigate('/login'))}
              aria-label='Account'
              className='p-2.5 rounded-full text-zinc-700 hover:text-red-600 hover:bg-zinc-100 transition-colors cursor-pointer flex items-center gap-1'
            >
              <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                <path strokeLinecap='round' strokeLinejoin='round' d='M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.118a7.5 7.5 0 0115 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.5-1.632z' />
              </svg>
            </button>

            {token && (
              <div className='group-hover:block hidden absolute right-0 pt-2 z-50'>
                <div className='w-48 rounded-2xl bg-[#0F1115] text-white border border-zinc-800 shadow-2xl shadow-black/25 p-2'>
                  <p
                    onClick={() => navigate('/profile')}
                    className='cursor-pointer rounded-xl px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:bg-zinc-800 hover:text-white transition-colors'
                  >
                    My Profile
                  </p>
                  <Link
                    to='/orders'
                    className='block rounded-xl px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:bg-zinc-800 hover:text-white transition-colors'
                  >
                    Orders
                  </Link>
                  <div className='my-1 border-t border-zinc-800' />
                  <p
                    onClick={logout}
                    className='cursor-pointer rounded-xl px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-400 hover:bg-red-600/15 hover:text-red-300 transition-colors'
                  >
                    Logout
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Cart Button */}
          <Link
            to='/cart'
            aria-label='Shopping Cart'
            className='relative p-2.5 rounded-full text-zinc-700 hover:text-red-600 hover:bg-zinc-100 transition-colors'
          >
            <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
              <path strokeLinecap='round' strokeLinejoin='round' d='M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z' />
            </svg>
            <span className='absolute top-1 right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-red-600 text-white text-[10px] font-extrabold leading-none ring-2 ring-white'>
              {cartCount}
            </span>
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type='button'
            onClick={() => setVisible(true)}
            aria-label='Open menu'
            className='p-2.5 rounded-full text-zinc-700 hover:bg-zinc-100 sm:hidden cursor-pointer'
          >
            <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
              <path strokeLinecap='round' strokeLinejoin='round' d='M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5' />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-40 transition-opacity duration-300 sm:hidden ${
          visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setVisible(false)}
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 right-0 h-screen w-72 bg-[#0B0D11] text-white z-50 border-l border-zinc-800 shadow-2xl transition-transform duration-300 sm:hidden flex flex-col ${
          visible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='flex items-center justify-between px-6 py-5 border-b border-zinc-800'>
          <span className='font-display text-xl font-extrabold uppercase tracking-wider text-white'>
            Menu
          </span>
          <button
            type='button'
            onClick={() => setVisible(false)}
            aria-label='Close menu'
            className='p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer'
          >
            <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
              <path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
            </svg>
          </button>
        </div>

        <div className='flex flex-col py-2'>
          <NavLink
            onClick={() => setVisible(false)}
            to='/'
            className='mobile-nav-link py-3.5 px-6 border-b border-zinc-800/70 text-sm font-semibold uppercase tracking-wider text-zinc-200 hover:bg-zinc-900 transition-colors'
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            to='/collection'
            className='mobile-nav-link py-3.5 px-6 border-b border-zinc-800/70 text-sm font-semibold uppercase tracking-wider text-zinc-200 hover:bg-zinc-900 transition-colors'
          >
            Collection
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            to='/about'
            className='mobile-nav-link py-3.5 px-6 border-b border-zinc-800/70 text-sm font-semibold uppercase tracking-wider text-zinc-200 hover:bg-zinc-900 transition-colors'
          >
            About
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            to='/contact'
            className='mobile-nav-link py-3.5 px-6 border-b border-zinc-800/70 text-sm font-semibold uppercase tracking-wider text-zinc-200 hover:bg-zinc-900 transition-colors'
          >
            Contact
          </NavLink>
          {!token && (
            <a
              href={adminPanelUrl}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => setVisible(false)}
              className='mx-6 mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 px-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-red-500 transition-colors'
            >
              Admin Panel
            </a>
          )}
        </div>
      </aside>
    </header>
  )
}

export default Navbar
