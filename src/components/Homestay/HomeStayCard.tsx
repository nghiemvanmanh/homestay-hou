'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Homestay } from '@/types/homestay'
import { Card, CardContent } from '@/components/Common/Card'
import { Badge } from '@/components/Common/Badge'
import { useHomestay } from '@/context/HomestayContext'
import Image from 'next/image'

interface HomeStayCardProps {
  homestay: Homestay
  variant?: 'default' | 'compact'
}

export function HomeStayCard({ homestay, variant = 'default' }: HomeStayCardProps) {
  const { favorites, toggleFavorite } = useHomestay()
  const isFavorite = favorites.includes(homestay.id)
  const [imageError, setImageError] = useState(false)

  return (
    <Link href={`/homestay/${homestay.id}`}>
      <Card hoverable={true} className="overflow-hidden h-full flex flex-col animate-slideUp cursor-pointer">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-200 h-48 group">
        {!imageError ? (
          <img
            src={homestay.image}
            alt={homestay.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-300 text-gray-600">
            <span className="text-sm">Hình ảnh không tải được</span>
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(homestay.id)}
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors z-10"
          aria-label={isFavorite ? 'Bỏ yêu thích' : 'Thêm yêu thích'}
        >
          <svg
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Badge */}
        {homestay.pricePerNight && (
          <Badge className="absolute bottom-3 left-3" variant="default">
            Từ ${homestay.pricePerNight}/đêm
          </Badge>
        )}
      </div>

      {/* Content */}
      <CardContent className="flex-1 flex flex-col">
        <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
          {homestay.title}
        </h3>

        <p className="text-sm text-gray-600 mb-3">{homestay.location}</p>

        {variant === 'default' && (
          <p className="text-sm text-gray-700 mb-3 line-clamp-2">
            {homestay.description}
          </p>
        )}

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(homestay.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                }`}
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="text-sm font-medium">{homestay.rating}</span>
          <span className="text-sm text-gray-600">({homestay.reviewCount})</span>
        </div>

        {/* Amenities */}
        {variant === 'default' && homestay.amenities.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {homestay.amenities.slice(0, 2).map((amenity) => (
              <Badge key={amenity} variant="secondary" className="text-xs">
                {amenity}
              </Badge>
            ))}
            {homestay.amenities.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{homestay.amenities.length - 2} tiện nghi khác
              </Badge>
            )}
          </div>
        )}

        {/* Details */}
        <div className="flex items-center justify-between text-sm text-gray-700 border-t border-gray-200 pt-3 mt-auto">
          <div className="flex items-center gap-4">
            {homestay.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 10v6h2V10h-2zm0-5H2v12h20V5zm-2 3H4v6h16V8z" />
                </svg>
                {homestay.bedrooms}
              </span>
            )}
            {homestay.bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5M1 5h22M7 9v4M11 9v4M15 9v4" />
                </svg>
                {homestay.bathrooms}
              </span>
            )}
            {homestay.maxGuests > 0 && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                {homestay.maxGuests}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
    </Link>
  )
}
