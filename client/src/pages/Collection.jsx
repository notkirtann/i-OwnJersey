import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from '../components/ProductItem'

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext)

  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value))
    } else {
      setCategory((prev) => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value))
    } else {
      setSubCategory((prev) => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice()

    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) => category.includes(item.category))
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) => subCategory.includes(item.subCategory))
    }

    switch (sortType) {
      case 'low-high':
        productsCopy.sort((a, b) => a.price - b.price)
        break
      case 'high-low':
        productsCopy.sort((a, b) => b.price - a.price)
        break
      default:
        break
    }

    setFilterProducts(productsCopy)
  }

  useEffect(() => {
    applyFilter()
  }, [category, subCategory, products, sortType, search, showSearch, products])

  return (
    <div className='max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10'>
      <div className='flex flex-col md:flex-row gap-8 lg:gap-10'>
        {/* Filter Sidebar */}
        <aside className='w-full md:w-64 shrink-0'>
          <button
            type='button'
            onClick={() => setShowFilter(!showFilter)}
            className='w-full md:w-auto flex items-center justify-between md:justify-start gap-2 rounded-xl border border-zinc-200 md:border-0 bg-white md:bg-transparent px-4 py-3 md:p-0 text-sm font-extrabold uppercase tracking-wider text-zinc-900 cursor-pointer'
          >
            <span className='inline-flex items-center gap-2'>
              <svg className='w-4 h-4 text-red-600' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                <path strokeLinecap='round' strokeLinejoin='round' d='M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75' />
              </svg>
              Filters
            </span>
            <svg
              className={`w-4 h-4 md:hidden transition-transform ${showFilter ? 'rotate-180' : ''}`}
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth={2}
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
            </svg>
          </button>

          {/* Category Filter */}
          <div
            className={`mt-4 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs ${
              showFilter ? 'block' : 'hidden'
            } md:block`}
          >
            <p className='mb-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-900'>
              Category
            </p>
            <div className='flex flex-col gap-2.5 text-sm font-medium text-zinc-700'>
              {['Men', 'Women', 'Kids'].map((cat) => (
                <label
                  key={cat}
                  className='flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-zinc-50 cursor-pointer transition-colors'
                >
                  <input
                    type='checkbox'
                    value={cat}
                    className='w-4 h-4 rounded accent-red-600 cursor-pointer'
                    onChange={toggleCategory}
                  />
                  <span className={category.includes(cat) ? 'font-bold text-red-600' : ''}>
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* SubCategory Filter */}
          <div
            className={`mt-4 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs ${
              showFilter ? 'block' : 'hidden'
            } md:block`}
          >
            <p className='mb-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-900'>
              Type
            </p>
            <div className='flex flex-col gap-2.5 text-sm font-medium text-zinc-700'>
              {['Jersey', 'Shorts', 'Studs'].map((sub) => (
                <label
                  key={sub}
                  className='flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-zinc-50 cursor-pointer transition-colors'
                >
                  <input
                    type='checkbox'
                    value={sub}
                    className='w-4 h-4 rounded accent-red-600 cursor-pointer'
                    onChange={toggleSubCategory}
                  />
                  <span className={subCategory.includes(sub) ? 'font-bold text-red-600' : ''}>
                    {sub}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Side Catalog */}
        <div className='flex-1'>
          <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-7 border-b border-zinc-200'>
            <div>
              <div className='flex items-center gap-3'>
                <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
                  All{' '}
                  <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
                    Collections
                  </span>
                </h1>
                <span className='rounded-full bg-zinc-200/80 px-3 py-0.5 text-xs font-bold text-zinc-700 tabular-nums'>
                  {filterProducts.length}
                </span>
              </div>
              <p className='text-xs sm:text-sm text-zinc-500 mt-1'>
                Explore authentic club jerseys, shorts, and matchday boots.
              </p>
            </div>

            {/* Product Sort */}
            <select
              onChange={(e) => setSortType(e.target.value)}
              className='self-start sm:self-auto rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-800 shadow-xs hover:border-zinc-400 focus:border-red-600 focus:outline-none cursor-pointer transition-colors'
            >
              <option value='relevant'>Sort by: Relevant</option>
              <option value='low-high'>Price: Low to High</option>
              <option value='high-low'>Price: High to Low</option>
            </select>
          </div>

          {/* Product Grid */}
          {filterProducts.length === 0 ? (
            <div className='rounded-2xl border border-dashed border-zinc-300 bg-white py-16 px-6 text-center'>
              <p className='font-display text-2xl font-bold uppercase text-zinc-800'>
                No matching kits found
              </p>
              <p className='mt-1.5 text-sm text-zinc-500'>
                Try adjusting your category, type, or search terms.
              </p>
            </div>
          ) : (
            <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 gap-y-7'>
              {filterProducts.map((item, index) => (
                <ProductItem
                  key={index}
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Collection
