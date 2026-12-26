import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../App'

const Add = ({ token }) => {
  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Men')
  const [subCategory, setSubCategory] = useState('Jersey')
  const [bestseller, setBestseller] = useState(false)
  const [sizes, setSizes] = useState([])

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('name', name)
      formData.append('description', description)
      formData.append('price', price)
      formData.append('category', category)
      formData.append('subCategory', subCategory)
      formData.append('bestseller', bestseller)
      formData.append('sizes', JSON.stringify(sizes))

      image1 && formData.append('image1', image1)
      image2 && formData.append('image2', image2)
      image3 && formData.append('image3', image3)
      image4 && formData.append('image4', image4)

      const response = await axios.post(
        backendUrl + '/api/product/add',
        formData,
        { headers: { token } }
      )

      if (response.data.success) {
        toast.success(response.data.message)
        setName('')
        setDescription('')
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setPrice('')
        setSizes([])
        setBestseller(false)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const inputStyle =
    'w-full px-4 py-3 rounded-xl border border-zinc-300 bg-[#F8F8F7] text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red-600/10 focus:border-red-600 transition-all'

  return (
    <div className='w-full max-w-4xl'>
      <div className='mb-6'>
        <h1 className='font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-900'>
          Add New{' '}
          <span className='bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent'>
            Product
          </span>
        </h1>
        <p className='text-sm text-zinc-500 mt-1'>
          Upload kit photos, set sizing, and publish directly to the storefront.
        </p>
      </div>

      <form
        onSubmit={onSubmitHandler}
        className='rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col gap-6'
      >
        {/* Image Upload Section */}
        <div>
          <p className='mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700'>
            Upload Images
          </p>
          <div className='grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-lg'>
            {[image1, image2, image3, image4].map((img, index) => {
              const setImg = [setImage1, setImage2, setImage3, setImage4][index]
              return (
                <label
                  key={index}
                  htmlFor={`image${index + 1}`}
                  className='group cursor-pointer'
                >
                  <div
                    className={`aspect-square w-full flex flex-col items-center justify-center rounded-2xl border-2 overflow-hidden transition-all ${
                      !img
                        ? 'border-dashed border-zinc-300 bg-[#F8F8F7] hover:border-red-500 hover:bg-red-50/30'
                        : 'border-solid border-red-600 bg-white ring-2 ring-red-600/15'
                    }`}
                  >
                    <img
                      className={`object-cover ${
                        !img ? 'w-9 opacity-50 group-hover:opacity-80 transition-opacity' : 'w-full h-full'
                      }`}
                      src={!img ? assets.upload_area : URL.createObjectURL(img)}
                      alt=''
                    />
                  </div>
                  <input
                    onChange={(e) => setImg(e.target.files[0])}
                    type='file'
                    id={`image${index + 1}`}
                    hidden
                  />
                </label>
              )
            })}
          </div>
        </div>

        {/* Product Name */}
        <div className='w-full max-w-xl'>
          <p className='mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700'>
            Product Name
          </p>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            className={inputStyle}
            type='text'
            placeholder='e.g. Manchester United Home Kit'
            required
          />
        </div>

        {/* Product Description */}
        <div className='w-full max-w-xl'>
          <p className='mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700'>
            Description
          </p>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className={`${inputStyle} min-h-[120px] resize-none`}
            placeholder='Describe the fabric, fit, and features...'
            required
          />
        </div>

        {/* Category, SubCategory, Price Row */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl'>
          <div>
            <p className='mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700'>
              Category
            </p>
            <select
              onChange={(e) => setCategory(e.target.value)}
              className={`${inputStyle} cursor-pointer`}
            >
              <option value='Men'>Men</option>
              <option value='Women'>Women</option>
              <option value='Kids'>Kids</option>
            </select>
          </div>

          <div>
            <p className='mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700'>
              Sub Category
            </p>
            <select
              onChange={(e) => setSubCategory(e.target.value)}
              className={`${inputStyle} cursor-pointer`}
            >
              <option value='Jersey'>Jersey</option>
              <option value='Shorts'>Shorts</option>
              <option value='Studs'>Studs</option>
            </select>
          </div>

          <div>
            <p className='mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700'>
              Price (₹)
            </p>
            <input
              onChange={(e) => setPrice(e.target.value)}
              value={price}
              className={`${inputStyle} tabular-nums`}
              type='number'
              placeholder='2500'
            />
          </div>
        </div>

        {/* Product Sizes */}
        <div>
          <p className='mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700'>
            Available Sizes
          </p>
          <div className='flex flex-wrap gap-2.5'>
            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <button
                type='button'
                key={size}
                onClick={() =>
                  setSizes((prev) =>
                    prev.includes(size)
                      ? prev.filter((item) => item !== size)
                      : [...prev, size]
                  )
                }
                className={`min-w-[48px] h-11 px-4 flex items-center justify-center rounded-xl cursor-pointer font-bold text-sm transition-all border ${
                  sizes.includes(size)
                    ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20'
                    : 'bg-[#F8F8F7] text-zinc-700 border-zinc-300 hover:border-zinc-900'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Bestseller Checkbox */}
        <label
          htmlFor='bestseller'
          className='flex items-center gap-3 px-4 py-3 bg-[#F8F8F7] rounded-xl w-max border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors'
        >
          <input
            onChange={() => setBestseller((prev) => !prev)}
            checked={bestseller}
            type='checkbox'
            id='bestseller'
            className='w-4 h-4 accent-red-600 cursor-pointer rounded'
          />
          <span className='text-sm font-semibold text-zinc-800'>
            Mark as Bestseller
          </span>
        </label>

        {/* Submit Button */}
        <div className='pt-2'>
          <button
            type='submit'
            className='w-full sm:w-52 py-3.5 px-8 bg-[#0F1115] hover:bg-red-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-zinc-900/15 hover:shadow-red-600/25 transition-all duration-200 cursor-pointer'
          >
            Add Product
          </button>
        </div>
      </form>
    </div>
  )
}

export default Add
