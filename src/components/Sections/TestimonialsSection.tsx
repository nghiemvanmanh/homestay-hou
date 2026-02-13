'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/Common/Card'
import { mockTestimonials } from '@/data/mockTestimonials'

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % mockTestimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setAutoPlay(false)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % mockTestimonials.length)
    setAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + mockTestimonials.length) % mockTestimonials.length)
    setAutoPlay(false)
  }

  return (
    <section className="w-full bg-black text-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Khách Hàng Nói Gì Về Chúng Tôi
          </h2>
          <p className="text-lg text-gray-300">
            Những đánh giá thật từ những du khách đã trải nghiệm dịch vụ của chúng tôi
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Main Testimonial */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Side Cards - Hidden on Mobile */}
            <div className="hidden lg:block">
              <Card hoverable={false} className="bg-gray-900 border-gray-800 opacity-50 h-full">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-gray-700" />
                    <div className="h-4 bg-gray-700 rounded" />
                    <div className="h-4 bg-gray-700 rounded w-5/6" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Center - Active Card */}
            <div>
              <Card hoverable={false} className="bg-gray-900 border-gray-700 shadow-2xl h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(mockTestimonials[currentIndex].rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-lg text-gray-100 mb-8 flex-grow italic leading-relaxed">
                    "{mockTestimonials[currentIndex].content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 border-t border-gray-700 pt-6">
                    <img
                      src={mockTestimonials[currentIndex].authorImage}
                      alt={mockTestimonials[currentIndex].authorName}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold text-white">
                        {mockTestimonials[currentIndex].authorName}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {new Date(mockTestimonials[currentIndex].date).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side Cards - Hidden on Mobile */}
            <div className="hidden lg:block">
              <Card hoverable={false} className="bg-gray-900 border-gray-800 opacity-50 h-full">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-gray-700" />
                    <div className="h-4 bg-gray-700 rounded" />
                    <div className="h-4 bg-gray-700 rounded w-5/6" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <div className="hidden md:flex justify-between items-center mb-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-white text-black hover:bg-gray-200 transition-colors"
              aria-label="Trước đó"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex gap-2">
              {mockTestimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-white w-8' : 'bg-gray-600 w-3'
                  }`}
                  aria-label={`Đi đến testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-white text-black hover:bg-gray-200 transition-colors"
              aria-label="Tiếp theo"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Dots - Mobile */}
          <div className="flex md:hidden justify-center gap-2 mb-8">
            {mockTestimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-white w-6' : 'bg-gray-600 w-2'
                }`}
                aria-label={`Đi đến testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Info */}
          <div className="text-center text-gray-400">
            <p>
              {currentIndex + 1} / {mockTestimonials.length}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-16 pt-16 border-t border-gray-800">
          <div className="text-center">
            <p className="text-3xl font-bold text-white mb-2">2,847</p>
            <p className="text-gray-400">Đánh giá tích cực</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white mb-2">4.8/5</p>
            <p className="text-gray-400">Đánh giá trung bình</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-white mb-2">15K+</p>
            <p className="text-gray-400">Khách hàng hài lòng</p>
          </div>
        </div>
      </div>
    </section>
  )
}
