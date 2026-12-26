import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'

const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext)

  const subtotal = getCartAmount()
  const total = subtotal === 0 ? 0 : subtotal + delivery_fee

  return (
    <div className='w-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs'>
      <h2 className='font-display text-2xl font-extrabold uppercase tracking-tight text-zinc-900 mb-5'>
        Cart{' '}
        <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
          Totals
        </span>
      </h2>

      <div className='flex flex-col gap-3 text-sm'>
        <div className='flex items-center justify-between py-2.5 border-b border-zinc-100'>
          <span className='text-zinc-500 font-medium'>Subtotal</span>
          <span className='font-bold text-zinc-900 tabular-nums'>
            {currency} {subtotal}.00
          </span>
        </div>
        <div className='flex items-center justify-between py-2.5 border-b border-zinc-100'>
          <span className='text-zinc-500 font-medium'>Shipping Fee</span>
          <span className='font-bold text-zinc-900 tabular-nums'>
            {currency} {delivery_fee}.00
          </span>
        </div>
        <div className='flex items-center justify-between pt-3'>
          <span className='text-base font-extrabold uppercase tracking-wide text-zinc-900'>
            Total
          </span>
          <span className='text-xl font-extrabold text-red-600 tabular-nums'>
            {currency} {total}.00
          </span>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
