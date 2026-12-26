import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'
const currency = '$'

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([])

  const fetchAllOrders = async () => {
    if (!token) {
      return null
    }

    try {
      const response = await axios.post(
        backendUrl + '/api/order/list',
        {},
        { headers: { token } }
      )
      if (response.data.success) {
        setOrders(response.data.orders.reverse())
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        backendUrl + '/api/order/status',
        { orderId, status: event.target.value },
        { headers: { token } }
      )
      if (response.data.success) {
        await fetchAllOrders()
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchAllOrders()
  }, [token])

  return (
    <div>
      <div className='mb-6'>
        <div className='flex items-center gap-3'>
          <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
            Customer{' '}
            <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
              Orders
            </span>
          </h1>
          <span className='rounded-full bg-zinc-200/80 px-3 py-0.5 text-xs font-bold text-zinc-700 tabular-nums'>
            {orders.length}
          </span>
        </div>
        <p className='text-sm text-zinc-500 mt-1'>
          Track shipments and update fulfillment statuses in real time.
        </p>
      </div>

      <div className='flex flex-col gap-4'>
        {orders.length === 0 ? (
          <div className='rounded-2xl border border-dashed border-zinc-300 bg-white py-14 px-6 text-center text-sm text-zinc-500'>
            No orders found yet.
          </div>
        ) : (
          orders.map((order, index) => (
            <div
              key={index}
              className='rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xs hover:border-zinc-300 transition-colors grid grid-cols-1 sm:grid-cols-[56px_1.6fr_1fr] lg:grid-cols-[56px_2fr_1fr_0.7fr_180px] gap-5 items-start text-xs sm:text-sm text-zinc-700'
            >
              {/* Order Icon */}
              <div className='w-12 h-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center shrink-0'>
                <img className='w-7 h-7 object-contain' src={assets.parcel_icon} alt='Parcel' />
              </div>

              {/* Order Items & Address */}
              <div>
                <div className='font-semibold text-zinc-900'>
                  {order.items.map((item, idx) => {
                    if (idx === order.items.length - 1) {
                      return (
                        <p className='py-0.5' key={idx}>
                          {item.name} × {item.quantity}{' '}
                          <span className='inline-block rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-bold uppercase text-zinc-700 ml-1'>
                            {item.size}
                          </span>
                        </p>
                      )
                    } else {
                      return (
                        <p className='py-0.5' key={idx}>
                          {item.name} × {item.quantity}{' '}
                          <span className='inline-block rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-bold uppercase text-zinc-700 ml-1'>
                            {item.size}
                          </span>
                          ,
                        </p>
                      )
                    }
                  })}
                </div>

                <p className='mt-3 mb-1 font-bold text-zinc-900'>
                  {order.address.firstName + ' ' + order.address.lastName}
                </p>
                <div className='text-xs text-zinc-500 leading-relaxed'>
                  <p>{order.address.street + ','}</p>
                  <p>
                    {order.address.city +
                      ', ' +
                      order.address.state +
                      ', ' +
                      order.address.country +
                      ', ' +
                      order.address.zipcode}
                  </p>
                </div>
                <p className='text-xs font-semibold text-zinc-700 mt-1.5'>
                  {order.address.phone}
                </p>
              </div>

              {/* Order Info */}
              <div className='flex flex-col gap-1.5 text-xs sm:text-sm'>
                <p className='font-bold text-zinc-900'>
                  Items: <span className='tabular-nums'>{order.items.length}</span>
                </p>
                <p className='text-zinc-600'>
                  Method:{' '}
                  <span className='font-semibold text-zinc-800 uppercase'>
                    {order.paymentMethod}
                  </span>
                </p>
                <p className='text-zinc-600 flex items-center gap-1.5'>
                  Payment:
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      order.payment
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {order.payment ? 'Done' : 'Pending'}
                  </span>
                </p>
                <p className='text-zinc-500 text-xs'>
                  Date: {new Date(order.date).toLocaleDateString()}
                </p>
              </div>

              {/* Price */}
              <p className='text-base sm:text-lg font-extrabold text-red-600 tabular-nums'>
                {currency}
                {order.amount}
              </p>

              {/* Status Dropdown */}
              <select
                onChange={(event) => statusHandler(event, order._id)}
                value={order.status}
                className='w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 bg-[#F8F8F7] text-xs sm:text-sm font-bold text-zinc-900 hover:border-zinc-400 focus:bg-white focus:border-red-600 focus:outline-none cursor-pointer transition-colors'
              >
                <option value='Order Placed'>Order Placed</option>
                <option value='Packing'>Packing</option>
                <option value='Shipped'>Shipped</option>
                <option value='Out for delivery'>Out for delivery</option>
                <option value='Delivered'>Delivered</option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Orders
