'use client'

import React, { useState } from 'react'
import { Header } from '@/components/Layout/Header'
import { Footer } from '@/components/Layout/Footer'
import { HeroBanner } from '@/components/Sections/HeroBanner'
import { ListingsSection } from '@/components/Sections/ListingsSection'
import { AboutSection } from '@/components/Sections/AboutSection'
import { FeaturesSection } from '@/components/Sections/FeaturesSection'
import { ProcessSection } from '@/components/Sections/ProcessSection'
import { TestimonialsSection } from '@/components/Sections/TestimonialsSection'
import { HomestayProvider } from '@/context/HomestayContext'
import { SearchFilters } from '@/types/homestay'

function PageContent() {
  const [filters, setFilters] = useState<SearchFilters>({})

  const handleSearch = (newFilters: SearchFilters) => {
    setFilters(newFilters)
    // Scroll to listings
    setTimeout(() => {
      document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1">
        {/* Hero Banner with Search */}
        <HeroBanner onSearch={handleSearch} />

        {/* Listings Section */}
        <div id="listings">
          <ListingsSection 
            filters={filters}
            sectionTitle="Những Homestay Nổi Bật"
            subtitle="Danh sách những căn homestay chất lượng cao được khách hàng yêu thích nhất"
          />
        </div>

        {/* About Section */}
        <div id="about">
          <AboutSection />
        </div>

        {/* Features Section */}
        <FeaturesSection />

        {/* Process Section */}
        <ProcessSection />

        {/* Testimonials Section */}
        <div id="testimonials">
          <TestimonialsSection />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function Page() {
  return (
    <HomestayProvider>
      <PageContent />
    </HomestayProvider>
  )
}
