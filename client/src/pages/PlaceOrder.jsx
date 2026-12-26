import React, { useContext, useState } from 'react'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod')
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useContext(ShopContext)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: '',
  })

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setFormData((data) => ({ ...data, [name]: value }))
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      let orderItems = []

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            )
            if (itemInfo) {
              itemInfo.size = item
              itemInfo.quantity = cartItems[items][item]
              orderItems.push(itemInfo)
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      }

      switch (method) {
        // API Calls for COD
        case 'cod': {
          const response = await axios.post(
            backendUrl + '/api/order/place',
            orderData,
            { headers: { token } }
          )
          if (response.data.success) {
            setCartItems({})
            navigate('/orders')
          } else {
            toast.error(response.data.message)
          }
          break
        }

        // api for Stripe
        case 'stripe':
          toast.info('Stripe integration jald hi aayega')
          break

        // api for razorpay
        case 'razorpay':
          toast.info('Razorpay integration coming soon')
          break

        default:
          break
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const inputStyle =
    'w-full px-4 py-3 rounded-xl border border-zinc-300 bg-[#F8F8F7] text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all'

  return (
    <form
      onSubmit={onSubmitHandler}
      className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12'
    >
      <div className='mb-8 pb-5 border-b border-zinc-200'>
        <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
          Checkout &amp;{' '}
          <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
            Delivery
          </span>
        </h1>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
        {/* Left Side: Delivery Information */}
        <div className='lg:col-span-7 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col gap-4'>
          <h2 className='font-display text-2xl font-extrabold uppercase tracking-tight text-zinc-900 mb-2'>
            Delivery Information
          </h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <input
              required
              name='firstName'
              onChange={onChangeHandler}
              value={formData.firstName}
              className={inputStyle}
              type='text'
              placeholder='First name'
            />
            <input
              required
              name='lastName'
              onChange={onChangeHandler}
              value={formData.lastName}
              className={inputStyle}
              type='text'
              placeholder='Last name'
            />
          </div>

          <input
            required
            name='email'
            onChange={onChangeHandler}
            value={formData.email}
            className={inputStyle}
            type='email'
            placeholder='Email address'
          />
          <input
            required
            name='street'
            onChange={onChangeHandler}
            value={formData.street}
            className={inputStyle}
            type='text'
            placeholder='Street address'
          />

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <input
              required
              name='city'
              onChange={onChangeHandler}
              value={formData.city}
              className={inputStyle}
              type='text'
              placeholder='City'
            />
            <input
              required
              name='state'
              onChange={onChangeHandler}
              value={formData.state}
              className={inputStyle}
              type='text'
              placeholder='State'
            />
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <input
              required
              name='zipcode'
              onChange={onChangeHandler}
              value={formData.zipcode}
              className={inputStyle}
              type='number'
              placeholder='Zipcode'
            />
            <input
              required
              name='country'
              onChange={onChangeHandler}
              value={formData.country}
              className={inputStyle}
              type='text'
              placeholder='Country'
            />
          </div>

          <input
            required
            name='phone'
            onChange={onChangeHandler}
            value={formData.phone}
            className={inputStyle}
            type='number'
            placeholder='Phone number'
          />
        </div>

        {/* Right Side: Cart Totals & Payment */}
        <div className='lg:col-span-5 flex flex-col gap-6'>
          <CartTotal />

          <div className='rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs'>
            <h2 className='font-display text-2xl font-extrabold uppercase tracking-tight text-zinc-900 mb-4'>
              Payment Method
            </h2>

            <div className='flex flex-col sm:flex-row lg:flex-col gap-3'>
              {/* Stripe */}
              <div
                onClick={() => setMethod('stripe')}
                className={`flex items-center gap-3.5 rounded-xl border p-3.5 px-4 cursor-pointer transition-all ${
                  method === 'stripe'
                    ? 'border-red-600 bg-red-50/70 ring-2 ring-red-600/15'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    method === 'stripe' ? 'border-red-600' : 'border-zinc-400'
                  }`}
                >
                  {method === 'stripe' && (
                    <div className='w-2.5 h-2.5 bg-red-600 rounded-full' />
                  )}
                </div>
                <img
                  className='h-5 object-contain'
                  src={assets.stripe_logo}
                  alt='Stripe'
                />
              </div>

              {/* Razorpay */}
              <div
                onClick={() => setMethod('razorpay')}
                className={`flex items-center gap-3.5 rounded-xl border p-3.5 px-4 cursor-pointer transition-all ${
                  method === 'razorpay'
                    ? 'border-red-600 bg-red-50/70 ring-2 ring-red-600/15'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    method === 'razorpay' ? 'border-red-600' : 'border-zinc-400'
                  }`}
                >
                  {method === 'razorpay' && (
                    <div className='w-2.5 h-2.5 bg-red-600 rounded-full' />
                  )}
                </div>
                <img
                  className='h-5 object-contain'
                  src={assets.razorpay_logo}
                  alt='Razorpay'
                />
              </div>

              {/* Cash on Delivery */}
              <div
                onClick={() => setMethod('cod')}
                className={`flex items-center gap-3.5 rounded-xl border p-3.5 px-4 cursor-pointer transition-all ${
                  method === 'cod'
                    ? 'border-red-600 bg-red-50/70 ring-2 ring-red-600/15'
                    : 'border-zinc-200 bg-white hover:border-zinc-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    method === 'cod' ? 'border-red-600' : 'border-zinc-400'
                  }`}
                >
                  {method === 'cod' && (
                    <div className='w-2.5 h-2.5 bg-red-600 rounded-full' />
                  )}
                </div>
                <span className='text-xs sm:text-sm font-bold text-zinc-800 uppercase tracking-wider whitespace-nowrap'>
                  Cash on Delivery (C.O.D)
                </span>
              </div>
            </div>

            <button
              type='submit'
              className='w-full mt-6 rounded-xl bg-[#0F1115] hover:bg-red-600 text-white px-8 py-4 text-sm font-bold uppercase tracking-wider shadow-lg shadow-zinc-900/15 hover:shadow-red-600/25 transition-all cursor-pointer'
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
