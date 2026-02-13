'use client'

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/Layout/Header'
import { Footer } from '@/components/Layout/Footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/Common/Button'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import { Trash2, ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const router = useRouter()
  const { items, removeFromCart, clearCart } = useCart()
  const { isAuthenticated } = useAuth()

  const totalPrice = items.reduce((sum, item) => sum + item.totalPrice, 0)

  const handleCheckout = () => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }
    // TODO: API call to /api/bookings/create
    alert('Chuyển đến trang thanh toán')
  }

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
          <h1 className="text-4xl font-bold text-gray-900">Giỏ Hàng</h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="mb-4">
              <svg className="w-24 h-24 text-gray-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m10-9l2 9m-11 0a1 1 0 11-2 0 1 1 0 012 0m12 0a1 1 0 11-2 0 1 1 0 012 0"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Giỏ Hàng Trống</h2>
            <p className="text-gray-600 mb-6">Bạn chưa thêm homestay nào vào giỏ</p>
            <Button
              onClick={() => router.push('/listings')}
              className="bg-black text-white hover:bg-gray-800"
            >
              Khám Phá Homestay
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map(item => (
                <Card key={item.homestayId} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.homestayTitle}</h3>
                      <p className="text-sm text-gray-600">
                        {item.checkIn} đến {item.checkOut} ({item.nights} đêm)
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.homestayId)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                      aria-label="Xóa khỏi giỏ"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <span className="text-gray-600">Tổng giá:</span>
                    <span className="text-2xl font-bold text-gray-900">
                      {new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND',
                        minimumFractionDigits: 0,
                      }).format(item.totalPrice)}
                    </span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Tóm Tắt Đơn</h2>
                <div className="space-y-4 mb-6 border-b border-gray-200 pb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Số lượng phòng:</span>
                    <span className="font-semibold">{items.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tổng đêm:</span>
                    <span className="font-semibold">{items.reduce((sum, item) => sum + item.nights, 0)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6 pt-4">
                  <span className="text-lg font-semibold text-gray-900">Tổng cộng:</span>
                  <span className="text-3xl font-bold text-gray-900">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND',
                      minimumFractionDigits: 0,
                    }).format(totalPrice)}
                  </span>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full bg-black text-white hover:bg-gray-800 mb-3"
                >
                  Thanh Toán
                </Button>

                <button
                  onClick={() => clearCart()}
                  className="w-full px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Xóa Tất Cả
                </button>

                <Button
                  onClick={() => router.push('/listings')}
                  variant="ghost"
                  className="w-full mt-3"
                >
                  Tiếp Tục Mua Sắm
                </Button>
              </Card>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
