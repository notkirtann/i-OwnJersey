import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useLocation } from 'react-router-dom'

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext)
  const [visible, setVisible] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  }, [location])

  if (!showSearch || !visible) {
    return null
  }

  return (
    <div className='bg-white border-b border-zinc-200/90 shadow-xs'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-center gap-3'>
        <div className='flex items-center w-full max-w-2xl rounded-full border border-zinc-300 bg-[#F8F8F7] px-5 py-2.5 focus-within:border-red-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-red-600/10 transition-all'>
          <svg
            className='w-4 h-4 text-zinc-400 mr-3 shrink-0'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth={2}
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z'
            />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type='text'
            placeholder='Search for jerseys, teams, clubs, studs...'
            className='flex-1 bg-transparent outline-none text-sm font-medium text-zinc-900 placeholder:text-zinc-400'
            autoFocus
          />
          {search && (
            <button
              type='button'
              onClick={() => setSearch('')}
              className='text-xs font-semibold text-zinc-400 hover:text-zinc-700 mr-1 cursor-pointer'
            >
              Clear
            </button>
          )}
        </div>
        <button
          type='button'
          onClick={() => setShowSearch(false)}
          aria-label='Close search'
          className='p-2.5 rounded-full text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer shrink-0'
        >
          <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default SearchBar
