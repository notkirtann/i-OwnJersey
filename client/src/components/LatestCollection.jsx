import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'
import { Link } from 'react-router-dom'

const LatestCollection = () => {
  const { products } = useContext(ShopContext)
  const [latestProduct, setLatestProduct] = useState([])

  useEffect(() => {
    setLatestProduct(products.slice(0, 10))
  }, [products])

  return (
    <section className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16'>
      <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10'>
        <div>
          <div className='inline-flex items-center gap-2 mb-2'>
            <span className='w-6 h-[2px] bg-red-600' />
            <span className='text-xs font-bold uppercase tracking-[0.2em] text-red-600'>
              Fresh Drops
            </span>
          </div>
          <h2 className='font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-zinc-900'>
            Latest{' '}
            <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
              Collection
            </span>
          </h2>
          <p className='mt-2 text-sm sm:text-base text-zinc-500 max-w-xl'>
            Unleash your inner champion with our premium sports jerseys. Authentic quality meets unbeatable style.
          </p>
        </div>

        <Link
          to='/collection'
          className='inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-900 hover:border-red-600 hover:text-red-600 transition-colors'
        >
          <span>View All Kits</span>
          <svg className='w-3.5 h-3.5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2.5}>
            <path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3' />
          </svg>
        </Link>
      </div>

      {/* Rendering Products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-6'>
        {latestProduct.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  )
}

export default LatestCollection
