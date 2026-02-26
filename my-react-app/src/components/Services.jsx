import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServicesCard from './ServicesCard'

const Services = () => {
  const servicesData = [
    { title: 'Advertising', description: 'We turn bold ideas into powerful digital solutions that connect, engage...', icon: assets.ads_icon },
    { title: 'Content Marketing', description: 'We help you execute your plan and deliver results.', icon: assets.marketing_icon },
    { title: 'Content Writing', description: 'We help you create content that converts.', icon: assets.marketing_icon },
    { title: 'Social Media', description: 'We help you build a strong social presence.', icon: assets.social_icon },
  ]

  return (
    <div
      id='services'
      className='relative flex flex-col items-center gap-12 px-4 sm:px-12 lg:px-24 xl:px-40 pt-32 text-gray-700 dark:text-white'
    >
      {/* Decorative Background Image */}
      <img
        src={assets.bgImage2}
        alt=""
        className='absolute -top-[110px] -left-[70px] -z-10 pointer-events-none dark:hidden'
      />

      {/* Title */}
      <Title
        title='How Can We Help?'
        desc='From strategy to execution, we craft digital solutions that move your business forward.'
      />

      {/* Services Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 w-full">
        {servicesData.map((service, index) => (
          <ServicesCard key={index} service={service} />
        ))}
      </div>
    </div>
  )
}

export default Services
