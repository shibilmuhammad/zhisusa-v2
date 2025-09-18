import React from 'react'

const BookingCardReflection = () => {
  return (
    <div className='px-4 lg:flex justify-center '>
      <div className='w-full lg:w-1/2 bg-gradient-to-b from-[#E1EAF0] to-white  py-5 rounded-2xl flex justify-center items-center'>
        <div className='flex flex-col items-center'>
            <div className='flex uppercase font-semibold text-[#666666] text-sm lg:text-lg '>
                    <p className='border-r-[#666666] border-r-[.6px] px-5'>Live</p>
                    <p className='border-r-[#666666] border-r-[.6px] px-5'>leisure</p>
                    <p className=' px-5'>work</p>
            </div>
            <p className='capitalize text-[#666666] mt-2 text-sm lg:text-lg'>Tailored Experince for Every lifestyle</p>
        </div>
        
      </div>
    </div>
  )
}

export default BookingCardReflection
