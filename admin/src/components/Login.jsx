import React, { useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault()
      const response = await axios.post(backendUrl + '/api/user/admin', {
        email,
        password,
      })

      if (response.data.success) {
        setToken(response.data.token)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center w-full px-4 py-12 bg-[#0B0D11] relative overflow-hidden'>
      {/* Subtle ambient glow */}
      <div
        className='pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full opacity-25 blur-3xl'
        style={{ background: 'radial-gradient(circle, #dc2626 0%, transparent 70%)' }}
      />

      <div className='relative z-10 bg-white rounded-3xl px-7 py-10 sm:px-10 sm:py-11 max-w-md w-full border border-zinc-200 shadow-2xl shadow-black/40'>
        {/* Header */}
        <div className='mb-8 text-center'>
          <div className='inline-flex items-center justify-center mb-4'>
            <img
              src={assets.logo}
              alt='i-OwnJersey Admin'
              className='h-10 w-auto object-contain'
            />
          </div>
          <div className='mb-2'>
            <span className='inline-block rounded-full bg-red-50 border border-red-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-red-600'>
              Control Center
            </span>
          </div>
          <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
            Admin Panel
          </h1>
          <p className='text-zinc-500 text-xs sm:text-sm mt-1'>
            Sign in to manage products, inventory, and orders.
          </p>
        </div>

        <form onSubmit={onSubmitHandler} className='flex flex-col gap-4'>
          {/* Email Input */}
          <div>
            <label className='block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2'>
              Email Address
            </label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className='w-full px-4 py-3 rounded-xl border border-zinc-300 bg-[#F8F8F7] text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all'
              type='email'
              placeholder='your@email.com'
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className='block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2'>
              Password
            </label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className='w-full px-4 py-3 rounded-xl border border-zinc-300 bg-[#F8F8F7] text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all'
              type='password'
              placeholder='Enter your password'
              required
            />
          </div>

          {/* Submit Button */}
          <button
            className='mt-3 w-full py-3.5 px-6 bg-[#0F1115] hover:bg-red-600 text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-zinc-900/15 hover:shadow-red-600/25 transition-all duration-200 cursor-pointer'
            type='submit'
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
