'use client'

import React from 'react'
import { SearchForm } from '@/components/Homestay/SearchForm'
import { SearchFilters } from '@/types/homestay'

interface HeroBannerProps {
  onSearch?: (filters: SearchFilters) => void
}

export function HeroBanner({ onSearch }: HeroBannerProps) {
  return (
    <section 
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage: 'url(/hero-bg.jpg)',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <div className="mb-12 text-center animate-slideUp">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Khám Phá Nhà Nghỉ
              <br />
              <span className="text-gray-200">Hoàn Hảo Của Bạn</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-100 max-w-2xl mx-auto">
              Tìm những căn homestay đẹp, giá tốt tại những địa điểm yêu thích. 
              Trải nghiệm thú vị như ở nhà riêng.
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-5xl mx-auto animate-slideUp animation-delay-200" style={{ animationDelay: '200ms' }}>
            <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Tìm Kiếm Homestay</h2>
              <SearchForm onSearch={onSearch} />
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg 
              className="w-6 h-6 text-white" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor"
            >
              <path d="M6 9l6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
