'use client'

import React, { useMemo } from 'react'
import { useParams } from 'next/navigation'
import { Header } from '@/components/Layout/Header'
import { Footer } from '@/components/Layout/Footer'
import { ImageGallery } from '@/components/Detail/ImageGallery'
import { ReviewSection } from '@/components/Detail/ReviewSection'
import { RoomSelector } from '@/components/Detail/RoomSelector'
import { InfoTabs } from '@/components/Detail/InfoTabs'
import { SimilarHomestays } from '@/components/Detail/SimilarHomestays'
import { Badge } from '@/components/ui/badge'
import { useHomestay } from '@/context/HomestayContext'

export default function HomestayDetailsPage() {
  const params = useParams()
  const homestayId = params.id as string
  const { homestays } = useHomestay()

  const homestay = useMemo(() => {
    return homestays.find(h => h.id === homestayId)
  }, [homestayId, homestays])

  if (!homestay) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-semibold text-gray-900">Không tìm thấy homestay</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const images = homestay.fullImages && homestay.fullImages.length > 0 
    ? homestay.fullImages 
    : [homestay.image]

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Title & Location */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{homestay.title}</h1>
          <p className="text-lg text-gray-600 mb-3">{homestay.location}</p>
          <div className="flex items-center gap-4">
            <Badge className="bg-yellow-400 text-gray-900 border-0">
              <span className="mr-1">★</span> {homestay.rating} ({homestay.reviewCount} đánh giá)
            </Badge>
            <Badge variant="secondary">{homestay.region}</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <ImageGallery images={images} title={homestay.title} />

            {/* Info Tabs */}
            <InfoTabs homestay={homestay} />

            {/* Reviews */}
            <ReviewSection 
              homestayId={homestay.id}
              currentRating={homestay.rating}
              totalReviews={homestay.reviewCount}
            />
          </div>

          {/* Right Sidebar - Room Selector */}
          <div className="lg:col-span-1">
            <RoomSelector 
              homestayId={homestay.id}
              homestayTitle={homestay.title}
              rooms={homestay.rooms}
            />
          </div>
        </div>

        {/* Similar Homestays */}
        <div className="mt-16 pt-8 border-t">
          <SimilarHomestays homestays={homestays} currentId={homestay.id} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
