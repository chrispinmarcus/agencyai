import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'


const ContactUs = () => {

  const onSubmit = async (event) => {
    event.preventDefault();
    
    const formData = new FormData(event.target);

    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
    try{
      const data = await response.json();

    if (data.success) {
      toast.success('Thank you for your submission')
      event.target.reset();
    } else {
      toast.error(data.message)
    }

    } catch(error){
      toast.error(error.message)

    }

    
    
  }
  return (
    <div 
      id='contact-us' 
      className='relative flex flex-col items-center gap-10 
      px-6 sm:px-12 lg:px-24 xl:px-40 
      pt-24 pb-20 
      bg-gradient-to-b from-white to-gray-50 
      dark:from-gray-950 dark:to-gray-900 
      text-gray-700 dark:text-white'
    >

        {/* Section Title */}
        <div className='text-center max-w-2xl'>
          <Title 
            title='Reach Out To Us' 
            desc='From strategy to execution, we craft digital solutions that move your business forward.'
          />
        </div>

        {/* Contact Form Card */}
        <form onSubmit={onSubmit} className='w-full max-w-3xl 
          bg-white/80 dark:bg-gray-900/80 
          backdrop-blur-xl 
          border border-gray-200 dark:border-gray-700 
          rounded-2xl p-6 sm:p-10 
          shadow-2xl shadow-gray-200/50 dark:shadow-black/40 
          grid sm:grid-cols-2 gap-6'>

            {/* Name */}
            <div>
                <label className='mb-2 block text-sm font-semibold'>
                  Your Name
                </label>
                <div className='flex items-center gap-3 px-4 rounded-xl 
                  border border-gray-300 dark:border-gray-600 
                  focus-within:border-primary 
                  focus-within:ring-2 focus-within:ring-primary/20 
                  transition-all'>
                    <img src={assets.person_icon} alt="" className='w-4 opacity-70'/>
                    <input name="name"
                      type="text" 
                      placeholder='Enter your name' 
                      className='w-full py-3 text-sm bg-transparent outline-none' 
                      required
                    />
                </div>
            </div>

            {/* Email */}
            <div>
                <label className='mb-2 block text-sm font-semibold'>
                  Email Address
                </label>
                <div className='flex items-center gap-3 px-4 rounded-xl 
                  border border-gray-300 dark:border-gray-600 
                  focus-within:border-primary 
                  focus-within:ring-2 focus-within:ring-primary/20 
                  transition-all'>
                    <img src={assets.email_icon} alt="" className='w-4 opacity-70'/>
                    <input name="email"
                      type="email" 
                      placeholder='Enter your email' 
                      className='w-full py-3 text-sm bg-transparent outline-none' 
                      required 
                    />
                </div>
            </div>

            {/* Message */}
            <div className='sm:col-span-2'>
                <label className='mb-2 block text-sm font-semibold'>
                  Message
                </label>
                <textarea name="message"
                  rows={6} 
                  placeholder='Enter your message' 
                  className="w-full p-4 text-sm bg-transparent 
                  rounded-xl border border-gray-300 dark:border-gray-600 
                  focus:border-primary focus:ring-2 focus:ring-primary/20 
                  outline-none transition-all"
                  required 
                />
            </div>

            {/* Button */}
            <div className='sm:col-span-2 flex justify-center mt-4'>
            <button 
                type='submit' 
                className='flex items-center gap-2 
                bg-primary text-white text-sm font-semibold 
                px-10 py-3 rounded-full 
                shadow-lg shadow-primary/30 
                hover:scale-105 hover:shadow-xl 
                active:scale-95 
                transition-all duration-300'>
            Submit 
            <img src={assets.arrow_icon} alt="" className='w-4'/>
            </button>
            </div>

        </form>
    </div>
  )
}

export default ContactUs
