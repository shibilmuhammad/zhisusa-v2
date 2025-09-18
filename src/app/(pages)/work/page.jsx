'use client'
import Header from '@/app/components/Header'
import ImageSlider from '@/app/components/ImageSlider'
import WorkSpacesSection from '@/app/components/WorkSpacesSection'
import React from 'react'

const page = () => {
  return (
    <div className="min-h-screen bg-white ">
        
        <Header />
        <ImageSlider />
        <WorkSpacesSection /> 



    </div>
  )
}

export default page
