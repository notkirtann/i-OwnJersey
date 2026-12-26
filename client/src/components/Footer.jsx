import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='bg-[#0B0D11] text-zinc-300 mt-20 border-t border-zinc-800'>
      <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16'>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14'>
          {/* Brand Column */}
          <div className='md:col-span-6'>
            <Link to='/' className='inline-block rounded-xl bg-white px-3.5 py-2 mb-5 shadow-xs'>
              <img src={assets.logo} alt='i-OwnJersey' className='h-8 w-auto object-contain' />
            </Link>
            <p className='max-w-md text-sm text-zinc-400 leading-relaxed'>
              i-OwnJersey is your ultimate destination for authentic sports apparel. We bring you premium jerseys, shorts, and gear from the world&apos;s top teams. Own your passion. Wear your legacy.
            </p>
          </div>

          {/* Company Links */}
          <div className='md:col-span-3'>
            <p className='font-display text-lg font-extrabold uppercase tracking-wider text-white mb-4'>
              Company
            </p>
            <ul className='flex flex-col gap-2.5 text-sm text-zinc-400'>
              <li>
                <Link to='/' className='hover:text-red-400 transition-colors'>
                  Home
                </Link>
              </li>
              <li>
                <Link to='/collection' className='hover:text-red-400 transition-colors'>
                  Collection
                </Link>
              </li>
              <li>
                <Link to='/about' className='hover:text-red-400 transition-colors'>
                  About Us
                </Link>
              </li>
              <li>
                <Link to='/contact' className='hover:text-red-400 transition-colors'>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className='md:col-span-3'>
            <p className='font-display text-lg font-extrabold uppercase tracking-wider text-white mb-4'>
              Get In Touch
            </p>
            <ul className='flex flex-col gap-2.5 text-sm text-zinc-400'>
              <li className='hover:text-white transition-colors'>+91-00-0000-0000</li>
              <li className='hover:text-white transition-colors break-all'>
                contact-support@iojersey.com
              </li>
              <li className='text-xs text-zinc-500 pt-1'>
                Whitefield, Bangalore, KA
              </li>
            </ul>
          </div>
        </div>

        <div className='mt-12 pt-6 border-t border-zinc-800/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500'>
          <p>Copyright 2025 @ iojersey.com — All Rights Reserved</p>
          <p className='uppercase tracking-[0.18em] font-semibold text-zinc-600'>
            Own The Original
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
