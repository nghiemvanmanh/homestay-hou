import React from 'react'
import { Card } from '@/components/ui/card'

interface AmenityListProps {
  amenities: string[]
}

const amenityIcons: Record<string, string> = {
  'Wifi': '📶',
  'TV': '📺',
  'Máy giặt': '🧺',
  'Bếp': '🍳',
  'Điều hòa': '❄️',
  'Hồ bơi': '🏊',
  'Gym': '💪',
  'Parking': '🚗',
  'Tầm nhìn hải cảng': '🌊',
  'Balcony': '🏠',
  'Nước nóng': '🚿',
  'Máy lạnh': '❄️',
}

export function AmenityList({ amenities }: AmenityListProps) {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Tiện Nghi</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {amenities.map(amenity => (
          <div key={amenity} className="flex items-center gap-3">
            <span className="text-2xl">{amenityIcons[amenity] || '✓'}</span>
            <span className="text-gray-700">{amenity}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
