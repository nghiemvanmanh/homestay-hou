'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Heart } from 'lucide-react'

interface BookingCardProps {
  homestayId: string
  homestayTitle?: string
  pricePerNight: number
  isFavorite?: boolean
}

export function BookingCard({ homestayId, homestayTitle = 'Homestay', pricePerNight, isFavorite = false }: BookingCardProps) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guestCount, setGuestCount] = useState(1)
  const [isFav, setIsFav] = useState(isFavorite)

  const nights = checkIn && checkOut ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)) : 0
  const totalPrice = nights > 0 ? nights * pricePerNight : 0

  const handleBooking = () => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }

    if (!checkIn || !checkOut || nights <= 0) {
      alert('Vui lòng chọn ngày check-in và check-out hợp lệ')
      return
    }

    // Add to cart
    addToCart({
      homestayId,
      homestayTitle,
      checkIn,
      checkOut,
      nights,
      totalPrice,
    })

    alert('Đã thêm vào giỏ hàng!')
    router.push('/cart')
  }

  const handleFavorite = () => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }
    
    setIsFav(!isFav)
    // TODO: API call to /api/favorites/toggle/${homestayId}
  }

  return (
    <Card className="p-6 sticky top-20 space-y-4">
      {/* Price */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-3xl font-bold text-gray-900">
            {new Intl.NumberFormat('vi-VN', {
              style: 'currency',
              currency: 'VND',
              minimumFractionDigits: 0,
            }).format(pricePerNight)}
          </span>
          <span className="text-gray-600">/đêm</span>
        </div>
        {nights > 0 && (
          <p className="text-sm text-gray-600">{nights} đêm</p>
        )}
      </div>

      {/* Check-in */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">Ngày Nhận Phòng</label>
        <Input
          type="date"
          value={checkIn}
          onChange={e => setCheckIn(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className="h-10"
        />
      </div>

      {/* Check-out */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">Ngày Trả Phòng</label>
        <Input
          type="date"
          value={checkOut}
          onChange={e => setCheckOut(e.target.value)}
          min={checkIn || new Date().toISOString().split('T')[0]}
          className="h-10"
        />
      </div>

      {/* Guest Count */}
      <div>
        <label className="block text-sm font-medium text-gray-900 mb-1">Số Khách</label>
        <select
          value={guestCount}
          onChange={e => setGuestCount(parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white hover:border-gray-400 transition-colors"
        >
          {[1, 2, 3, 4, 5, 6, 8, 10].map(num => (
            <option key={num} value={num}>{num} khách</option>
          ))}
        </select>
      </div>

      {/* Total */}
      {totalPrice > 0 && (
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-gray-700">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
                minimumFractionDigits: 0,
              }).format(pricePerNight)} × {nights} đêm
            </span>
            <span className="font-medium text-gray-900">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
                minimumFractionDigits: 0,
              }).format(totalPrice)}
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-gray-200">
            <span className="font-bold text-gray-900">Tổng Cộng</span>
            <span className="font-bold text-lg text-gray-900">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
                minimumFractionDigits: 0,
              }).format(totalPrice)}
            </span>
          </div>
        </div>
      )}

      {/* Book Button */}
      <Button
        onClick={handleBooking}
        className="w-full bg-black text-white hover:bg-gray-800 h-10"
      >
        Đặt Ngay
      </Button>

      {/* Favorite Button */}
      <Button
        onClick={handleFavorite}
        variant="outline"
        className="w-full border-gray-300 h-10"
      >
        <Heart
          className={`w-5 h-5 mr-2 ${
            isFav ? 'fill-red-500 text-red-500' : 'text-gray-600'
          }`}
        />
        {isFav ? 'Đã Lưu' : 'Lưu Yêu Thích'}
      </Button>

      {/* Info Text */}
      <p className="text-xs text-gray-600 text-center">
        Bạn sẽ không bị tính phí gì khi đặt phòng
      </p>
    </Card>
  )
}
