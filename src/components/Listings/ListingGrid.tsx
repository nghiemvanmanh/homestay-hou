'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Homestay, SearchFilters } from '@/types/homestay'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Heart } from 'lucide-react'

interface ListingGridProps {
  homestays: Homestay[]
  filters?: SearchFilters
}

export function ListingGrid({ homestays, filters }: ListingGridProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  // Apply filters
  const filteredHomestays = homestays.filter(home => {
    if (filters?.region && home.region !== filters.region) return false
    if (filters?.minPrice && home.pricePerNight && home.pricePerNight < filters.minPrice) return false
    if (filters?.maxPrice && home.pricePerNight && home.pricePerNight > filters.maxPrice) return false
    if (filters?.bedrooms && home.bedrooms < filters.bedrooms) return false
    if (filters?.bathrooms && home.bathrooms < filters.bathrooms) return false
    if (filters?.guests && home.maxGuests < filters.guests) return false
    if (filters?.rating && home.rating < filters.rating) return false
    if (
      filters?.amenities &&
      filters.amenities.length > 0 &&
      !filters.amenities.every(a => home.amenities.includes(a))
    ) {
      return false
    }
    return true
  })

  // Sort
  const sortedHomestays = [...filteredHomestays].sort((a, b) => {
    if (filters?.sortBy === 'price-low') return (a.pricePerNight || 0) - (b.pricePerNight || 0)
    if (filters?.sortBy === 'price-high') return (b.pricePerNight || 0) - (a.pricePerNight || 0)
    if (filters?.sortBy === 'rating') return b.rating - a.rating
    return 0
  })

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const newFav = new Set(prev)
      if (newFav.has(id)) {
        newFav.delete(id)
      } else {
        newFav.add(id)
      }
      return newFav
    })
    // TODO: API call to /api/users/favorites - add/remove favorite
  }

  if (filteredHomestays.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-12">
        <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20 21l-4.35-4.35m0 0A7.5 7.5 0 103.65 3.65a7.5 7.5 0 0010.95 10.95z"
          />
        </svg>
        <p className="text-gray-600 text-lg font-medium">Không tìm thấy homestay</p>
        <p className="text-gray-500 text-sm">Thử thay đổi các bộ lọc của bạn</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedHomestays.map(homestay => (
        <Link key={homestay.id} href={`/homestay/${homestay.id}`}>
          <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
            {/* Image */}
            <div className="relative aspect-video overflow-hidden bg-gray-200">
              <img
                src={homestay.image}
                alt={homestay.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform"
              />
              <button
                onClick={e => {
                  e.preventDefault()
                  toggleFavorite(homestay.id)
                }}
                className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favorites.has(homestay.id)
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-600'
                  }`}
                />
              </button>
              {homestay.rating >= 4.5 && (
                <Badge className="absolute bottom-3 left-3 bg-yellow-400 text-gray-900 border-0">
                  <span className="mr-1">★</span> {homestay.rating} ({homestay.reviewCount})
                </Badge>
              )}
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1">{homestay.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{homestay.location}</p>

              {/* Region Badge */}
              <div className="mb-3">
                <Badge variant="secondary" className="text-xs">
                  {homestay.region}
                </Badge>
              </div>

              {/* Details */}
              <div className="flex gap-3 text-sm text-gray-600 mb-3">
                <span className="flex items-center gap-1">
                  <span>🛏️</span> {homestay.bedrooms} phòng
                </span>
                <span className="flex items-center gap-1">
                  <span>🚿</span> {homestay.bathrooms}
                </span>
                <span className="flex items-center gap-1">
                  <span>👥</span> {homestay.maxGuests}
                </span>
              </div>

              {/* Price */}
              <div className="mt-auto pt-4 border-t border-gray-200">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-gray-900">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND',
                      minimumFractionDigits: 0,
                    }).format(homestay.pricePerNight || 0)}
                  </span>
                  <span className="text-sm text-gray-600">/đêm</span>
                </div>
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  )
}
