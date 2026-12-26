import React from 'react'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>
      <section className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12'>
        <div className='text-center mb-12'>
          <div className='inline-flex items-center gap-2.5 mb-2'>
            <span className='w-8 h-[2px] bg-red-600' />
            <span className='text-xs font-bold uppercase tracking-[0.2em] text-red-600'>
              Get In Touch
            </span>
            <span className='w-8 h-[2px] bg-red-600' />
          </div>
          <h1 className='font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-zinc-900'>
            Contact{' '}
            <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
              Us
            </span>
          </h1>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-16 max-w-5xl mx-auto'>
          <div className='lg:col-span-6'>
            <div className='overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2 shadow-sm'>
              <img
                className='w-full h-[360px] sm:h-[440px] object-cover rounded-2xl'
                src={assets.contact_img}
                alt='iOwnJerseys Store'
              />
            </div>
          </div>

          <div className='lg:col-span-6 flex flex-col gap-6'>
            <div className='rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs'>
              <h2 className='font-display text-2xl font-extrabold uppercase tracking-wide text-zinc-900 mb-3 flex items-center gap-2.5'>
                <span className='w-1.5 h-6 rounded-full bg-red-600' />
                Our Store
              </h2>
              <p className='text-sm text-zinc-600 leading-relaxed'>
                2 Floor, MFAR SilverLine Tech Park,
                <br />
                WhiteField, Bangalore, KA
              </p>
              <div className='mt-4 pt-4 border-t border-zinc-100 flex flex-col gap-1.5 text-sm text-zinc-600'>
                <p>
                  <span className='font-semibold text-zinc-900'>Tel:</span> +91 92-6262-1762
                </p>
                <p>
                  <span className='font-semibold text-zinc-900'>Email:</span> admin@iojersey.com
                </p>
              </div>
            </div>

            <div className='rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs'>
              <h2 className='font-display text-2xl font-extrabold uppercase tracking-wide text-zinc-900 mb-2 flex items-center gap-2.5'>
                <span className='w-1.5 h-6 rounded-full bg-red-600' />
                Careers at iOwnJerseys
              </h2>
              <p className='text-sm text-zinc-600 leading-relaxed mb-5'>
                Learn more about our teams and job openings. Join the championship squad.
              </p>
              <button
                type='button'
                className='rounded-xl bg-[#0F1115] hover:bg-red-600 text-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider shadow-sm transition-colors cursor-pointer'
              >
                Explore Jobs
              </button>
            </div>
          </div>
        </div>
      </section>

      <NewsletterBox />
    </div>
  )
}

export default Contact
