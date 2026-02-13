'use client'

import React, { useState, useMemo } from 'react'
import { HomeStayCard } from '@/components/Homestay/HomeStayCard'
import { Button } from '@/components/Common/Button'
import { mockHomestays } from '@/data/mockHomestays'
import { SearchFilters } from '@/types/homestay'

interface ListingsSectionProps {
  filters?: SearchFilters
  sectionTitle?: string
  subtitle?: string
  showLoadMore?: boolean
  itemsPerPage?: number
}

export function ListingsSection({
  filters,
  sectionTitle = 'Những Homestay Nổi Bật',
  subtitle = 'Danh sách những căn homestay chất lượng cao được khách hàng yêu thích',
  showLoadMore = true,
  itemsPerPage = 6,
}: ListingsSectionProps) {
  const [displayedItems, setDisplayedItems] = useState(itemsPerPage)

  // Filter homestays based on search criteria
  const filteredHomestays = useMemo(() => {
    return mockHomestays.filter(homestay => {
      if (filters?.location && !homestay.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false
      }
      if (filters?.guests && homestay.maxGuests < filters.guests) {
        return false
      }
      if (filters?.minPrice && homestay.pricePerNight && homestay.pricePerNight < filters.minPrice) {
        return false
      }
      if (filters?.maxPrice && homestay.pricePerNight && homestay.pricePerNight > filters.maxPrice) {
        return false
      }
      if (filters?.bedrooms && homestay.bedrooms < filters.bedrooms) {
        return false
      }
      return true
    })
  }, [filters])

  const visibleHomestays = filteredHomestays.slice(0, displayedItems)
  const hasMore = displayedItems < filteredHomestays.length

  const handleLoadMore = () => {
    setDisplayedItems(prev => prev + itemsPerPage)
  }

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {sectionTitle}
          </h2>
          <p className="text-lg text-gray-600">
            {subtitle}
          </p>
        </div>

        {/* Listings Grid */}
        {filteredHomestays.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {visibleHomestays.map((homestay, index) => (
                <div 
                  key={homestay.id}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <HomeStayCard homestay={homestay} />
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && showLoadMore && (
              <div className="flex justify-center animate-slideUp">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleLoadMore}
                >
                  Xem Thêm ({filteredHomestays.length - displayedItems})
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Không Tìm Thấy Homestay</h3>
            <p className="text-gray-600">Thử thay đổi tiêu chí tìm kiếm của bạn</p>
          </div>
        )}
      </div>
    </section>
  )
}
