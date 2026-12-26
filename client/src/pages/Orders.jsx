import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

const Orders = () => {
  const { currency, backendUrl, token } = useContext(ShopContext)
  const [orderData, setOrderData] = useState([])

  // Fetch real user orders from backend
  const loadOrderData = async () => {
    try {
      if (!token) {
        return null
      }

      const response = await axios.post(
        backendUrl + '/api/order/userorders',
        {},
        { headers: { token } }
      )
      if (response.data.success) {
        let allOrdersItem = []
        response.data.orders.map((order) => {
          order.items.map((item) => {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrdersItem.push(item)
          })
        })
        setOrderData(allOrdersItem.reverse())
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [token])

  return (
    <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12'>
      <div className='flex items-center justify-between gap-4 mb-8 pb-5 border-b border-zinc-200'>
        <div className='flex items-center gap-3'>
          <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
            My{' '}
            <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
              Orders
            </span>
          </h1>
          <span className='rounded-full bg-zinc-200/80 px-3 py-0.5 text-xs font-bold text-zinc-700 tabular-nums'>
            {orderData.length}
          </span>
        </div>
      </div>

      <div className='flex flex-col gap-4'>
        {orderData.length === 0 ? (
          <div className='rounded-2xl border border-dashed border-zinc-300 bg-white py-16 px-6 text-center'>
            <p className='font-display text-2xl font-extrabold uppercase text-zinc-900'>
              No orders yet
            </p>
            <p className='mt-1.5 text-sm text-zinc-500'>
              Start shopping to see your matchday kit deliveries here.
            </p>
            <Link
              to='/collection'
              className='mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0F1115] hover:bg-red-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors'
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          orderData.map((item, index) => (
            <div
              key={index}
              className='rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs hover:border-zinc-300 transition-colors flex flex-col md:flex-row md:items-center md:justify-between gap-5'
            >
              <div className='flex items-start gap-4 sm:gap-5'>
                <img
                  className='w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-xl bg-zinc-100 border border-zinc-200 shrink-0'
                  src={item.image?.[0]}
                  alt={item.name}
                />
                <div className='flex flex-col gap-1.5'>
                  <p className='text-base sm:text-lg font-bold text-zinc-900'>
                    {item.name}
                  </p>
                  <div className='flex flex-wrap items-center gap-2.5 text-sm'>
                    <span className='text-lg font-extrabold text-red-600 tabular-nums'>
                      {currency}
                      {item.price}
                    </span>
                    <span className='rounded-lg bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-700'>
                      Qty: {item.quantity}
                    </span>
                    <span className='rounded-lg bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 uppercase'>
                      Size: {item.size}
                    </span>
                  </div>
                  <div className='flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-500 mt-1.5'>
                    <p>
                      Date:{' '}
                      <span className='font-semibold text-zinc-700'>
                        {new Date(item.date).toDateString()}
                      </span>
                    </p>
                    <p>
                      Payment:{' '}
                      <span className='font-semibold text-zinc-700 uppercase'>
                        {item.paymentMethod}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className='flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t md:border-0 border-zinc-100'>
                <div className='inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5'>
                  <span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
                  <span className='text-xs sm:text-sm font-bold text-emerald-700'>
                    {item.status}
                  </span>
                </div>

                <button
                  type='button'
                  onClick={loadOrderData}
                  className='rounded-xl border border-zinc-300 bg-white hover:bg-[#0F1115] hover:text-white hover:border-[#0F1115] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors cursor-pointer'
                >
                  Track Order
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Orders
