import React from 'react'

const OurPolicy = () => {
  const policies = [
    {
      title: 'Easy Exchange',
      description: 'Hassle-free size and kit exchange policy within days. No complicated hoops.',
      icon: (
        <svg className='w-6 h-6 text-red-600' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.9}>
          <path strokeLinecap='round' strokeLinejoin='round' d='M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5' />
        </svg>
      ),
    },
    {
      title: '7 Days Return',
      description: 'Free 7-day return policy on unworn items with tags. Your satisfaction guaranteed.',
      icon: (
        <svg className='w-6 h-6 text-red-600' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.9}>
          <path strokeLinecap='round' strokeLinejoin='round' d='M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z' />
        </svg>
      ),
    },
    {
      title: 'Best Support',
      description: '24/7 championship customer support ready to help with sizing, orders, and tracking.',
      icon: (
        <svg className='w-6 h-6 text-red-600' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.9}>
          <path strokeLinecap='round' strokeLinejoin='round' d='M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z' />
        </svg>
      ),
    },
  ]

  return (
    <section className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
        {policies.map((item) => (
          <div
            key={item.title}
            className='group rounded-2xl border border-zinc-200/90 bg-white p-7 text-center hover:border-red-500/40 hover:shadow-lg hover:shadow-zinc-900/5 transition-all duration-300'
          >
            <div className='w-13 h-13 mx-auto mb-5 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-red-100/70 transition-all'>
              {item.icon}
            </div>
            <p className='font-display text-2xl font-extrabold uppercase tracking-wide text-zinc-900 mb-2'>
              {item.title}
            </p>
            <p className='text-sm text-zinc-500 leading-relaxed max-w-xs mx-auto'>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OurPolicy
