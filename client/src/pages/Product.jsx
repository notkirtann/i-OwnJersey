import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import RelatedProducts from '../components/RelatedProduct'

const Product = () => {
  const { productId } = useParams()
  const { products, currency, addToCart } = useContext(ShopContext)
  const [productData, setProductData] = useState(false)
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        return null
      }
    })
  }

  useEffect(() => {
    fetchProductData()
  }, [productId, products])

  return productData ? (
    <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 transition-opacity ease-in duration-500 opacity-100'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
        {/* Product Gallery */}
        <div className='lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3.5'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-auto sm:w-20 w-full gap-2.5 shrink-0'>
            {productData.image.map((item, index) => (
              <button
                type='button'
                onClick={() => setImage(item)}
                key={index}
                className={`w-20 sm:w-full aspect-square rounded-xl overflow-hidden border-2 bg-zinc-100 shrink-0 cursor-pointer transition-all ${
                  item === image
                    ? 'border-red-600 ring-2 ring-red-600/20'
                    : 'border-zinc-200 hover:border-zinc-400'
                }`}
              >
                <img src={item} className='w-full h-full object-cover' alt='' />
              </button>
            ))}
          </div>

          <div className='flex-1 rounded-2xl border border-zinc-200/90 bg-white p-2 sm:p-3 shadow-xs'>
            <div className='aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-100'>
              <img
                className='w-full h-full object-cover object-center'
                src={image}
                alt={productData.name}
              />
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className='lg:col-span-6 flex flex-col'>
          <div className='inline-flex items-center gap-2 self-start rounded-full bg-zinc-200/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-700 mb-3'>
            <span>{productData.category}</span>
            <span className='text-zinc-400'>•</span>
            <span className='text-red-600'>{productData.subCategory}</span>
          </div>

          <h1 className='font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-zinc-900 leading-none'>
            {productData.name}
          </h1>

          {/* Rating */}
          <div className='flex items-center gap-2 mt-4'>
            <div className='flex items-center gap-0.5 text-amber-500'>
              {[1, 2, 3, 4].map((star) => (
                <svg key={star} className='w-4 h-4 fill-current' viewBox='0 0 20 20'>
                  <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                </svg>
              ))}
              <svg className='w-4 h-4 text-zinc-300 fill-current' viewBox='0 0 20 20'>
                <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
              </svg>
            </div>
            <span className='text-xs font-semibold text-zinc-500'>(122 Verified Reviews)</span>
          </div>

          <p className='mt-5 text-3xl sm:text-4xl font-extrabold tabular-nums text-red-600'>
            {currency}
            {productData.price}
          </p>

          <p className='mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl'>
            {productData.description}
          </p>

          {/* Size Selection */}
          <div className='mt-8'>
            <div className='flex items-center justify-between max-w-md mb-3'>
              <p className='text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-900'>
                Select Size
              </p>
              {size && (
                <span className='text-xs font-semibold text-red-600'>
                  Selected: {size}
                </span>
              )}
            </div>
            <div className='flex flex-wrap gap-2.5'>
              {productData.sizes.map((item, index) => (
                <button
                  type='button'
                  onClick={() => setSize(item)}
                  key={index}
                  className={`min-w-[54px] rounded-xl border px-5 py-2.5 text-sm font-bold uppercase tracking-wide cursor-pointer transition-all ${
                    item === size
                      ? 'border-red-600 bg-red-600 text-white shadow-md shadow-red-600/20'
                      : 'border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className='mt-8'>
            <button
              type='button'
              onClick={() => addToCart(productData._id, size)}
              className='w-full sm:w-auto min-w-[240px] rounded-xl bg-[#0F1115] hover:bg-red-600 text-white px-8 py-4 text-sm font-bold uppercase tracking-wider shadow-lg shadow-zinc-900/15 hover:shadow-red-600/25 transition-all cursor-pointer'
            >
              Add to Cart
            </button>
          </div>

          {/* Guarantees */}
          <div className='mt-8 rounded-2xl border border-zinc-200 bg-white p-5 flex flex-col gap-3 text-sm text-zinc-600'>
            <div className='flex items-center gap-3'>
              <span className='w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0'>
                <svg className='w-3.5 h-3.5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2.5}>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12.75l6 6 9-13.5' />
                </svg>
              </span>
              <span>100% Original authentic product.</span>
            </div>
            <div className='flex items-center gap-3'>
              <span className='w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0'>
                <svg className='w-3.5 h-3.5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2.5}>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12.75l6 6 9-13.5' />
                </svg>
              </span>
              <span>Cash on delivery is available on this product.</span>
            </div>
            <div className='flex items-center gap-3'>
              <span className='w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0'>
                <svg className='w-3.5 h-3.5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2.5}>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12.75l6 6 9-13.5' />
                </svg>
              </span>
              <span>Easy return and exchange policy within 7 days.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Review Section */}
      <div className='mt-16 rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-xs'>
        <div className='flex border-b border-zinc-200 bg-zinc-50'>
          <span className='px-6 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider bg-white text-red-600 border-r border-zinc-200'>
            Description
          </span>
          <span className='px-6 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-500'>
            Reviews (122)
          </span>
        </div>
        <div className='flex flex-col gap-4 px-6 sm:px-8 py-7 text-sm text-zinc-600 leading-relaxed'>
          <p>
            An authentic jersey that represents your passion for the game. Our premium sports apparel is designed for true fans who demand quality and style. Whether you&apos;re at the stadium or on the streets, wear your colors with pride.
          </p>
          <p>
            Each product features detailed team branding, official logos, and authentic colors. Available in multiple sizes with a comfortable athletic fit designed for both performance and everyday wear.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : (
    <div className='opacity-0' />
  )
}

export default Product
