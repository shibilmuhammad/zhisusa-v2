import Image from 'next/image'
import React from 'react'

const ZhisusaHome = () => {
  return (
    <div>
        <div className='bg-gradient-to-r from-white to-[#BFEAFF] h-32 w-full flex items-center space-x-4 px-2'>
            <Image src={'/images/Dev/ZHI_Zhisusa.png'} width={100} height={100} className='w-32 object-contain' />
            <p className='text-[#6C86A4] text-sm'>Wake up to ocean breezes and live in luxorious villas ,cozy cottages or beachfront tents crafted for your comfort</p>
        </div>
        <div className='bg-gradient-to-r from-[#BDE9FE] to-[#71ABCD] h-32 w-full flex flex-row-reverse items-center space-x-4 px-2'>
            <Image src={'/images/Dev/SU_Zhisusa2.png'} width={100} height={100} className='w-32 object-contain' />
            <p className='text-[#6C86A4] text-sm'>Wake up to ocean breezes and live in luxorious villas ,cozy cottages or beachfront tents crafted for your comfort</p>
        </div>
        <div className='bg-gradient-to-r from-[#223F6C] to-[#7DC3E5] h-32 w-full flex items-center space-x-4 px-2'>
            <Image src={'/images/Dev/zhisusa3.png'} width={100} height={100} className='w-32 object-contain' />
            <p className='text-gray-300 text-sm'>Wake up to ocean breezes and live in luxorious villas ,cozy cottages or beachfront tents crafted for your comfort</p>
        </div>
    </div>
  )
}

export default ZhisusaHome
