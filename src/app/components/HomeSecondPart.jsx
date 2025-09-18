'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import { TreePalm, Laptop, Home } from 'lucide-react';
import BookingCard from './BookingCard';
import { useMediaQuery } from '@/hooks/useMediaQuery';


const iconComponents = [TreePalm, Laptop, Home];
const HomeSecondPart = () => {
    const [rotationAngle, setRotationAngle] = useState(0);
    const [iconIndex, setIconIndex] = useState(0);
    const [showIcon, setShowIcon] = useState(true);

    const isLargeScreen = useMediaQuery('(min-width: 1024px)');

    const viewBox1 = isLargeScreen ? "0 0 1440 320" : "0 0 1440 320";
    const viewBox2 = isLargeScreen ? "0 0 1440 220" : "0 0 1440 320";
    const viewBox3 = isLargeScreen ? "0 0 1440 220" : "0 0 1440 220"; 

    const color1 = isLargeScreen ? "#d2f1ff" : "#BFEAFF";

    const handleClick = () => {
      setShowIcon(false);
      setTimeout(() => {
        setRotationAngle((prev) => prev + 119.94);
        setIconIndex((prev) => (prev + 1) % iconComponents.length);
        setShowIcon(true);
      }, 100);
    };
  
    const CurrentIcon = iconComponents[iconIndex];
  return (
    <div className='h-32   z-50 from-[#BFEAFF] to-white relative'>
        <div className=''>
            <svg className='-mt-18 lg:-mt-60   z-50  h-   absolute' xmlns="http://www.w3.org/2000/svg" viewBox={viewBox1}><path fill={color1} fill-opacity="1" d="M0,160L60,154.7C120,149,240,139,360,165.3C480,192,600,256,720,250.7C840,245,960,171,1080,160C1200,149,1320,203,1380,229.3L1440,256L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path></svg>
            <svg className='-mt-18 lg:-mt-36 z-40    absolute -top-2' xmlns="http://www.w3.org/2000/svg" viewBox={viewBox2}><path fill="#98BAE6" fill-opacity="1" d="M0,256L60,250.7C120,245,240,235,360,197.3C480,160,600,96,720,106.7C840,117,960,203,1080,213.3C1200,224,1320,160,1380,128L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path></svg>
            <svg className='-mt-18 z-0 lg:-mt-36   absolute ' xmlns="http://www.w3.org/2000/svg" viewBox={viewBox3}><path fill="#3D5376" fill-opacity="1" d="M0,256L40,218.7C80,181,160,107,240,80C320,53,400,75,480,90.7C560,107,640,117,720,149.3C800,181,880,235,960,224C1040,213,1120,139,1200,128C1280,117,1360,171,1400,197.3L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path></svg>
        </div>
       
       <div className='flex justify-center w-full '>
        <div className='flex items-center  justify-between lg:w-4/12 px-8  -mt-12 absolute z-[80] '>
          <Image 
            src="/images/Dev/Left Split_logo.png"
            width={400}
            height={300}
            className='object-contain h-20 w-fit '
          />
          <div className='relative' onClick={handleClick} >
            <Image
                  src="/images/Dev/BANNER TRIANGLE.png"
                  width={400}
                  height={300}
                  alt="Triangle"
                  style={{
                    transformOrigin: '50% 39%',
                    transform: `rotate(${rotationAngle}deg)`,
                    transition: 'transform 0.5s ease-in-out',
                  }}
                  
                  className="object-contain rotate-[119.94deg transition-transform duration-500 w-fit  z-[80] h-40"
            />
            <CurrentIcon
                  width={400}
                  height={300}
                  alt="Triangle"
                  className={`object-contain absolute right-[34%] text-[#3D5376] top-[30%] rotate-[119.94deg transition-opacity duration-200 w-fit  z-[80] h-10 ${showIcon? " opacity-100" : 'opacity-0'} `}
            />
          </div>
          
          <Image 
              src="/images/Dev/Right Split_logo.png"
              width={400}
              height={300}
              className='object-contain h-20 w-fit '
          />

        </div>
       </div>
    
      
              

     
    </div>
  )
}

export default HomeSecondPart
