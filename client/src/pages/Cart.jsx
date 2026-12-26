import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import CartTotal from '../components/CartTotal'
import { Link } from 'react-router-dom'

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext)

  const [cartData, setCartData] = useState([])

  useEffect(() => {
    if (products.length > 0) {
      const tempData = []
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            })
          }
        }
      }
      setCartData(tempData)
    }
  }, [cartItems, products])

  return (
    <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12'>
      <div className='flex items-center gap-3 mb-8 pb-5 border-b border-zinc-200'>
        <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
          Your{' '}
          <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
            Cart
          </span>
        </h1>
        <span className='rounded-full bg-zinc-200/80 px-3 py-0.5 text-xs font-bold text-zinc-700 tabular-nums'>
          {cartData.length} {cartData.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
        {/* Cart Items List */}
        <div className='lg:col-span-8 flex flex-col gap-4'>
          {cartData.length === 0 ? (
            <div className='rounded-2xl border border-dashed border-zinc-300 bg-white py-16 px-6 text-center'>
              <p className='font-display text-2xl font-extrabold uppercase text-zinc-900'>
                Your kit bag is empty
              </p>
              <p className='mt-1.5 text-sm text-zinc-500'>
                Explore our latest matchday jerseys and add your favorites.
              </p>
              <Link
                to='/collection'
                className='mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0F1115] hover:bg-red-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors'
              >
                Browse Collection
              </Link>
            </div>
          ) : (
            cartData.map((item, index) => {
              const productData = products.find((product) => product._id === item._id)
              if (!productData) return null

              return (
                <div
                  key={index}
                  className='rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs hover:border-zinc-300 transition-colors'
                >
                  <div className='flex items-center gap-4 sm:gap-5'>
                    <img
                      className='w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-xl bg-zinc-100 border border-zinc-200 shrink-0'
                      src={productData.image[0]}
                      alt={productData.name}
                    />
                    <div>
                      <p className='text-sm sm:text-base font-bold text-zinc-900'>
                        {productData.name}
                      </p>
                      <div className='flex items-center gap-3 mt-2.5'>
                        <span className='text-base sm:text-lg font-extrabold text-red-600 tabular-nums'>
                          {currency}
                          {productData.price}
                        </span>
                        <span className='rounded-lg border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-xs font-bold uppercase text-zinc-700'>
                          Size: {item.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className='flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-0 border-zinc-100'>
                    <div className='flex items-center gap-2'>
                      <span className='text-xs font-semibold text-zinc-400 uppercase sm:hidden'>
                        Qty
                      </span>
                      <input
                        onChange={(e) =>
                          e.target.value === '' || e.target.value === '0'
                            ? null
                            : updateQuantity(item._id, item.size, Number(e.target.value))
                        }
                        className='w-20 rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm font-bold text-center text-zinc-900 focus:border-red-600 focus:bg-white focus:outline-none tabular-nums'
                        type='number'
                        min={1}
                        defaultValue={item.quantity}
                      />
                    </div>

                    <button
                      type='button'
                      onClick={() => updateQuantity(item._id, item.size, 0)}
                      aria-label='Remove item'
                      className='p-2.5 rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer'
                    >
                      <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.9}>
                        <path strokeLinecap='round' strokeLinejoin='round' d='M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0' />
                      </svg>
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Summary Column */}
        <div className='lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-4'>
          <CartTotal />
          <button
            type='button'
            onClick={() => navigate('/place-order')}
            className='w-full rounded-xl bg-[#0F1115] hover:bg-red-600 text-white text-sm font-bold uppercase tracking-wider px-8 py-4 shadow-lg shadow-zinc-900/15 hover:shadow-red-600/25 transition-all cursor-pointer'
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
