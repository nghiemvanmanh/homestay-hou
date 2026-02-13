'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'

export interface CartItem {
  homestayId: string
  homestayTitle: string
  checkIn: string
  checkOut: string
  nights: number
  totalPrice: number
}

interface CartContextType {
  items: CartItem[]
  totalItems: number
  addToCart: (item: CartItem) => void
  removeFromCart: (homestayId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addToCart = useCallback((item: CartItem) => {
    setItems(prev => {
      // Check if item already exists
      const exists = prev.find(i => i.homestayId === item.homestayId)
      if (exists) {
        // Update existing item
        return prev.map(i =>
          i.homestayId === item.homestayId ? { ...item } : i
        )
      }
      // Add new item
      return [...prev, item]
    })
    // TODO: API call to /api/cart/add
  }, [])

  const removeFromCart = useCallback((homestayId: string) => {
    setItems(prev => prev.filter(item => item.homestayId !== homestayId))
    // TODO: API call to /api/cart/remove/${homestayId}
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    // TODO: API call to /api/cart/clear
  }, [])

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems: items.length,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
