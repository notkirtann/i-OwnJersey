import React from 'react'

const NewsletterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault()
  }

  return (
    <section className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8'>
      <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B0D11] via-[#131720] to-[#1D0F13] border border-zinc-800 px-6 py-14 sm:px-12 sm:py-16 text-center shadow-xl shadow-zinc-900/10'>
        <div
          className='pointer-events-none absolute -bottom-28 -left-24 w-72 h-72 rounded-full opacity-25 blur-3xl'
          style={{ background: 'radial-gradient(circle, #ea580c 0%, transparent 70%)' }}
        />

        <div className='relative z-10 max-w-2xl mx-auto'>
          <span className='inline-block rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-red-400 mb-4'>
            VIP Club Access
          </span>

          <h3 className='font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white'>
            Become A Premium Member
          </h3>

          <p className='mt-2 text-base sm:text-lg font-extrabold uppercase tracking-wider bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent'>
            Get 10-15% Off Every Purchase
          </p>

          <p className='mt-3 text-sm sm:text-base text-zinc-400 max-w-md mx-auto leading-relaxed'>
            Join the championship club for exclusive deals, early access to limited kit drops, and member-only perks.
          </p>

          <form
            onSubmit={onSubmitHandler}
            className='mt-8 max-w-lg mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 rounded-2xl bg-white/95 p-2 shadow-lg'
          >
            <input
              className='flex-1 px-4 py-3 text-sm font-medium text-zinc-900 bg-transparent outline-none placeholder:text-zinc-400'
              type='email'
              placeholder='Enter your email address'
              required
            />
            <button
              type='submit'
              className='rounded-xl bg-red-600 hover:bg-zinc-950 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-7 py-3.5 transition-colors cursor-pointer shrink-0'
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default NewsletterBox
