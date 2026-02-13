'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { Room } from '@/types/homestay'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Heart } from 'lucide-react'

interface RoomSelectorProps {
  homestayId: string
  homestayTitle: string
  rooms?: Room[]
  isFavorite?: boolean
}

export function RoomSelector({ homestayId, homestayTitle, rooms = [], isFavorite = false }: RoomSelectorProps) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(rooms.length > 0 ? rooms[0] : null)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guestCount, setGuestCount] = useState(1)
  const [isFav, setIsFav] = useState(isFavorite)

  const pricePerNight = selectedRoom?.pricePerNight || 0
  const nights = checkIn && checkOut ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)) : 0
  const totalPrice = nights > 0 ? nights * pricePerNight : 0
  const serviceFee = Math.floor(totalPrice * 0.1)
  const taxes = Math.floor((totalPrice + serviceFee) * 0.1)
  const finalPrice = totalPrice + serviceFee + taxes
  
  // TODO: Replace with API call - GET /api/rooms/{roomId}/deposit-info
  const depositInfo = selectedRoom ? {
    type: selectedRoom.depositType,
    percentage: selectedRoom.depositPercentage || 30,
    amount: Math.floor(finalPrice * ((selectedRoom.depositPercentage || 30) / 100))
  } : null

  const handleBooking = () => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }

    if (!selectedRoom || !checkIn || !checkOut || nights <= 0) {
      alert('Vui lòng chọn phòng và ngày check-in, check-out hợp lệ')
      return
    }

    addToCart({
      homestayId,
      homestayTitle: `${homestayTitle} - ${selectedRoom.name}`,
      checkIn,
      checkOut,
      nights,
      totalPrice: finalPrice,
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
    <Card className="p-6 sticky top-20 space-y-6">

      {/* Date Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">Ngày Nhận Phòng</label>
        <Input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">Ngày Trả Phòng</label>
        <Input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full"
        />
      </div>

      {/* Guest Count */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">Số Khách</label>
        <Input
          type="number"
          min="1"
          value={guestCount}
          onChange={(e) => setGuestCount(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Price Breakdown */}
      {nights > 0 && (
        <div className="pt-4 border-t space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>{pricePerNight.toLocaleString('vi-VN')} × {nights} đêm</span>
            <span>{totalPrice.toLocaleString('vi-VN')} ₫</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Phí dịch vụ</span>
            <span>{serviceFee.toLocaleString('vi-VN')} ₫</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Thuế</span>
            <span>{taxes.toLocaleString('vi-VN')} ₫</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 text-lg pt-2 border-t">
            <span>Tổng</span>
            <span>{finalPrice.toLocaleString('vi-VN')} ₫</span>
          </div>
        </div>
      )}

      {/* Booking Button */}
      <Button
        onClick={handleBooking}
        className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 font-bold"
      >
        Thêm Vào Giỏ Hàng
      </Button>

      {/* Favorite Button */}
      <button
        onClick={handleFavorite}
        className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg border-2 transition-all ${
          isFav
            ? 'bg-red-50 border-red-300 text-red-600'
            : 'border-gray-300 text-gray-700 hover:border-red-300'
        }`}
      >
        <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
        <span>{isFav ? 'Đã Thích' : 'Thích'}</span>
      </button>

      {/* Info */}
      <p className="text-xs text-gray-600 text-center">Bạn sẽ không bị trừ tiền cho đến khi xác nhận đặt phòng</p>
    </Card>
  )
}
