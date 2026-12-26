import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'

const BestSeller = () => {
  const { products } = useContext(ShopContext)
  const [bestseller, setBestSeller] = useState([])

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller)
    setBestSeller(bestProduct.slice(0, 5))
  }, [products])

  return (
    <section className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-6'>
      <div className='relative overflow-hidden rounded-3xl bg-[#0B0D11] text-white border border-zinc-800 px-5 py-12 sm:px-10 sm:py-14 shadow-xl shadow-zinc-900/10'>
        {/* Ambient spotlight */}
        <div
          className='pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full opacity-25 blur-3xl'
          style={{ background: 'radial-gradient(circle, #dc2626 0%, transparent 70%)' }}
        />

        <div className='relative z-10 text-center mb-10'>
          <div className='inline-flex items-center gap-2.5 mb-3'>
            <span className='w-8 h-[2px] bg-gradient-to-r from-red-600 to-orange-500' />
            <span className='text-xs font-bold uppercase tracking-[0.22em] text-red-400'>
              Fan Favorites
            </span>
            <span className='w-8 h-[2px] bg-gradient-to-r from-orange-500 to-red-600' />
          </div>

          <h2 className='font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight'>
            Best{' '}
            <span className='bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent'>
              Sellers
            </span>
          </h2>
          <p className='mt-3 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto'>
            Championship quality. Match-worn inspiration. The iconic jerseys that legends are made of.
          </p>
        </div>

        <div className='relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-6'>
          {bestseller.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              dark
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSeller
