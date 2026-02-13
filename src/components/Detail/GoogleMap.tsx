'use client'

import React from 'react'

interface GoogleMapProps {
  latitude?: number
  longitude?: number
  title: string
  address: string
}

export function GoogleMap({ latitude, longitude, title, address }: GoogleMapProps) {
  if (!latitude || !longitude) {
    return (
      <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
        <p className="text-gray-600">Vị trí không khả dụng</p>
      </div>
    )
  }

  // Tạo embed URL cho Google Maps
  const mapsUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.8246890617787!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${latitude}%2C${longitude}!5e0!3m2!1svi!2svn!4v1000000000000`

  // Tạo Google Maps search link
  const googleMapsLink = `https://www.google.com/maps/search/${encodeURIComponent(title)}/@${latitude},${longitude},15z`

  return (
    <div className="space-y-4">
      <div className="relative w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen={false}
          referrerPolicy="no-referrer-when-downgrade"
          src={mapsUrl}
        />
      </div>
      <a
        href={googleMapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-blue-600 hover:text-blue-800 underline"
      >
        Mở trong Google Maps
      </a>
    </div>
  )
}
