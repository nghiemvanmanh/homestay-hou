'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import { Homestay, SearchFilters } from '@/types/homestay'
import { mockHomestays } from '@/data/mockHomestays'

interface HomestayContextType {
  homestays: Homestay[]
  favorites: string[]
  filters: SearchFilters
  toggleFavorite: (id: string) => void
  setFilters: (filters: SearchFilters) => void
  clearFilters: () => void
}

const HomestayContext = createContext<HomestayContextType | undefined>(undefined)

export function HomestayProvider({ children }: { children: React.ReactNode }) {
  const [homestays] = useState<Homestay[]>(mockHomestays)
  const [favorites, setFavorites] = useState<string[]>([])
  const [filters, setFiltersState] = useState<SearchFilters>({})

  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    )
    // TODO: API call to /api/users/favorites/${id}
  }, [])

  const setFilters = useCallback((newFilters: SearchFilters) => {
    setFiltersState(newFilters)
  }, [])

  const clearFilters = useCallback(() => {
    setFiltersState({})
  }, [])

  return (
    <HomestayContext.Provider
      value={{
        homestays,
        favorites,
        filters,
        toggleFavorite,
        setFilters,
        clearFilters,
      }}
    >
      {children}
    </HomestayContext.Provider>
  )
}

export function useHomestay() {
  const context = useContext(HomestayContext)
  if (!context) {
    throw new Error('useHomestay must be used within HomestayProvider')
  }
  return context
}
