"use client"
import React, { useState, useRef, useEffect } from 'react'
import Image from "next/image"
import { 
  ChevronDown, 
  ChevronUp, 
  Luggage, 
  UtensilsCrossed, 
  Dog, 
  Wifi, 
  Bed, 
  Snowflake,
  Home,
  Tent,
  TreePine,
  Building2,
  Calendar,
  Users,
  ArrowRight,
  ChevronRight,
  ArrowLeft
} from "lucide-react"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { isBefore, startOfDay, addDays, format } from "date-fns"
import Header from '@/app/components/Header'
import ImageSlider from '@/app/components/ImageSlider'

const page = () => {
  const [expandedCard, setExpandedCard] = useState(null)
  const [bookingData, setBookingData] = useState({
    checkIn: addDays(new Date(), 1), // Tomorrow
    checkOut: addDays(new Date(), 2), // Day after tomorrow
    guests: 1
  })
  const [dateErrors, setDateErrors] = useState({})
  const [showCheckInCalendar, setShowCheckInCalendar] = useState(false)
  const [showCheckOutCalendar, setShowCheckOutCalendar] = useState(false)
  const expandedSectionRef = useRef(null)
  const cardsSectionRef = useRef(null)

  const accommodationData = [
    {
      id: 'cottages',
      title: 'COTTAGES',
      image: 'https://images.unsplash.com/photo-1645482861807-fa1c0011f4ad?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Home,
      description: 'Cozy lakeside cottages with stunning views and modern amenities for a perfect family getaway.',
      roomSize: '45 sqm',
      price: '$150',
      perNight: 'per night'
    },
    {
      id: 'villa',
      title: 'VILLA',
      image: 'https://images.unsplash.com/photo-1529316275402-0462fcc4abd6?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Building2,
      description: 'Luxurious private villa with premium amenities and exclusive lake access for the ultimate retreat.',
      roomSize: '120 sqm',
      price: '$350',
      perNight: 'per night'
    },
    {
      id: 'tents',
      title: 'TENTS',
      image: 'https://images.unsplash.com/photo-1729606559706-6c06d2ef1004?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Tent,
      description: 'Glamping tents with comfortable beds and outdoor facilities for an adventurous yet comfortable stay.',
      roomSize: '25 sqm',
      price: '$80',
      perNight: 'per night'
    },
    {
      id: 'treehouse',
      title: 'TREE HOUSE',
      image: 'https://images.unsplash.com/photo-1729606559706-6c06d2ef1004?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: TreePine,
      description: 'Unique tree house experience with panoramic views and rustic charm for nature lovers.',
      roomSize: '35 sqm',
      price: '$120',
      perNight: 'per night'
    }
  ]

  const handleCardClick = (cardId) => {
    const newExpandedCard = expandedCard === cardId ? null : cardId
    setExpandedCard(newExpandedCard)
    
    // Smooth scroll to expanded section when expanding
    if (newExpandedCard && expandedSectionRef.current) {
      setTimeout(() => {
        expandedSectionRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
      }, 100) // Small delay to allow animation to start
    }
  }

  const handleGoBack = () => {
    setExpandedCard(null)
    setShowCheckInCalendar(false)
    setShowCheckOutCalendar(false)
    
    // Smooth scroll back to cards section
    if (cardsSectionRef.current) {
      cardsSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const handleDateSelect = (date, field) => {
    const today = startOfDay(new Date())
    const selected = startOfDay(date)
    const errors = { ...dateErrors }

    // Clear previous errors
    delete errors[field]

    if (isBefore(selected, today)) {
      errors[field] = "You can't select a past date."
      setDateErrors(errors)
      return
    }

    if (field === 'checkOut' && bookingData.checkIn) {
      const checkInDate = startOfDay(bookingData.checkIn)
      if (isBefore(selected, checkInDate) || selected.getTime() === checkInDate.getTime()) {
        errors[field] = "Checkout must be after check-in date."
        setDateErrors(errors)
        return
      }
    }

    if (field === 'checkIn' && bookingData.checkOut) {
      const checkOutDate = startOfDay(bookingData.checkOut)
      if (isBefore(checkOutDate, selected) || selected.getTime() === checkOutDate.getTime()) {
        errors.checkOut = "Checkout must be after check-in date."
        setDateErrors(errors)
        return
      }
    }

    setDateErrors(errors)
    setBookingData(prev => ({
      ...prev,
      [field]: date
    }))
    
    // Close the calendar after selection
    if (field === 'checkIn') {
      setShowCheckInCalendar(false)
    } else {
      setShowCheckOutCalendar(false)
    }
  }

  const handleCalendarToggle = (calendarType) => {
    if (calendarType === 'checkIn') {
      setShowCheckInCalendar(!showCheckInCalendar)
      setShowCheckOutCalendar(false) // Close checkout calendar
    } else {
      setShowCheckOutCalendar(!showCheckOutCalendar)
      setShowCheckInCalendar(false) // Close checkin calendar
    }
  }

  const handleBookingChange = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const getMinSelectableDate = (field) => {
    if (field === 'checkOut' && bookingData.checkIn) {
      return addDays(bookingData.checkIn, 1)
    }
    return new Date()
  }

  const handleProceed = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) {
      alert('Please select both check-in and check-out dates.')
      return
    }
    if (Object.keys(dateErrors).length > 0) {
      alert('Please fix the date errors before proceeding.')
      return
    }
    const selected = accommodationData.find(acc => acc.id === expandedCard)
    const data = {
      page: 'accommodation',
      type: selected?.id || 'unknown',
      payload: {
        accommodationTypeId: selected?.id || 'unknown',
        accommodationTypeName: selected?.title || 'Unknown',
        checkIn: bookingData.checkIn?.toISOString?.() || bookingData.checkIn,
        checkOut: bookingData.checkOut?.toISOString?.() || bookingData.checkOut,
        guests: bookingData.guests,
      },
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('pendingBooking', JSON.stringify(data))
      const encoded = encodeURIComponent(JSON.stringify(data))
      window.location.href = `/confirm-booking?data=${encoded}`
    }
  }

  return (
    <div className="min-h-screen bg-white ">
      {/* Header */}
      <Header />
      
      {/* Image Slider */}
      <ImageSlider />

      {/* Accommodation Types */}
      <section ref={cardsSectionRef} className="py-16 bg-gradient-to-b from-blue-50 to-white ">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
            {accommodationData.map((accommodation) => {
              const IconComponent = accommodation.icon
              const isExpanded = expandedCard === accommodation.id
              
              return (
                <div key={accommodation.id} className="text-center group">
                  <div 
                    className="cursor-pointer transform transition-all duration-500 ease-in-out"
                    onClick={() => handleCardClick(accommodation.id)}
                  >
                    <div className="relative h-64 mb-6 overflow-hidden rounded-lg transition-all duration-500 ease-in-out">
                      {isExpanded ? (
                        <div className="w-full h-full bg-blue-100 flex items-center justify-center transform transition-all duration-500 ease-in-out">
                          <IconComponent size={80} className="text-blue-600 transform transition-all duration-500 ease-in-out" />
                        </div>
                      ) : (
                        <Image
                          src={accommodation.image}
                          alt={accommodation.title}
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
                      {accommodation.title}
                    </h3>
                    <div className="w-16 h-px bg-gray-400 mx-auto transition-all duration-300 ease-in-out"></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Expanded Section */}
      <div 
        ref={expandedSectionRef}
        className={`transition-all duration-700 ease-in-out transform ${
          expandedCard ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}
      >
        {expandedCard && (
          <section className="py-16 bg-gradient-to-b from-white to-blue-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-xl transform transition-all duration-700 ease-in-out">
                  {/* Go Back Button */}
                  <div className="p-6 border-b border-gray-100">
                    <button
                      onClick={handleGoBack}
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors duration-300 ease-in-out font-medium"
                    >
                      <ArrowLeft size={20} />
                      <span>Back to Accommodations</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Left Side - Image */}
                    <div className="relative h-96 lg:h-full">
                      <Image
                        src={accommodationData.find(acc => acc.id === expandedCard)?.image}
                        alt={accommodationData.find(acc => acc.id === expandedCard)?.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    
                    {/* Right Side - Content */}
                    <div className="p-8">
                      <h2 className="text-3xl font-light tracking-wider text-gray-800 mb-4">
                        {accommodationData.find(acc => acc.id === expandedCard)?.title}
                      </h2>
                      
                      {/* Description */}
                      <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        {accommodationData.find(acc => acc.id === expandedCard)?.description}
                      </p>
                      
                      <div className="border-b border-gray-200 pb-6 mb-6">
                        {/* Properties */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="flex items-center space-x-3 transform transition-all duration-300 ease-in-out hover:scale-105">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <Bed size={16} className="text-blue-600" />
                            </div>
                            <span className="text-gray-700">Room Size: {accommodationData.find(acc => acc.id === expandedCard)?.roomSize}</span>
                          </div>
                          <div className="flex items-center space-x-3 transform transition-all duration-300 ease-in-out hover:scale-105">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <Wifi size={16} className="text-blue-600" />
                            </div>
                            <span className="text-gray-700">Free WiFi</span>
                          </div>
                          <div className="flex items-center space-x-3 transform transition-all duration-300 ease-in-out hover:scale-105">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <UtensilsCrossed size={16} className="text-blue-600" />
                            </div>
                            <span className="text-gray-700">Breakfast Included</span>
                          </div>
                          <div className="flex items-center space-x-3 transform transition-all duration-300 ease-in-out hover:scale-105">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <Snowflake size={16} className="text-blue-600" />
                            </div>
                            <span className="text-gray-700">Air Conditioned</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Price */}
                      <div className="mb-8">
                        <div className="flex items-baseline space-x-2">
                          <span className="text-4xl font-light text-blue-600">
                            {accommodationData.find(acc => acc.id === expandedCard)?.price}
                          </span>
                          <span className="text-gray-500">
                            {accommodationData.find(acc => acc.id === expandedCard)?.perNight}
                          </span>
                        </div>
                      </div>
                      
                      {/* Booking Form */}
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {/* Check-in Date */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Check-in Date
                            </label>
                            <div className="relative">
                              <button
                                onClick={() => handleCalendarToggle('checkIn')}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left transition-all duration-300 ease-in-out hover:border-blue-400 flex items-center justify-between"
                              >
                                <span className="text-gray-700">
                                  {bookingData.checkIn ? format(bookingData.checkIn, 'MMM dd, yyyy') : 'Select date'}
                                </span>
                                <Calendar size={20} className="text-gray-400" />
                              </button>
                              
                              {showCheckInCalendar && (
                                <div className="absolute top-full left-0 z-[9999] mt-1 bg-white border border-gray-200 rounded-lg shadow-xl">
                                  <CalendarComponent
                                    mode="single"
                                    selected={bookingData.checkIn}
                                    onSelect={(date) => handleDateSelect(date, 'checkIn')}
                                    fromDate={getMinSelectableDate('checkIn')}
                                  />
                                </div>
                              )}
                              
                              {dateErrors.checkIn && (
                                <p className="text-red-500 text-xs mt-1">{dateErrors.checkIn}</p>
                              )}
                            </div>
                          </div>
                          
                          {/* Check-out Date */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Check-out Date
                            </label>
                            <div className="relative">
                              <button
                                onClick={() => handleCalendarToggle('checkOut')}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left transition-all duration-300 ease-in-out hover:border-blue-400 flex items-center justify-between"
                              >
                                <span className="text-gray-700">
                                  {bookingData.checkOut ? format(bookingData.checkOut, 'MMM dd, yyyy') : 'Select date'}
                                </span>
                                <Calendar size={20} className="text-gray-400" />
                              </button>
                              
                              {showCheckOutCalendar && (
                                <div className="absolute top-full left-0 z-[9999] mt-1 bg-white border border-gray-200 rounded-lg shadow-xl">
                                  <CalendarComponent
                                    mode="single"
                                    selected={bookingData.checkOut}
                                    onSelect={(date) => handleDateSelect(date, 'checkOut')}
                                    fromDate={getMinSelectableDate('checkOut')}
                                  />
                                </div>
                              )}
                              
                              {dateErrors.checkOut && (
                                <p className="text-red-500 text-xs mt-1">{dateErrors.checkOut}</p>
                              )}
                            </div>
                          </div>
                          
                          {/* Guest Count */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Guests
                            </label>
                            <div className="relative">
                              <select
                                value={bookingData.guests}
                                onChange={(e) => handleBookingChange('guests', parseInt(e.target.value))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-300 ease-in-out"
                              >
                                {[1, 2, 3, 4, 5, 6].map(num => (
                                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                                ))}
                              </select>
                              <Users size={20} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                            </div>
                          </div>
                        </div>
                        
                        {/* Proceed Button */}
                        <button
                          onClick={handleProceed}
                          className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center space-x-2 font-medium shadow-lg hover:shadow-xl"
                        >
                          <span>Proceed to Book</span>
                          <ArrowRight size={20} className="transform transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Description Section */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-24 h-px bg-gray-400 mx-auto mb-8"></div>
            <p className="text-gray-600 text-lg md:text-xl italic leading-relaxed">
              Escape to a tranquil lakeside resort offering cozy cottages, a private villa, a lakeside tree house, and a
              scenic camping deck — all surrounded by nature for a perfect retreat
            </p>
            <div className="w-24 h-px bg-gray-400 mx-auto mt-8"></div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-gradient-to-b from-white to-blue-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
            {/* Check-in */}
            <div className="text-center transform transition-all duration-300 ease-in-out hover:scale-105">
              <div className="flex items-center justify-center mb-4">
                <div className="text-blue-400">
                  <Luggage size={48} />
                </div>
                <div className="ml-3 text-blue-400">
                  <ChevronRight size={24} />
                </div>
              </div>
              <h3 className="text-blue-400 font-semibold tracking-wider mb-2">CHECK-IN</h3>
              <p className="text-blue-600 text-3xl font-light">2 PM</p>
            </div>

            {/* Breakfast */}
            <div className="text-center transform transition-all duration-300 ease-in-out hover:scale-105">
              <div className="flex justify-center mb-4">
                <div className="text-blue-400">
                  <UtensilsCrossed size={48} />
                </div>
              </div>
              <h3 className="text-blue-400 font-semibold tracking-wider mb-2">BREAKFAST</h3>
              <p className="text-blue-600 text-xl font-light">INCLUDED</p>
            </div>

            {/* Pet Friendly */}
            <div className="text-center transform transition-all duration-300 ease-in-out hover:scale-105">
              <div className="flex justify-center mb-4">
                <div className="text-blue-400">
                  <Dog size={48} />
                </div>
              </div>
              <h3 className="text-blue-400  font-semibold tracking-wider mb-2">PET FRIENDLY</h3>
            </div>

            {/* Check-out */}
            <div className="text-center transform transition-all duration-300 ease-in-out hover:scale-105">
              <div className="flex items-center justify-center mb-4">
                <div className="text-blue-400">
                  <Luggage size={48} />
                </div>
                <div className="ml-3 text-blue-400 rotate-180">
                  <ChevronRight size={24} />
                </div>
              </div>
              <h3 className="text-blue-400 font-semibold tracking-wider mb-2">CHECK-OUT</h3>
              <p className="text-blue-600 text-3xl font-light">12 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          {/* Logo */}
          <div className="flex items-center mb-8">
            <div className="text-yellow-400 mr-3">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
                <path d="M20 0L25 15H40L28 24L33 40L20 30L7 40L12 24L0 15H15L20 0Z" />
              </svg>
            </div>
            <span className="text-2xl font-light tracking-wider">Zhisusa</span>
            <span className="text-gray-400 ml-2">Pvt. Ltd</span>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Accommodation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Amenities
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Activities
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Events
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Youtube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default page






