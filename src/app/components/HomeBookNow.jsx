import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const HomeBookNow = () => {
  return (
    <div>
      <div className='flex px-4 lg:px-32 items-center mt-4 w-full bg-gradient-to-b  from-[#BCE5FA] to-[#526888] py-2 justify-between'>
          <div className=''>
              <p className='text-lg font-bold text-white  '>COTTAGES</p>
          </div>
          <button className='bg-gradient-to-tl  from-[#324F79] uppercase  px-6 py-2 rounded-lg text-white to-[#A8D1E9]'>
              Book <br /> Now
          </button>
          <div className='text-[10px] lg:text-lg w-1/3 lg:w-fit font-light text-[#F0F9FF] '>
                  <p>Charming beachside cottage with amazing <br />  views-your perfect coastal escape </p>
          </div>
      </div>

      <div className='w-full h-72   bg-gradient-to-b   from-white to-[#C6ECFF]'>
        <div className='mt-8 mx-10 lg:mx-0 relative lg:px-2   '>
          <Image
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Description of your image"
                width={800} // Required for local images
                height={900} // Required for local images
                className='rounded-md lg:w-full lg:h-[44rem] object-cover'
          />
          <ChevronLeft className='absolute top-[40%] -left-2 size-12 text-white' />
          <ChevronRight className='absolute top-[40%] -right-2 size-12 text-white' />
        </div>
        <div className='flex justify-center -mt-16'>
          <Image
                  src="/images/Dev/Cottage Triangle.png"
                  width={400}
                  height={300}
                  alt="Triangle"
                  className="object-contain rotate-[119.94deg transition-transform duration-500 w-fit  z-[80] h-26"
            />
        </div>
      </div>

      <div className='relative lg:mt-[30rem] flex justify-center items-center lg:px-32'>
        <Image
                        src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Description of your image"
                        width={800} // Required for local images
                        height={900} // Required for local images
                        className='rounded-md z-50 absolute w-1/2 lg:w-1/3 lg:h-96 lg:object-cover'
          />
          <div className='flex justify-between relative'>
            <div>
              <Image
                      src="https://images.unsplash.com/photo-1594732832278-abd644401426?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      alt="Description of your image"
                      width={800} // Required for local images
                      height={900} // Required for local images
                      className='rounded-md  lg:h-96 lg:object-cover'
                />
            </div>
            <div>
              <Image
                      src="https://images.unsplash.com/photo-1606836576983-8b458e75221d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      alt="Description of your image"
                      width={800} // Required for local images
                      height={900} // Required for local images
                      className='rounded-md  lg:h-96 lg:object-cover'
                />
            </div>

                  <div className='absolute z-[60] bottom-0 lg:left-[34%] flex  space-x-2 px-2 uppercase    text-[10px] '>
                      <div className='bg-white opacity-80 space-x-2 items-center rounded-md font-extralight flex justify-center px-2 py-2 '>
                        <Image src={'/images/Dev/Open Icon.png'} width={200} height={200} className='w-4'></Image>
                        <p>Conference Room</p>
                      </div>
                      <div className='bg-gradient-to-br from-white to-[#577090]  opacity-80 space-x-2 items-center rounded-md  font-extralight flex justify-center px-2 py-2 '>
                        <Image src={'/images/Dev/Closed Icon.png'} width={200} height={200} className='w-4'></Image>
                        <p>Co-working spaces</p>
                      </div>
                      <div className='bg-gradient-to-br from-white to-[#577090]  opacity-80 space-x-2 items-center rounded-md  font-extralight flex justify-center px-2 py-2 '>
                        <Image src={'/images/Dev/Closed Icon.png'} width={200} height={200} className='w-4'></Image>
                        <p>Private Offices</p>
                      </div>
                  </div>

             

           

          </div>
      </div>


      <div className='bg-gradient-to-b from-white to-[#C3EBFF] space-y-2 px-2 py-8 text-sm lg:flex justify-center flex-col items-center '>
          <p className='text-[97BAD2] lg:text-center lg:w-1/2  '>Host productive meetings and impactful presentations in our state-of-the-art conference rooms, featuring advanced audiovisual technology and a professional ambiance.</p>
          <div className='flex justify-center items-center'>
             <button className='bg-gradient-to-tl from-[#97BAD2] to-white drop-shadow-2xl  px-4 py-2 rounded-md text-gray-800'>Book Now</button>
          </div>
         
      </div>
     

    </div>
  )
}

export default HomeBookNow
