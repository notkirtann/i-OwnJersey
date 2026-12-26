import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
      isActive
        ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
        : 'text-zinc-400 hover:bg-zinc-800/80 hover:text-white'
    }`

  return (
    <aside className='w-16 sm:w-20 md:w-64 shrink-0 bg-[#0B0D11] text-white border-r border-zinc-800 min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4.5rem)]'>
      <div className='sticky top-20 flex flex-col gap-2 p-2.5 sm:p-3 md:p-4'>
        <p className='hidden md:block px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500'>
          Management
        </p>

        {/* Add Items Link */}
        <NavLink to='/add' className={linkClass} title='Add Items'>
          <svg className='w-5 h-5 shrink-0 mx-auto md:mx-0' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
          </svg>
          <span className='hidden md:inline truncate'>Add Items</span>
        </NavLink>

        {/* List Items Link */}
        <NavLink to='/list' className={linkClass} title='List Items'>
          <svg className='w-5 h-5 shrink-0 mx-auto md:mx-0' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z' />
          </svg>
          <span className='hidden md:inline truncate'>List Items</span>
        </NavLink>

        {/* Orders Link */}
        <NavLink to='/orders' className={linkClass} title='Orders'>
          <svg className='w-5 h-5 shrink-0 mx-auto md:mx-0' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z' />
          </svg>
          <span className='hidden md:inline truncate'>Orders</span>
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
