'use client'

import React, { useState } from 'react'
import { Homestay, Room } from '@/types/homestay'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { GoogleMap } from './GoogleMap'

interface InfoTabsProps {
  homestay: Homestay
}

export function InfoTabs({ homestay }: InfoTabsProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(
    homestay.rooms && homestay.rooms.length > 0 ? homestay.rooms[0] : null
  )

  return (
    <div className="space-y-6">
      <Tabs defaultValue="rooms" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="rooms">Chọn Phòng</TabsTrigger>
          <TabsTrigger value="overview">Tổng Quan</TabsTrigger>
          <TabsTrigger value="location">Vị Trí</TabsTrigger>
          <TabsTrigger value="amenities">Tiện Nghi</TabsTrigger>
          <TabsTrigger value="host">Chủ Nhà</TabsTrigger>
        </TabsList>

        {/* Rooms Tab - Chọn Phòng */}
        <TabsContent value="rooms" className="space-y-6">
          {homestay.rooms && homestay.rooms.length > 0 ? (
            <div className="space-y-4">
              {homestay.rooms.map((room) => (
                <Card key={room.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900">{room.name}</h4>
                      <p className="text-gray-600 text-sm mt-2">{room.description}</p>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm text-gray-700 mt-4">
                        <div>🛏️ {room.bedrooms} phòng ngủ</div>
                        <div>🚿 {room.bathrooms} phòng tắm</div>
                        <div>👥 Tối đa {room.maxGuests} khách</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-gray-900">
                        {room.pricePerNight.toLocaleString('vi-VN')}
                      </p>
                      <p className="text-gray-600 text-sm">₫/đêm</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-3">
                    {/* Deposit Badge */}
                    <div>
                      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                        room.depositType === 'none' 
                          ? 'bg-green-100 text-green-800' 
                          : room.depositType === 'deposit'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {room.depositType === 'none' 
                          ? 'Không cần cọc - Thanh toán khi nhận phòng' 
                          : room.depositType === 'deposit'
                          ? `Cọc ${room.depositPercentage || 30}% - ${((room.pricePerNight * 5) * ((room.depositPercentage || 30) / 100)).toLocaleString('vi-VN')} ₫ (5 đêm)`
                          : `Trả trước ${room.depositPercentage || 30}% - ${((room.pricePerNight * 5) * ((room.depositPercentage || 30) / 100)).toLocaleString('vi-VN')} ₫ (5 đêm)`}
                      </span>
                    </div>

                    {/* Amenities */}
                    <div>
                      <p className="text-sm font-semibold text-gray-900 mb-2">Tiện nghi:</p>
                      <div className="flex flex-wrap gap-2">
                        {room.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Book Button */}
                    {/* TODO: API call to /api/bookings/create - Navigate to checkout with this room selected */}
                    <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-900 transition-colors font-semibold mt-4">
                      Đặt Phòng Này
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-6">
              <p className="text-gray-600">Không có phòng nào</p>
            </Card>
          )}
        </TabsContent>

        {/* Location Tab */}
        <TabsContent value="location" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Vị Trí Homestay</h3>
            <p className="text-gray-700 mb-4">{homestay.location}</p>
            <GoogleMap 
              latitude={homestay.latitude || 10.8231}
              longitude={homestay.longitude || 106.7662}
              title={homestay.title}
              address={homestay.location}
            />
          </Card>
        </TabsContent>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Về Homestay Này</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              {homestay.fullDescription || homestay.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t">
              <div className="text-center">
                <div className="text-3xl mb-2">🛏️</div>
                <p className="text-gray-600 text-sm">Phòng Ngủ</p>
                <p className="text-2xl font-bold text-gray-900">{homestay.bedrooms}</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🚿</div>
                <p className="text-gray-600 text-sm">Phòng Tắm</p>
                <p className="text-2xl font-bold text-gray-900">{homestay.bathrooms}</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">👥</div>
                <p className="text-gray-600 text-sm">Khách Tối Đa</p>
                <p className="text-2xl font-bold text-gray-900">{homestay.maxGuests}</p>
              </div>
            </div>
          </Card>
        </TabsContent>



        {/* Amenities Tab */}
        <TabsContent value="amenities">
          <Card className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Tiện Nghi Chung</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {homestay.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2">
                  <span className="text-xl">✓</span>
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>

            {selectedRoom && (
              <>
                <h3 className="text-lg font-bold text-gray-900 mb-4 mt-6">Tiện Nghi của "{selectedRoom.name}"</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedRoom.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <span className="text-xl">✓</span>
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>
        </TabsContent>

        {/* Host Tab */}
        <TabsContent value="host">
          {homestay.host ? (
            <Card className="p-6">
              <div className="flex items-start gap-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={homestay.host.avatar} alt={homestay.host.name} />
                  <AvatarFallback>{homestay.host.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{homestay.host.name}</h3>
                  <div className="mb-4">
                    <p className="text-lg font-semibold text-gray-900">★ {homestay.host.rating} đánh giá</p>
                    {homestay.host.responseTime && (
                      <p className="text-gray-600 mt-2">Phản hồi trong {homestay.host.responseTime}</p>
                    )}
                  </div>
                  <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                    Liên Hệ Chủ Nhà
                  </button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-6">
              <p className="text-gray-600">Không có thông tin chủ nhà</p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
