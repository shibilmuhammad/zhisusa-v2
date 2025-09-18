"use client"
import React, { useState } from 'react'
import { Calendar, Users, ChevronDown, Plus } from "lucide-react"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { isBefore, startOfDay, addDays, format } from "date-fns"

const BookYourSlot = ({ isLeisure = false }) => {
  const [bookingData, setBookingData] = useState({
    date: addDays(new Date(), 1),
    members: 4,
    item: isLeisure ? 'KAYAKING' : 'COTTAGES',
    timeIn: '10 am',
    timeOut: '12 pm'
  })
  const [dateErrors, setDateErrors] = useState({})
  const [showCalendar, setShowCalendar] = useState(false)
  const [activities, setActivities] = useState([{ id: 1, ...bookingData }])

  const timeOptions = [
    '6 am', '7 am', '8 am', '9 am', '10 am', '11 am', '12 pm',
    '1 pm', '2 pm', '3 pm', '4 pm', '5 pm', '6 pm', '7 pm', '8 pm'
  ]

  const activityOptions = isLeisure 
    ? ['KAYAKING', 'FISHING', 'ARCHERY', 'ATV', 'GARDENING', 'YOGA', 'PAINTING', 'STAR GAZING']
    : ['COTTAGES', 'VILLA', 'TENTS', 'TREE HOUSE']

  const handleDateSelect = (date) => {
    const today = startOfDay(new Date())
    const selected = startOfDay(date)
    const errors = { ...dateErrors }

    delete errors.date

    if (isBefore(selected, today)) {
      errors.date = "You can't select a past date."
      setDateErrors(errors)
      return
    }

    setDateErrors(errors)
    setBookingData(prev => ({
      ...prev,
      date: date
    }))
    setShowCalendar(false)
  }

  const handleBookingChange = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAddActivity = () => {
    const newActivity = {
      id: activities.length + 1,
      date: bookingData.date,
      members: bookingData.members,
      item: bookingData.item,
      timeIn: bookingData.timeIn,
      timeOut: bookingData.timeOut
    }
    setActivities([...activities, newActivity])
  }

  const handleRemoveActivity = (id) => {
    if (activities.length > 1) {
      setActivities(activities.filter(activity => activity.id !== id))
    }
  }

  const handleProceed = () => {
    if (!bookingData.date) {
      alert('Please select a date.')
      return
    }
    if (Object.keys(dateErrors).length > 0) {
      alert('Please fix the date errors before proceeding.')
      return
    }
    if (!bookingData.item) {
      alert('Please select an item/activity')
      return
    }
    const normalizedActivities = activities.map(a => ({
      date: a.date?.toISOString?.() || a.date,
      members: a.members,
      item: a.item,
      timeIn: a.timeIn,
      timeOut: a.timeOut
    }))
    const data = {
      page: isLeisure ? 'leisure' : 'accommodation',
      type: isLeisure ? 'activity-slot' : 'stay-slot',
      payload: {
        primaryDate: bookingData.date?.toISOString?.() || bookingData.date,
        primaryItem: bookingData.item,
        members: bookingData.members,
        timeIn: bookingData.timeIn,
        timeOut: bookingData.timeOut,
        activities: normalizedActivities
      }
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('pendingBooking', JSON.stringify(data))
      const encoded = encodeURIComponent(JSON.stringify(data))
      window.location.href = `/confirm-booking?data=${encoded}`
    }
  }

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light tracking-wider text-gray-800 mb-8 text-center">
            BOOK YOUR SLOT
          </h2>
          
          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={activity.id} className="bg-blue-100 rounded-lg p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
                  {/* Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      DATE
                    </label>
                    <div className="relative">
                      <button
                        onClick={() => setShowCalendar(!showCalendar)}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left transition-all duration-300 ease-in-out hover:border-blue-400 flex items-center justify-between"
                      >
                        <span className="text-gray-700">
                          {bookingData.date ? format(bookingData.date, 'dd MMM') : 'Select date'}
                        </span>
                        <Calendar size={20} className="text-gray-400" />
                      </button>
                      
                      {showCalendar && (
                        <div className="absolute top-full left-0 z-[9999] mt-1 bg-white border border-gray-200 rounded-lg shadow-xl">
                          <CalendarComponent
                            mode="single"
                            selected={bookingData.date}
                            onSelect={handleDateSelect}
                            fromDate={new Date()}
                          />
                        </div>
                      )}
                      
                      {dateErrors.date && (
                        <p className="text-red-500 text-xs mt-1">{dateErrors.date}</p>
                      )}
                    </div>
                  </div>

                  {/* Members */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      MEMBERS
                    </label>
                    <div className="relative">
                      <select
                        value={bookingData.members}
                        onChange={(e) => handleBookingChange('members', parseInt(e.target.value))}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-300 ease-in-out"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                      <Users size={20} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Item */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ITEM
                    </label>
                    <div className="relative">
                      <select
                        value={bookingData.item}
                        onChange={(e) => handleBookingChange('item', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-300 ease-in-out"
                      >
                        {activityOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                      <ChevronDown size={20} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Time In */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      IN
                    </label>
                    <div className="relative">
                      <select
                        value={bookingData.timeIn}
                        onChange={(e) => handleBookingChange('timeIn', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-300 ease-in-out"
                      >
                        {timeOptions.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                      <ChevronDown size={20} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Time Out */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      OUT
                    </label>
                    <div className="relative">
                      <select
                        value={bookingData.timeOut}
                        onChange={(e) => handleBookingChange('timeOut', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all duration-300 ease-in-out"
                      >
                        {timeOptions.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                      <ChevronDown size={20} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Remove Activity Button (only show if more than one activity) */}
                {activities.length > 1 && (
                  <button
                    onClick={() => handleRemoveActivity(activity.id)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium mb-4"
                  >
                    Remove Activity
                  </button>
                )}
              </div>
            ))}

            {/* Add Activity Button */}
            <button
              onClick={handleAddActivity}
              className="w-full bg-blue-100 text-blue-600 py-4 px-6 rounded-lg hover:bg-blue-200 transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center space-x-2 font-medium border-2 border-dashed border-blue-300"
            >
              <Plus size={20} />
              <span>ADD ACTIVITY +</span>
            </button>

            {/* Proceed Button */}
            <button
              onClick={handleProceed}
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center space-x-2 font-medium shadow-lg hover:shadow-xl"
            >
              <span>PROCEED</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookYourSlot
