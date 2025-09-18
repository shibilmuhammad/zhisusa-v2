import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const ActivitesHomePage = () => {
    const lineCount = 30 
  return (
    <div className=' w-full bg-gradient-to-b relative from-[#BDE9FF] to-[#E1F5FF] border-t-[.2px] border-t-gray-400'>
            <h1 className='text-6xl flex justify-center mt-3 font-bold text-[#233F6D]'>ARCHERY</h1>
            <div className=''>
                <div className='border-2 border-white mx-10 relative'>
                <Image
                        src="https://images.pexels.com/photos/6540720/pexels-photo-6540720.jpeg?_gl=1*1noz9mn*_ga*MTAzNzkxNjgwMi4xNzUyNzQ5ODM5*_ga_8JE65Q40S6*czE3NTI3NDk4MzkkbzEkZzEkdDE3NTI3NDk4NDYkajUzJGwwJGgw"
                        alt="Description of your image"
                        width={800} // Required for local images
                        height={900} // Required for local images
                        className=''
                />
                <ChevronLeft className='absolute top-[40%] -left-2 size-12 text-white' />
                <ChevronRight className='absolute top-[40%] -right-2 size-12 text-white' />
                </div>
            </div>
            {/* Reflection */}
            <div className='relative w-full h-12 overflow-hidden bg-[#69A4C7] px-10'>
                <Image
                    src="https://images.pexels.com/photos/6540720/pexels-photo-6540720.jpeg"
                    alt="Reflection"
                    width={800}
                    height={900}
                    className='scale-y-[-1] blur-sm'
                />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#69A4C7]/20 to-[#69A4C7]"></div>
            </div>
              {/* Discover Amenities */}    
            <div className="relative w-full h-14  bg-gradient-to-b from-white to-[#93BAD2] border-b-2">
                {/* Vertical Lines */}
                <div className="absolute inset-0 flex justify-between pointer-events-none">
                    {Array.from({ length: lineCount }).map((_, i) => (
                    <div key={i} className="w-[1px] bg-gray-300 h-full opacity-30" />
                    ))}
                </div>

                {/* Floating Images */}
                <Image
                     src="/images/Dev/leaf.png"
                    alt="Left 1"
                    width={40}
                    height={40}
                    className="absolute left-4 top-2 animate-float"
                />
                <Image
                    src="/images/Dev/Quiver_Archery.png"
                    alt="Left 2"
                    width={40}
                    height={40}
                    className="absolute left-16 top-0 animate-float size-12 object-contain delay-200"
                />
                <Image
                    src="/images/Dev/Target_Archery.png"
                    alt="Right"
                    width={40}
                    height={40}
                    className="absolute right-4 bottom-2   size-20 object-contain animate-float delay-100"
                />

                {/* Button in Center */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                    <button className="px-4 py-1 bg-gradient-to-l from-[#70797F] to-[#90B4CC] text-white text-sm rounded-lg hover:bg-[#3a5487] transition">
                    Discover Amenities
                    </button>
                </div>
            </div>

            <div className='w-full h-16 bg-gradient-to-b from-[#BBE6FB] to-[#435B7D] text-white flex justify-center items-center text-center font-thin'>
                    <p>Try your hand at archery with the ocean as your backdrop - fun , safe and perfect for all skill levels </p>
            </div>

    </div>
  )
}

export default ActivitesHomePage
