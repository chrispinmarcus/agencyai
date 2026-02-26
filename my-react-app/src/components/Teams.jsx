import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'

const Teams = () => {
  return (
    <div className='relative flex flex-col items-center gap-10 
      px-6 sm:px-12 lg:px-24 xl:px-40 
      pt-24 pb-16 text-gray-800 dark:text-white'>

        {/* Section Header */}
        <div className='text-center max-w-2xl'>
          <span className='inline-block px-4 py-1 mb-4 text-xs font-semibold tracking-widest uppercase 
            bg-gray-100 dark:bg-gray-800 
            text-gray-600 dark:text-gray-300 
            rounded-full'>
            Our Experts
          </span>

          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold 
            bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 
            dark:from-white dark:via-gray-300 dark:to-white 
            bg-clip-text text-transparent'>
            Meet the Team
          </h2>

          <p className='mt-4 text-base sm:text-lg 
            text-gray-600 dark:text-gray-400 
            leading-relaxed'>
            A passionate team of digital experts dedicated to your brand’s success.
          </p>
        </div>

        {/* Team Grid */}
        <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6'>
          {teamData.map((team,index)=>(
            <div 
              key={index} 
              className='flex max-sm:flex-col items-center gap-5 p-5 
              rounded-xl border border-gray-100 dark:border-gray-700 
              bg-white dark:bg-gray-900 
              shadow-xl shadow-gray-100 dark:shadow-white/5 
              hover:-translate-y-1 hover:shadow-2xl 
              transition-all duration-300'>

              <img 
                src={team.image} 
                className='w-14 h-14 rounded-full object-cover' 
                alt={team.name} 
              />

              <div className='flex-1'>
                <h3 className='font-semibold text-sm sm:text-base'>
                  {team.name}
                </h3>
                <p className='text-xs sm:text-sm text-gray-500 dark:text-gray-400'>
                  {team.title}
                </p>
              </div>

            </div>
          ))}
        </div>

    </div>
  )
}

export default Teams
