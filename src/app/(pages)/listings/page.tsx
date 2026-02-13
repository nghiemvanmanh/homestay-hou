'use client'

import React, { Suspense, useState } from 'react'
import { Header } from '@/components/Layout/Header'
import { Footer } from '@/components/Layout/Footer'
import { AdvancedFilter } from '@/components/Listings/AdvancedFilter'
import { ListingGrid } from '@/components/Listings/ListingGrid'
import { SearchFilters, Homestay } from '@/types/homestay'
import { HomestayProvider, useHomestay } from '@/context/HomestayContext'
import { SectionLoadingFallback } from '@/components/Suspense/PageLoadingFallback'

function ListingsContent() {
  const { homestays } = useHomestay()
  const [filters, setFilters] = useState<SearchFilters>({})
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'rating' | 'newest'>('newest')

  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
  }

  const handleSortChange = (newSort: typeof sortBy) => {
    setSortBy(newSort)
    setFilters(prev => ({
      ...prev,
      sortBy: newSort,
    }))
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Danh Sách Homestay</h1>
          <p className="text-gray-600">
            Khám phá {homestays.length} homestay tuyệt vời trên khắp các vùng
          </p>
        </div>

        {/* Filters & Sorting */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <AdvancedFilter filters={filters} onFilterChange={handleFilterChange} />
            </div>
            <div className="md:w-64">
              <label className="block text-sm font-medium text-gray-700 mb-2">Sắp xếp</label>
              <select
                value={sortBy}
                onChange={e => handleSortChange(e.target.value as typeof sortBy)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white hover:border-gray-400 transition-colors"
              >
                <option value="newest">Mới nhất</option>
                <option value="price-low">Giá: Thấp đến Cao</option>
                <option value="price-high">Giá: Cao đến Thấp</option>
                <option value="rating">Đánh Giá Cao Nhất</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-sm text-gray-600">
          {/* TODO: Show filtered count */}
          Hiển thị {homestays.length} kết quả
        </div>

        {/* Listings Grid */}
        <Suspense fallback={<SectionLoadingFallback />}>
          <ListingGrid homestays={homestays} filters={filters} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default function ListingsPage() {
  return (
    <HomestayProvider>
      <ListingsContent />
    </HomestayProvider>
  )
}
