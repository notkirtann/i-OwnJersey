import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl, currency } from '../config'
import { toast } from 'react-toastify'

const List = ({ token }) => {
  const [list, setList] = useState([])

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/product/list')
      if (response.data.success) {
        setList(response.data.products)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + '/api/product/remove',
        { id },
        { headers: { token } }
      )
      if (response.data.success) {
        toast.success(response.data.message)
        await fetchList()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div>
      <div className='flex flex-wrap items-center justify-between gap-4 mb-6'>
        <div>
          <div className='flex items-center gap-3'>
            <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
              All{' '}
              <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
                Products
              </span>
            </h1>
            <span className='rounded-full bg-zinc-200/80 px-3 py-0.5 text-xs font-bold text-zinc-700 tabular-nums'>
              {list.length}
            </span>
          </div>
          <p className='text-sm text-zinc-500 mt-1'>
            Review catalog inventory and remove outdated listings.
          </p>
        </div>
      </div>

      <div className='rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-xs'>
        {/* Desktop Table Header */}
        <div className='hidden md:grid grid-cols-[80px_3fr_1.2fr_1fr_90px] items-center py-3.5 px-5 bg-zinc-50 border-b border-zinc-200 text-xs font-extrabold uppercase tracking-[0.14em] text-zinc-500'>
          <span>Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Price</span>
          <span className='text-center'>Action</span>
        </div>

        {/* Rows */}
        {list.length === 0 ? (
          <div className='py-14 px-6 text-center text-sm text-zinc-500'>
            No products listed yet.
          </div>
        ) : (
          <div className='divide-y divide-zinc-100'>
            {list.map((item, index) => (
              <div
                key={index}
                className='grid grid-cols-[64px_1fr_auto] md:grid-cols-[80px_3fr_1.2fr_1fr_90px] items-center gap-3 sm:gap-4 py-3.5 px-4 sm:px-5 text-sm hover:bg-zinc-50/80 transition-colors'
              >
                <img
                  className='w-14 h-16 object-cover rounded-xl bg-zinc-100 border border-zinc-200'
                  src={item.image?.[0]}
                  alt={item.name}
                />

                <div className='min-w-0'>
                  <p className='font-bold text-zinc-900 truncate'>{item.name}</p>
                  <div className='flex items-center gap-2 mt-1 md:hidden'>
                    <span className='rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-zinc-600'>
                      {item.category}
                    </span>
                    <span className='text-sm font-extrabold text-red-600 tabular-nums'>
                      {currency}
                      {item.price}
                    </span>
                  </div>
                </div>

                <div className='hidden md:block'>
                  <span className='inline-block rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-700'>
                    {item.category}
                  </span>
                </div>

                <p className='hidden md:block text-red-600 font-extrabold tabular-nums'>
                  {currency}
                  {item.price}
                </p>

                <div className='flex justify-end md:justify-center'>
                  <button
                    type='button'
                    onClick={() => removeProduct(item._id)}
                    aria-label={`Remove ${item.name}`}
                    className='p-2 rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer'
                  >
                    <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.9}>
                      <path strokeLinecap='round' strokeLinejoin='round' d='M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0' />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default List
