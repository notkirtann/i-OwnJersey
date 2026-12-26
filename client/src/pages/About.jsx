import React from 'react'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  const pillars = [
    {
      num: '01',
      title: 'Quality Assurance',
      text: 'We meticulously select and vet each product to ensure it meets our championship quality standards. 100% authentic or your money back.',
    },
    {
      num: '02',
      title: 'Convenience',
      text: 'With our user-friendly interface and lightning-fast ordering process, getting your matchday gear has never been easier.',
    },
    {
      num: '03',
      title: 'Exceptional Service',
      text: 'Our team of dedicated professionals is here to assist you every step of the way, ensuring your satisfaction is our top priority.',
    },
  ]

  return (
    <div>
      <section className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8'>
        <div className='text-center mb-12'>
          <div className='inline-flex items-center gap-2.5 mb-2'>
            <span className='w-8 h-[2px] bg-red-600' />
            <span className='text-xs font-bold uppercase tracking-[0.2em] text-red-600'>
              Our Heritage
            </span>
            <span className='w-8 h-[2px] bg-red-600' />
          </div>
          <h1 className='font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-zinc-900'>
            About{' '}
            <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
              Us
            </span>
          </h1>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-20'>
          <div className='lg:col-span-5'>
            <div className='overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2 shadow-sm'>
              <img
                className='w-full h-[380px] sm:h-[460px] object-cover rounded-2xl'
                src={assets.about_img}
                alt='About iOwnJerseys'
              />
            </div>
          </div>

          <div className='lg:col-span-7 flex flex-col gap-5 text-sm sm:text-base text-zinc-600 leading-relaxed'>
            <p>
              iOwnJerseys was born out of a passion for sports and a desire to revolutionize the way fans connect with their favorite teams. Our journey began with a simple idea: to provide authentic, high-quality sports apparel that lets you wear your passion with pride.
            </p>
            <p>
              Since our inception, we&apos;ve worked tirelessly to curate a diverse selection of premium jerseys, shorts, and sports gear sourced directly from official manufacturers. From legendary clubs to rising stars, we offer an extensive collection for true champions.
            </p>

            <div className='mt-2 rounded-2xl border-l-4 border-red-600 bg-white p-6 border border-zinc-200 shadow-xs'>
              <h2 className='font-display text-2xl font-extrabold uppercase tracking-wide text-zinc-900 mb-2'>
                Our Mission
              </h2>
              <p className='text-zinc-600'>
                Our mission at iOwnJerseys is to empower fans with authentic gear, unbeatable quality, and championship service. We are dedicated to delivering a seamless experience that exceeds expectations, from browsing to delivery and beyond. Own your legacy.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className='mb-8'>
          <div className='inline-flex items-center gap-2.5 mb-2'>
            <span className='w-6 h-[2px] bg-red-600' />
            <span className='text-xs font-bold uppercase tracking-[0.2em] text-red-600'>
              The Standard
            </span>
          </div>
          <h2 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
            Why{' '}
            <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
              Choose Us
            </span>
          </h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mb-12'>
          {pillars.map((pillar) => (
            <div
              key={pillar.num}
              className='rounded-2xl border border-zinc-200 bg-white p-8 flex flex-col gap-4 hover:border-red-500/40 hover:shadow-lg hover:shadow-zinc-900/5 transition-all'
            >
              <span className='font-display text-3xl font-extrabold text-red-600'>
                {pillar.num}
              </span>
              <h3 className='font-display text-2xl font-extrabold uppercase tracking-wide text-zinc-900'>
                {pillar.title}
              </h3>
              <p className='text-sm text-zinc-600 leading-relaxed'>{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

      <NewsletterBox />
    </div>
  )
}

export default About
