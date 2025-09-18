"use client"
import React from 'react'
import Image from "next/image"
import { ChevronDown, ChevronUp, Clock, Users, Wrench } from "lucide-react"

const LeisureActivityCard = ({ 
  activity, 
  isExpanded, 
  onCardClick, 
  onBookNow 
}) => {
  if (!activity) return null
  
  const IconComponent = activity.icon

  return (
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

      {/* Expanded Details - Inline */}
      {isExpanded && (
        <div className="mt-4 p-4 lg:p-6 bg-blue-50 rounded-lg border border-blue-200 transform transition-all duration-500 ease-in-out">
          <h4 className="text-lg lg:text-xl font-medium text-gray-800 mb-3">{activity.title}</h4>
          <p className="text-gray-600 text-xs lg:text-sm mb-4 leading-relaxed">
            {activity.description}
          </p>
          
          {/* Activity Details */}
          <div className="space-y-2 mb-4 lg:mb-6">
            {activity.details?.map((detail, index) => (
              <div key={index} className="flex items-center space-x-2 lg:space-x-3 text-xs lg:text-sm">
                <div className="w-5 h-5 lg:w-6 lg:h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {detail.icon}
                </div>
                <span className="text-gray-700">{detail.text}</span>
              </div>
            ))}
          </div>
          
          {/* Book Now Button */}
          <button
            onClick={() => onBookNow(activity)}
            className="w-full bg-blue-600 text-white py-2 lg:py-3 px-3 lg:px-4 rounded-lg hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 font-medium text-sm lg:text-base shadow-lg hover:shadow-xl"
          >
            Book Now
          </button>
        </div>
      )}
    </div>
  )
}

export default LeisureActivityCard