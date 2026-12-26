import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'

const RelatedProducts = ({ category, subCategory }) => {
  const { products } = useContext(ShopContext)
  const [related, setRelated] = useState([])

  useEffect(() => {
    if (products.length > 0 && category && subCategory) {
      let productsCopy = products.slice()

      // same category
      productsCopy = productsCopy.filter((item) => category === item.category)

      // same subCategory
      productsCopy = productsCopy.filter((item) => subCategory === item.subCategory)

      // top 5 related items
      setRelated(productsCopy.slice(0, 5))
    }
  }, [products, category, subCategory])

  return (
    <section className='mt-20 pt-12 border-t border-zinc-200'>
      <div className='text-center mb-10'>
        <div className='inline-flex items-center gap-2.5 mb-2'>
          <span className='w-8 h-[2px] bg-red-600' />
          <span className='text-xs font-bold uppercase tracking-[0.2em] text-red-600'>
            Complete The Kit
          </span>
          <span className='w-8 h-[2px] bg-red-600' />
        </div>
        <h2 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
          Related{' '}
          <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
            Products
          </span>
        </h2>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-6'>
        {related.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </section>
  )
}

export default RelatedProducts
