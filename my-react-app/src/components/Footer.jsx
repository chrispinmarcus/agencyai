import React from 'react'
import assets from '../assets/assets'

const Footer = ({theme}) => {
  return (
    <div className='bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 
  mt-20 sm:mt-40 px-4 sm:p-10 lg:px-24 xl:px-40'>

  {/* footer top */}
  <div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
    
    {/* Left Section */}
    <div className='space-y-6'>
      <img 
        src={theme === 'dark' ? assets.logo_dark : assets.logo} 
        className='w-32 sm:w-44' 
        alt="Company logo" 
      />

      <p className='max-w-md text-gray-600 dark:text-gray-400'>
        From strategy to execution, we craft digital solutions that move your business forward.
      </p>

      <ul className='flex gap-8'>
        <li><a className='hover:text-primary transition dark:text-white' href='#hero'>Home</a></li>
        <li><a className='hover:text-primary transition dark:text-white' href='#services'>Services</a></li>
        <li><a className='hover:text-primary transition dark:text-white' href='#our-work'>Our Work</a></li>
        <li><a className='hover:text-primary transition dark:text-white' href='#contact-us'>Contact Us</a></li>
      </ul>
    </div>

    {/* Right Section */}
    <div className='text-gray-600 dark:text-gray-400 max-w-md'>
      <h3 className='font-semibold text-lg'>Subscribe to our newsletter</h3>

      <p className='text-sm mt-2 mb-6'>
        The latest news, articles, and resources, sent to your inbox weekly.
      </p>

      <div className='flex flex-col sm:flex-row gap-0.5'>
        <input
          type="email"
          placeholder='Enter your email...'
          className='flex-1 p-3 text-sm outline-none rounded 
          dark:text-gray-200 bg-transparent border
          border-gray-300 dark:border-gray-500'
        />
        <button className='bg-primary text-white rounded px-6 py-3 text-sm hover:opacity-90 transition'>
          Subscribe
        </button>
      </div>
    </div>

  </div>
  <hr className='border-gray-300 dark:border-gray-600 my-6'/>
  {/*footer bottom */}
  
  <div className='flex flex-col sm:flex-row 
    items-center justify-between gap-4 
    text-gray-500 text-sm pb-6'>

    <p className='text-center sm:text-left'>
      © 2026 agency.io – Chrispin. All Rights Reserved.
    </p>

    <div className='flex gap-4'>
      <img src={assets.facebook_icon} alt="Facebook" className='w-5 cursor-pointer hover:opacity-80 transition' />
      <img src={assets.twitter_icon} alt="Twitter" className='w-5 cursor-pointer hover:opacity-80 transition' />
      <img src={assets.instagram_icon} alt="Instagram" className='w-5 cursor-pointer hover:opacity-80 transition' />
      <img src={assets.linkedin_icon} alt="LinkedIn" className='w-5 cursor-pointer hover:opacity-80 transition' />
    </div>

  </div>

</div>

  )
}

export default Footer
