'use client'

import React, { useState } from 'react'
import { Input } from '@/components/Common/Input'
import { Button } from '@/components/Common/Button'
import { useHomestay } from '@/context/HomestayContext'
import { SearchFilters } from '@/types/homestay'

interface SearchFormProps {
  onSearch?: (filters: SearchFilters) => void
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const { setFilters } = useHomestay()
  const [formData, setFormData] = useState<SearchFilters>({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: undefined,
  })

  const handleChange = (field: keyof SearchFilters, value: string | number | undefined) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFilters(formData)
    onSearch?.(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        <Input
          placeholder="Địa điểm"
          value={formData.location || ''}
          onChange={(e) => handleChange('location', e.target.value)}
          icon={
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          }
        />

        <Input
          type="date"
          placeholder="Ngày đến"
          value={formData.checkIn || ''}
          onChange={(e) => handleChange('checkIn', e.target.value)}
        />

        <Input
          type="date"
          placeholder="Ngày đi"
          value={formData.checkOut || ''}
          onChange={(e) => handleChange('checkOut', e.target.value)}
        />

        <Input
          type="number"
          placeholder="Số khách"
          min="1"
          value={formData.guests || ''}
          onChange={(e) => handleChange('guests', e.target.value ? parseInt(e.target.value) : undefined)}
          icon={
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          }
        />

        <Button type="submit" variant="primary" size="md" fullWidth>
          Tìm kiếm
        </Button>
      </div>
    </form>
  )
}
