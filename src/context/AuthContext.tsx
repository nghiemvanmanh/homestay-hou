'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, LoginCredentials, RegisterCredentials, AuthContextType } from '@/types/auth'
import { mockUsersWithPassword } from '@/data/mockUsers'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('auth_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse stored user:', error)
        localStorage.removeItem('auth_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true)
    try {
      // TODO: Replace with API call to /api/auth/login
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))

      const foundUser = mockUsersWithPassword.find(u => u.email === credentials.email)
      
      if (!foundUser || foundUser.password !== credentials.password) {
        throw new Error('Email hoặc mật khẩu không đúng')
      }

      const loggedInUser: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        phone: foundUser.phone,
        address: foundUser.address,
        avatar: foundUser.avatar,
        createdAt: foundUser.createdAt,
        role: foundUser.role,
      }

      setUser(loggedInUser)
      localStorage.setItem('auth_user', JSON.stringify(loggedInUser))
      localStorage.setItem('auth_token', `token_${loggedInUser.id}_${Date.now()}`)
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (credentials: RegisterCredentials) => {
    setIsLoading(true)
    try {
      // TODO: Replace with API call to /api/auth/register
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))

      if (credentials.password !== credentials.passwordConfirm) {
        throw new Error('Mật khẩu không trùng khớp')
      }

      const existingUser = mockUsersWithPassword.find(u => u.email === credentials.email)
      if (existingUser) {
        throw new Error('Email đã được đăng ký')
      }

      const newUser: User = {
        id: String(Date.now()),
        email: credentials.email,
        name: credentials.name,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${credentials.email}`,
        createdAt: new Date(),
        role: 'user',
      }

      setUser(newUser)
      localStorage.setItem('auth_user', JSON.stringify(newUser))
      localStorage.setItem('auth_token', `token_${newUser.id}_${Date.now()}`)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
    localStorage.removeItem('auth_token')
    // TODO: Call API to /api/auth/logout on server
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user) throw new Error('User not logged in')
    
    setIsLoading(true)
    try {
      // TODO: Replace with API call to /api/users/${user.id}
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))

      const updatedUser = { ...user, ...data }
      setUser(updatedUser)
      localStorage.setItem('auth_user', JSON.stringify(updatedUser))
    } finally {
      setIsLoading(false)
    }
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
