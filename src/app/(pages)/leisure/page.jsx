"use client"
import React, { useState, useRef } from 'react'
import { 
  Target, 
  Football, 
  Waves, 
  Volleyball,
  Car,
  Fish,
  Sprout,
  Kite,
  BookOpen,
  Palette,
  Star,
  Yoga,
  Clock,
  Users,
  Wrench
} from "lucide-react"
import Header from '@/app/components/Header'
import ImageSlider from '@/app/components/ImageSlider'
import SimpleLeisureCard from '../../components/SimpleLeisureCard'
import BookYourSlot from '@/app/components/BookYourSlot'

const LeisurePage = () => {
  const [expandedCard, setExpandedCard] = useState(null)
  const [expandedSection, setExpandedSection] = useState(null)
  const [showBookingSection, setShowBookingSection] = useState(false)
  const [selectedActivity, setSelectedActivity] = useState(null)
  const expandedSectionRef = useRef(null)
  const cardsSectionRef = useRef(null)
  const bookingSectionRef = useRef(null)

  const sportsData = [
    {
      id: 'archery',
      title: 'ARCHERY',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Target,
      description: 'Master the art of precision with our professional archery range. Perfect your aim with expert guidance and premium equipment.',
      detailImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 4 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Equipment provided' }
      ]
    },
    {
      id: 'football',
      title: 'FOOTBALL',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Football,
      description: 'Enjoy a game of football on our well-maintained field with scenic lake views. Perfect for friendly matches and tournaments.',
      detailImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 22 players' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Equipment provided' }
      ]
    },
    {
      id: 'kayaking',
      title: 'KAYAKING',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Waves,
      description: 'Paddle through calm waters and explore the beautiful lake surroundings. Perfect for beginners and experienced kayakers.',
      detailImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 4 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Equipment provided' }
      ]
    },
    {
      id: 'volleyball',
      title: 'VOLLEYBALL',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Volleyball,
      description: 'Spike and serve on our beach volleyball court with stunning lake views. Great for team building and fun activities.',
      detailImage: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 12 players' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Equipment provided' }
      ]
    }
  ]

  const activitiesData = [
    {
      id: 'atv',
      title: 'ATV',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Car,
      description: 'Experience thrilling ATV rides through scenic trails and natural landscapes. Perfect for adventure seekers.',
      detailImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 2 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Equipment provided' }
      ]
    },
    {
      id: 'fishing',
      title: 'FISHING',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Fish,
      description: 'Cast your line under the shade of a quiet lake-side tree. Calm, breezy, and serene, fishing here is as relaxing as the view.',
      detailImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 4 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Equipment provided' }
      ]
    },
    {
      id: 'gardening',
      title: 'GARDENING',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Sprout,
      description: 'Connect with nature through our organic gardening experience. Learn sustainable practices while growing fresh produce.',
      detailImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 8 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Tools provided' }
      ]
    },
    {
      id: 'kite-flying',
      title: 'KITE FLYING',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Kite,
      description: 'Soar high with colorful kites against the backdrop of our beautiful lake. Perfect for families and children.',
      detailImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 6 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Kites provided' }
      ]
    }
  ]

  const meditativeData = [
    {
      id: 'library',
      title: 'LIBRARY',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: BookOpen,
      description: 'Find peace in our quiet library with a curated collection of books. Perfect for reading and reflection.',
      detailImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 12 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Books provided' }
      ]
    },
    {
      id: 'painting',
      title: 'PAINTING',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Palette,
      description: 'Express your creativity with painting sessions in our art studio. All materials provided for a relaxing artistic experience.',
      detailImage: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 8 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Materials provided' }
      ]
    },
    {
      id: 'star-gazing',
      title: 'STAR GAZING',
      image: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Star,
      description: 'Marvel at the night sky with our professional telescopes. Experience the beauty of stars and constellations.',
      detailImage: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '7pm - 11pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 10 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Telescopes provided' }
      ]
    },
    {
      id: 'yoga',
      title: 'YOGA',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      icon: Yoga,
      description: 'Find inner peace with yoga sessions by the lake. Professional instructors guide you through relaxing poses.',
      detailImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      details: [
        { icon: <Clock size={16} className="text-blue-600" />, text: '6am - 6pm' },
        { icon: <Users size={16} className="text-blue-600" />, text: 'Up to 15 guests' },
        { icon: <Wrench size={16} className="text-blue-600" />, text: 'Mats provided' }
      ]
    }
  ]

  const handleCardClick = (cardId, section) => {
    console.log('Card clicked:', cardId, section)
    const newExpandedCard = expandedCard === cardId && expandedSection === section ? null : cardId
    const newExpandedSection = expandedCard === cardId && expandedSection === section ? null : section
    
    setExpandedCard(newExpandedCard)
    setExpandedSection(newExpandedSection)
  }

  const handleBookNow = (activity) => {
    setSelectedActivity(activity)
    setShowBookingSection(true)
    
    // Smooth scroll to booking section
    if (bookingSectionRef.current) {
      setTimeout(() => {
        bookingSectionRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
      }, 100)
    }
  }

  const renderActivitySection = (title, data, sectionName) => (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-light tracking-wider text-gray-800 mb-8 text-center">
          {title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {data.map((activity) => {
            const isExpanded = expandedCard === activity.id && expandedSection === sectionName
            
            return (
              <SimpleLeisureCard
                key={activity.id}
                activity={activity}
                isExpanded={isExpanded}
                onCardClick={(cardId) => handleCardClick(cardId, sectionName)}
                onBookNow={handleBookNow}
              />
            )
          })}
        </div>
      </div>
    </section>
  )

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />
      
      {/* Image Slider */}
      <ImageSlider />

      {/* Sports Section */}
      {renderActivitySection('SPORTS', sportsData, 'sports')}

      {/* Activities Section */}
      {renderActivitySection('ACTIVITIES', activitiesData, 'activities')}

      {/* Meditative Section */}
      {renderActivitySection('MEDITATIVE', meditativeData, 'meditative')}

      {/* Book Your Slot Section */}
      {showBookingSection && (
        <div ref={bookingSectionRef}>
          <BookYourSlot isLeisure={true} />
        </div>
      )}

      {/* Description Section */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-24 h-px bg-gray-400 mx-auto mb-8"></div>
            <p className="text-gray-600 text-lg md:text-xl italic leading-relaxed">
              Discover a world of activities and experiences at our lakeside resort. From thrilling sports to peaceful meditative practices, 
              create unforgettable memories in the heart of nature.
            </p>
            <div className="w-24 h-px bg-gray-400 mx-auto mt-8"></div>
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

export default LeisurePage
