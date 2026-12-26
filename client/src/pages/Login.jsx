import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
  const [currentState, setCurrentState] = useState('Login')
  const { navigate, token, setToken, backendUrl } = useContext(ShopContext)

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/api/user/register', {
          name,
          email,
          password,
        })
        if (response.data.success) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
        } else {
          toast.error(response.data.message)
        }
      } else {
        const response = await axios.post(backendUrl + '/api/user/login', {
          email,
          password,
        })
        if (response.data.token) {
          setToken(response.data.token)
          localStorage.setItem('token', response.data.token)
          navigate('/')
        } else {
          toast.error(response.data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (token) navigate('/')
  }, [token])

  const inputStyle =
    'w-full px-4 py-3 rounded-xl border border-zinc-300 bg-[#F8F8F7] text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all'

  return (
    <div className='min-h-[72vh] flex items-center justify-center px-4 py-12'>
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-7 sm:p-10 shadow-xl shadow-zinc-900/5 flex flex-col gap-4'
      >
        <div className='text-center mb-3'>
          <span className='inline-block rounded-full bg-red-50 border border-red-100 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-red-600 mb-3'>
            Own The Original
          </span>
          <h1 className='font-display text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
            {currentState}
          </h1>
          <p className='mt-1.5 text-xs sm:text-sm text-zinc-500'>
            {currentState === 'Login'
              ? 'Sign in to manage your orders and kit bag.'
              : 'Create your account for faster checkout and order tracking.'}
          </p>
        </div>

        {/* Render Name input only if Sign Up */}
        {currentState !== 'Login' && (
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type='text'
            className={inputStyle}
            placeholder='Full Name'
            required
          />
        )}

        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type='email'
          className={inputStyle}
          placeholder='Email address'
          required
        />

        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type='password'
          className={inputStyle}
          placeholder='Password'
          required
        />

        <div className='flex items-center justify-between text-xs sm:text-sm pt-1'>
          <p className='cursor-pointer font-medium text-zinc-500 hover:text-red-600 transition-colors'>
            Forgot your password?
          </p>
          {currentState === 'Login' ? (
            <p
              onClick={() => setCurrentState('Sign Up')}
              className='cursor-pointer font-bold text-red-600 hover:text-red-700 transition-colors'
            >
              Create account
            </p>
          ) : (
            <p
              onClick={() => setCurrentState('Login')}
              className='cursor-pointer font-bold text-red-600 hover:text-red-700 transition-colors'
            >
              Login Here
            </p>
          )}
        </div>

        <button
          type='submit'
          className='w-full mt-3 rounded-xl bg-[#0F1115] hover:bg-red-600 text-white font-bold text-sm uppercase tracking-wider px-8 py-3.5 shadow-lg shadow-zinc-900/15 hover:shadow-red-600/25 transition-all cursor-pointer'
        >
          {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
    </div>
  )
}

export default Login
