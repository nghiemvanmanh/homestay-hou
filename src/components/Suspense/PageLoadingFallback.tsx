'use client'

import React from 'react'

export function PageLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="space-y-4 text-center">
        <div className="flex justify-center">
          {/* Animated Loading Spinner */}
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-black rounded-full border-t-transparent animate-spin"></div>
          </div>
        </div>
        <p className="text-gray-600 font-medium">Đang tải trang...</p>
        <p className="text-sm text-gray-500">Vui lòng chờ trong giây lát</p>
      </div>
    </div>
  )
}

export function SectionLoadingFallback() {
  return (
    <div className="space-y-4 p-6">
      {/* Skeleton Loading */}
      {[...Array(3)].map((_, i) => (
        <div key={i} className="space-y-3 animate-pulse">
          <div className="h-12 bg-gray-200 rounded-lg w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      ))}
    </div>
  )
}
