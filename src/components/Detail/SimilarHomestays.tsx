'use client'

import React from 'react'
import Link from 'next/link'
import { Homestay } from '@/types/homestay'
import { Card, CardContent } from '@/components/Common/Card'
import { Badge } from '@/components/Common/Badge'
import Image from 'next/image'

interface SimilarHomestaysProps {
  homestays: Homestay[]
  currentId: string
}

export function SimilarHomestays({ homestays, currentId }: SimilarHomestaysProps) {
  // Lấy homestays cùng region, loại bỏ cái hiện tại
  const similar = homestays
    .filter(h => h.region === homestays.find(hs => hs.id === currentId)?.region && h.id !== currentId)
    .slice(0, 4)

  if (similar.length === 0) {
    return null
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Homestay Tương Tự</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {similar.map((homestay) => (
          <Link key={homestay.id} href={`/homestay/${homestay.id}`}>
            <Card hoverable className="overflow-hidden h-full cursor-pointer">
              <CardContent className="p-0 flex flex-col h-full">
                {/* Image */}
                <div className="relative w-full h-40 bg-gray-200 overflow-hidden">
                  <Image
                    src={homestay.image}
                    alt={homestay.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 p-4 flex flex-col gap-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">
                      {homestay.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">{homestay.region}</p>
                  </div>

                  {/* Price */}
                  <div className="mt-auto">
                    <p className="text-lg font-bold text-gray-900">
                      {(homestay.pricePerNight || 0).toLocaleString('vi-VN')}
                    </p>
                    <p className="text-xs text-gray-600">/ đêm</p>
                  </div>

                  {/* Rating */}
                  <Badge className="bg-yellow-400 text-gray-900 border-0 w-fit text-xs">
                    <span className="mr-1">★</span>
                    {homestay.rating}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
