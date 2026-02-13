'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/Layout/Header'
import { Footer } from '@/components/Layout/Footer'
import { Button } from '@/components/Common/Button'
import { useHomestay } from '@/context/HomestayContext'
import { ListingGrid } from '@/components/Listings/ListingGrid'
import { ArrowLeft } from 'lucide-react'

export default function WishlistPage() {
  const router = useRouter()
  const { homestays, favorites } = useHomestay()

  const wishlistItems = homestays.filter(h => favorites.includes(h.id))

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </button>
          <h1 className="text-4xl font-bold text-gray-900">Mục Yêu Thích</h1>
          <p className="text-gray-600 mt-2">
            {wishlistItems.length} homestay được thêm vào mục yêu thích
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="mb-4">
              <svg className="w-24 h-24 text-gray-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Không Có Mục Yêu Thích</h2>
            <p className="text-gray-600 mb-6">Thêm homestay vào danh sách yêu thích để lưu lại</p>
            <Button
              onClick={() => router.push('/listings')}
              className="bg-black text-white hover:bg-gray-800"
            >
              Khám Phá Homestay
            </Button>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-8">
              Đây là các homestay mà bạn đã thêm vào danh sách yêu thích
            </p>
            <ListingGrid homestays={wishlistItems} />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
