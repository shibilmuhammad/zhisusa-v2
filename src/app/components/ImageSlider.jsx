import React from 'react'
import Image from "next/image"
import { ChevronLeft, ChevronRight, Luggage, UtensilsCrossed, Dog } from "lucide-react"

import { useState } from "react"
const ImageSlider = () => {
    const slides = [
        {
          image: "https://images.unsplash.com/photo-1529316275402-0462fcc4abd6?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          text: "The warm welcome from the staff set the tone for an exceptional experience. My room was comfortable and well-maintained, equipped with modern amenities.",
        },
        {
          image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          text: "Breathtaking views and unparalleled luxury await you at our premium lakeside accommodations with world-class amenities.",
        },
        {
          image: "https://images.unsplash.com/photo-1729606559706-6c06d2ef1004?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          text: "Immerse yourself in nature's tranquility with our cozy forest cottages, perfect for a peaceful retreat away from city life.",
        },
        {
          image: "https://images.unsplash.com/photo-1645482861807-fa1c0011f4ad?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          text: "Experience the perfect blend of adventure and comfort with our luxury camping options under the starlit sky.",
        },
      ]

      const [currentSlide, setCurrentSlide] = useState(0)

      const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }
    
      const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      }
    
      const goToSlide = (index) => {
        setCurrentSlide(index)
      }
  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden -mt-28">
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={`Slide ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
          >
            <ChevronLeft size={40} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
          >
            <ChevronRight size={40} />
          </button>

          {/* Overlay Text */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="text-center px-4 max-w-2xl">
              <p className="text-white text-lg md:text-xl italic leading-relaxed">{slides[currentSlide].text}</p>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
  )
}

export default ImageSlider
