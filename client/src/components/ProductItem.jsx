import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'

const ProductItem = ({ id, image, name, price, dark = false }) => {
  const { currency } = useContext(ShopContext)

  return (
    <Link
      to={`/product/${id}`}
      className={`group flex flex-col rounded-2xl p-2.5 transition-all duration-300 ${
        dark
          ? 'bg-zinc-900/70 border border-zinc-800/90 hover:border-red-500/60 hover:bg-zinc-900'
          : 'bg-white border border-zinc-200/80 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-900/5'
      }`}
    >
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-xl ${
          dark ? 'bg-zinc-800/70' : 'bg-zinc-100'
        }`}
      >
        <img
          src={image?.[0]}
          alt={name}
          loading='lazy'
          className='w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105'
        />
        <div className='pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
        <span className='pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-900 shadow-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300'>
          View Kit
          <svg className='w-3 h-3 text-red-600' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2.5}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3' />
          </svg>
        </span>
      </div>

      <div className='pt-3.5 pb-1 px-1 flex flex-col gap-1'>
        <p
          className={`text-sm font-bold tracking-tight truncate transition-colors ${
            dark
              ? 'text-zinc-100 group-hover:text-red-400'
              : 'text-zinc-900 group-hover:text-red-600'
          }`}
        >
          {name}
        </p>
        <div className='flex items-center justify-between'>
          <p
            className={`text-base font-extrabold tabular-nums ${
              dark ? 'text-red-400' : 'text-red-600'
            }`}
          >
            {currency}
            {price}
          </p>
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
              dark ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-100 text-zinc-500'
            }`}
          >
            Official
          </span>
        </div>
      </div>
    </Link>
  )
}

export default ProductItem
