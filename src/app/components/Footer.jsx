import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gradient-to-b from-[#4C4C4C] to-[#1B1B1B] h-72 px-4 py-4'>
        <div className='flex items-center space-x-2 border-b border-b-gray-400 pb-3' >
             <Image src={'/images/Dev/Logo_Footer.png'} width={100} height={100} className='w-12 object-contain' />
             <p className='font-bold text-white'>Zhisusa <span className='font-thin'>Pvt.Ltd</span></p>
        </div>
        <div>
            <ul className='grid grid-cols-3 text-sm gap-y-2 mt-5 text-gray-200'>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Facebook</li>
                    <li>Privacy policy</li>
                    <li>Contact Us</li>
                    <li>Instagram</li>
                    <li>Accommodation</li>
                    <li>Amenities</li>
                    <li>LinkedIn</li>
                    <li>Activites</li>
                    <li> Events</li>

                   
                 
                    <li>Youtube </li>
            </ul>
        </div>
       
    </div>
  )
}

export default Footer
