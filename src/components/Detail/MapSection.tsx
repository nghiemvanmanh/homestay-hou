import React from 'react'
import { Card } from '@/components/ui/card'

interface MapSectionProps {
  location: string
  latitude?: number
  longitude?: number
}

export function MapSection({ location, latitude, longitude }: MapSectionProps) {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Vị Trí</h2>
      
      {/* Placeholder Map */}
      <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center mb-4">
        <div className="text-center">
          <div className="text-4xl mb-2">🗺️</div>
          <p className="text-gray-600">
            {latitude && longitude
              ? `Bản đồ: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
              : 'Bản đồ sẽ được tải'}
          </p>
        </div>
        {/* TODO: Integrate Google Maps API here */}
        {/* 
          <iframe
            width="100%"
            height="400"
            style={{ border: 0 }}
            src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${latitude},${longitude}`}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        */}
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">Địa Chỉ Chính Xác</h3>
          <p className="text-gray-700">{location}</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <p className="text-sm text-blue-900">
            Địa chỉ chính xác sẽ được cung cấp sau khi bạn đặt phòng
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-gray-900">Các Địa Điểm Lân Cận</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>• Nhà ga gần nhất: 2 km</li>
            <li>• Bãi biển: 500 m</li>
            <li>• Trung tâm thành phố: 3 km</li>
            <li>• Sân bay: 15 km</li>
          </ul>
        </div>
      </div>
    </Card>
  )
}
