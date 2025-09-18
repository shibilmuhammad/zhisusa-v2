"use client"
import React from 'react'
import Image from "next/image"
import { ChevronDown, ChevronUp } from "lucide-react"

const ActivityCard = ({ 
  activity, 
  isExpanded, 
  onCardClick, 
  expandedSectionRef, 
  onGoBack,
  cardsSectionRef 
}) => {
  const IconComponent = activity.icon

  return (
    <>
      {/* Activity Card */}
      <div className="text-center group">
        <div 
          className="cursor-pointer transform transition-all duration-500 ease-in-out"
          onClick={() => onCardClick(activity.id)}
        >
          <div className="relative h-64 mb-6 overflow-hidden rounded-lg transition-all duration-500 ease-in-out">
            {isExpanded ? (
              <div className="w-full h-full bg-blue-100 flex items-center justify-center transform transition-all duration-500 ease-in-out">
                <IconComponent size={80} className="text-blue-600 transform transition-all duration-500 ease-in-out" />
              </div>
            ) : (
              <Image
                src={activity.image}
                alt={activity.title}
                fill
                className="object-cover group-hover:scale-105 transition-all duration-500 ease-in-out"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            
            {/* Expand/Collapse Icon */}
            <div className="absolute bottom-4 right-4 bg-white rounded-full p-2 shadow-lg transform transition-all duration-300 ease-in-out hover:scale-110">
              {isExpanded ? (
                <ChevronUp size={20} className="text-blue-600 transform transition-all duration-300 ease-in-out" />
              ) : (
                <ChevronDown size={20} className="text-blue-600 transform transition-all duration-300 ease-in-out" />
              )}
            </div>
          </div>
          <h3 className="text-2xl font-light tracking-wider text-gray-700 mb-2 transition-all duration-300 ease-in-out">
            {activity.title}
          </h3>
          <div className="w-16 h-px bg-gray-400 mx-auto transition-all duration-300 ease-in-out"></div>
        </div>
      </div>

      {/* Expanded Section */}
      <div 
        ref={expandedSectionRef}
        className={`transition-all duration-700 ease-in-out transform ${
          isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}
      >
        {isExpanded && (
          <section className="py-16 bg-gradient-to-b from-white to-blue-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-xl transform transition-all duration-700 ease-in-out">
                  {/* Go Back Button */}
                  <div className="p-6 border-b border-gray-100">
                    <button
                      onClick={onGoBack}
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors duration-300 ease-in-out font-medium"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6"/>
                      </svg>
                      <span>Back to Activities</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Left Side - Image */}
                    <div className="relative h-96 lg:h-full">
                      <Image
                        src={activity.detailImage || activity.image}
                        alt={activity.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    
                    {/* Right Side - Content */}
                    <div className="p-8">
                      <h2 className="text-3xl font-light tracking-wider text-gray-800 mb-4">
                        {activity.title}
                      </h2>
                      
                      {/* Description */}
                      <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        {activity.description}
                      </p>
                      
                      <div className="border-b border-gray-200 pb-6 mb-6">
                        {/* Properties */}
                        <div className="grid grid-cols-1 gap-4 mb-6">
                          {activity.details?.map((detail, index) => (
                            <div key={index} className="flex items-center space-x-3 transform transition-all duration-300 ease-in-out hover:scale-105">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                {detail.icon}
                              </div>
                              <span className="text-gray-700">{detail.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Book Now Button */}
                      <button className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center space-x-2 font-medium shadow-lg hover:shadow-xl">
                        <span>Book Now</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m9 18 6-6-6-6"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  )
}

export default ActivityCard
