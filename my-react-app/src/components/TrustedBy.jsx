import React from 'react'
import { company_logos } from '../assets/assets'

const TrustedBy = () => {
  return (
    <div 
    className='flex flex-col items-center px-4 sm:px-12 xl:px-40 gap-10 text-gray-700 dark:text-white/80'>
      <h3 className='font-semibold text-lg sm:text-xl'>
        Trusted by Leading Companies
      </h3>

      <div className='flex flex-wrap items-center justify-center gap-8 sm:gap-12 m-4'>
        {company_logos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`Company logo ${index + 1}`}
            className='max-h-6 sm:max-h-10 transition-transform duration-300 hover:scale-110 dark:drop-shadow-xl'
          />
        ))}
      </div>
    </div>
  )
}

export default TrustedBy
