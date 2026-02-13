'use client'

import React, { useState } from 'react'
import { SearchFilters } from '@/types/homestay'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChevronDown, X } from 'lucide-react'

const REGIONS = ['Hà Nội', 'TP.HCM', 'Đà Lạt', 'Nha Trang', 'Hội An', 'Sapa', 'Phú Quốc']

const AMENITIES = [
  'Wifi',
  'TV',
  'Máy giặt',
  'Bếp',
  'Điều hòa',
  'Hồ bơi',
  'Gym',
  'Parking',
  'Tầm nhìn hải cảng',
  'Balcony',
  'Máy lạnh',
  'Nước nóng',
]

interface AdvancedFilterProps {
  filters: SearchFilters
  onFilterChange: (filters: SearchFilters) => void
}

export function AdvancedFilter({ filters, onFilterChange }: AdvancedFilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [tempFilters, setTempFilters] = useState<SearchFilters>(filters)

  const handlePriceChange = (value: number[]) => {
    setTempFilters(prev => ({
      ...prev,
      minPrice: value[0],
      maxPrice: value[1],
    }))
  }

  const handleAmenityToggle = (amenity: string) => {
    setTempFilters(prev => {
      const current = prev.amenities || []
      const updated = current.includes(amenity)
        ? current.filter(a => a !== amenity)
        : [...current, amenity]
      return {
        ...prev,
        amenities: updated.length > 0 ? updated : undefined,
      }
    })
  }

  const handleApplyFilters = () => {
    onFilterChange(tempFilters)
    setIsOpen(false)
  }

  const handleResetFilters = () => {
    const emptyFilters: SearchFilters = {}
    setTempFilters(emptyFilters)
    onFilterChange(emptyFilters)
    setIsOpen(false)
  }

  const hasActiveFilters = Object.values(tempFilters).some(
    v => v !== undefined && v !== null && (typeof v === 'string' ? v.trim() : true)
  )

  return (
    <div className="space-y-4">
      {/* Filter Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
        <span className="font-medium">Bộ Lọc Nâng Cao</span>
        {hasActiveFilters && (
          <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
            {Object.values(tempFilters).filter(v => v !== undefined && v !== null).length}
          </span>
        )}
        <ChevronDown
          className={`w-4 h-4 ml-auto transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Filter Panel */}
      {isOpen && (
        <Card className="p-6 space-y-6">
          {/* Region Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Khu Vực</label>
            <div className="grid grid-cols-2 gap-2">
              {REGIONS.map(region => (
                <label key={region} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={tempFilters.region === region}
                    onCheckedChange={() => {
                      setTempFilters(prev => ({
                        ...prev,
                        region: prev.region === region ? undefined : region,
                      }))
                    }}
                  />
                  <span className="text-sm text-gray-700">{region}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Giá Mỗi Đêm: {tempFilters.minPrice || 0} - {tempFilters.maxPrice || 10000000} VNĐ
            </label>
            <Slider
              value={[tempFilters.minPrice || 0, tempFilters.maxPrice || 10000000]}
              onValueChange={handlePriceChange}
              min={0}
              max={10000000}
              step={100000}
              className="w-full"
            />
          </div>

          {/* Bedrooms */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Số Phòng Ngủ</label>
            <Select
              value={tempFilters.bedrooms?.toString() || ''}
              onValueChange={value => {
                setTempFilters(prev => ({
                  ...prev,
                  bedrooms: value ? parseInt(value) : undefined,
                }))
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn số phòng ngủ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Tất cả</SelectItem>
                <SelectItem value="1">1 phòng</SelectItem>
                <SelectItem value="2">2 phòng</SelectItem>
                <SelectItem value="3">3 phòng</SelectItem>
                <SelectItem value="4">4+ phòng</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bathrooms */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Số Phòng Tắm</label>
            <Select
              value={tempFilters.bathrooms?.toString() || ''}
              onValueChange={value => {
                setTempFilters(prev => ({
                  ...prev,
                  bathrooms: value ? parseInt(value) : undefined,
                }))
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn số phòng tắm" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Tất cả</SelectItem>
                <SelectItem value="1">1 phòng</SelectItem>
                <SelectItem value="2">2 phòng</SelectItem>
                <SelectItem value="3">3+ phòng</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Guest Count */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Số Khách Tối Đa</label>
            <Select
              value={tempFilters.guests?.toString() || ''}
              onValueChange={value => {
                setTempFilters(prev => ({
                  ...prev,
                  guests: value ? parseInt(value) : undefined,
                }))
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn số khách" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Tất cả</SelectItem>
                <SelectItem value="2">2 khách</SelectItem>
                <SelectItem value="4">4 khách</SelectItem>
                <SelectItem value="6">6 khách</SelectItem>
                <SelectItem value="8">8 khách</SelectItem>
                <SelectItem value="10">10+ khách</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Tiện Nghi</label>
            <div className="grid grid-cols-2 gap-3">
              {AMENITIES.map(amenity => (
                <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={(tempFilters.amenities || []).includes(amenity)}
                    onCheckedChange={() => handleAmenityToggle(amenity)}
                  />
                  <span className="text-sm text-gray-700">{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">Đánh Giá Tối Thiểu</label>
            <Select
              value={tempFilters.rating?.toString() || ''}
              onValueChange={value => {
                setTempFilters(prev => ({
                  ...prev,
                  rating: value ? parseFloat(value) : undefined,
                }))
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Chọn đánh giá" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Tất cả</SelectItem>
                <SelectItem value="4">4+ sao</SelectItem>
                <SelectItem value="4.5">4.5+ sao</SelectItem>
                <SelectItem value="5">5 sao</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-4 border-t border-gray-200">
            <Button
              onClick={handleApplyFilters}
              className="flex-1 bg-black text-white hover:bg-gray-800"
            >
              Áp Dụng Bộ Lọc
            </Button>
            <Button
              onClick={handleResetFilters}
              variant="outline"
              className="flex-1 border-gray-300"
            >
              Xóa Bộ Lọc
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
