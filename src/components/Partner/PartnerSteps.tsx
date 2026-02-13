'use client'

import React from 'react'
import { usePartner } from '@/context/PartnerContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { PartnerRegistration } from '@/types/partner'

const AMENITIES = [
  'Wifi', 'TV', 'Máy giặt', 'Bếp', 'Điều hòa', 'Hồ bơi',
  'Gym', 'Parking', 'Tầm nhìn', 'Balcony', 'Nước nóng'
]

export function Step1BasicInfo() {
  const { formData, setFormData } = usePartner()

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Thông Tin Cơ Bản</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tên Đầy Đủ</label>
        <Input
          value={formData.fullName || ''}
          onChange={e => setFormData({ fullName: e.target.value })}
          placeholder="Nguyễn Văn A"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <Input
            type="email"
            value={formData.email || ''}
            onChange={e => setFormData({ email: e.target.value })}
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Số Điện Thoại</label>
          <Input
            value={formData.phone || ''}
            onChange={e => setFormData({ phone: e.target.value })}
            placeholder="0912345678"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Địa Chỉ</label>
        <Input
          value={formData.address || ''}
          onChange={e => setFormData({ address: e.target.value })}
          placeholder="123 Đường A, Quận B, Thành Phố C"
        />
      </div>
    </Card>
  )
}

export function Step2IDInfo() {
  const { formData, setFormData } = usePartner()

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Thông Tin CCCD</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Số CCCD / CMND</label>
        <Input
          value={formData.idNumber || ''}
          onChange={e => setFormData({ idNumber: e.target.value })}
          placeholder="123456789"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ngày Cấp</label>
          <Input
            type="date"
            value={formData.idIssuedDate || ''}
            onChange={e => setFormData({ idIssuedDate: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nơi Cấp</label>
          <Input
            value={formData.idIssuedPlace || ''}
            onChange={e => setFormData({ idIssuedPlace: e.target.value })}
            placeholder="TP.HCM"
          />
        </div>
      </div>
    </Card>
  )
}

export function Step3BankInfo() {
  const { formData, setFormData } = usePartner()

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Thông Tin Ngân Hàng</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tên Ngân Hàng</label>
        <Input
          value={formData.bankName || ''}
          onChange={e => setFormData({ bankName: e.target.value })}
          placeholder="Vietcombank, Techcombank, etc"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Số Tài Khoản</label>
        <Input
          value={formData.bankAccountNumber || ''}
          onChange={e => setFormData({ bankAccountNumber: e.target.value })}
          placeholder="1234567890"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tên Chủ Tài Khoản</label>
        <Input
          value={formData.bankAccountHolder || ''}
          onChange={e => setFormData({ bankAccountHolder: e.target.value })}
          placeholder="Nguyễn Văn A"
        />
      </div>
    </Card>
  )
}

export function Step4PropertyInfo() {
  const { formData, setFormData } = usePartner()

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Thông Tin Phòng</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tên Phòng</label>
        <Input
          value={formData.propertyName || ''}
          onChange={e => setFormData({ propertyName: e.target.value })}
          placeholder="Villa Sang Trọng Hà Nội"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Mô Tả</label>
        <Textarea
          value={formData.propertyDescription || ''}
          onChange={e => setFormData({ propertyDescription: e.target.value })}
          placeholder="Mô tả chi tiết về phòng của bạn..."
          className="min-h-32"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Địa Chỉ Chi Tiết</label>
        <Input
          value={formData.propertyLocation || ''}
          onChange={e => setFormData({ propertyLocation: e.target.value })}
          placeholder="123 Hoàng Cầu, Hà Nội"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Loại Phòng</label>
        <Select value={formData.propertyType || 'apartment'} onValueChange={value => setFormData({ propertyType: value as any })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apartment">Apartment</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
            <SelectItem value="house">Nhà Phố</SelectItem>
            <SelectItem value="resort">Resort</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phòng Ngủ</label>
          <Input
            type="number"
            min="1"
            value={formData.bedrooms || 1}
            onChange={e => setFormData({ bedrooms: parseInt(e.target.value) })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phòng Tắm</label>
          <Input
            type="number"
            min="1"
            value={formData.bathrooms || 1}
            onChange={e => setFormData({ bathrooms: parseInt(e.target.value) })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Khách</label>
          <Input
            type="number"
            min="1"
            value={formData.maxGuests || 2}
            onChange={e => setFormData({ maxGuests: parseInt(e.target.value) })}
          />
        </div>
      </div>
    </Card>
  )
}

export function Step5AmenitiesAndImages() {
  const { formData, setFormData } = usePartner()

  const handleAmenityToggle = (amenity: string) => {
    const current = formData.amenities || []
    const updated = current.includes(amenity)
      ? current.filter(a => a !== amenity)
      : [...current, amenity]
    setFormData({ amenities: updated })
  }

  return (
    <Card className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tiện Nghi</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {AMENITIES.map(amenity => (
            <label key={amenity} className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={(formData.amenities || []).includes(amenity)}
                onCheckedChange={() => handleAmenityToggle(amenity)}
              />
              <span className="text-sm text-gray-700">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Ảnh Phòng</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <div className="text-4xl mb-2">📸</div>
          <p className="text-gray-600 mb-2">Kéo thả ảnh hoặc click để chọn</p>
          <p className="text-sm text-gray-500">Tối đa 10 ảnh, mỗi ảnh tối đa 5MB</p>
          <input type="file" multiple accept="image/*" className="hidden" />
          {/* TODO: Implement file upload with preview */}
        </div>
      </div>
    </Card>
  )
}

export function Step6Pricing() {
  const { formData, setFormData } = usePartner()

  return (
    <Card className="p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Giá & Chính Sách</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Giá Mỗi Đêm (VNĐ)</label>
          <Input
            type="number"
            value={formData.pricePerNight || 0}
            onChange={e => setFormData({ pricePerNight: parseInt(e.target.value) })}
            placeholder="1000000"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phí Dịch Vụ (VNĐ)</label>
          <Input
            type="number"
            value={formData.serviceFee || 0}
            onChange={e => setFormData({ serviceFee: parseInt(e.target.value) })}
            placeholder="0"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Chính Sách Hủy Phòng</label>
        <Select value={formData.cancellationPolicy || 'moderate'} onValueChange={value => setFormData({ cancellationPolicy: value as any })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="flexible">Linh Hoạt - Hoàn lại 100% trước 24h</SelectItem>
            <SelectItem value="moderate">Trung Bình - Hoàn lại 50% trước 7 ngày</SelectItem>
            <SelectItem value="strict">Nghiêm Ngặt - Hoàn lại 50% trước 14 ngày</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Card>
  )
}
