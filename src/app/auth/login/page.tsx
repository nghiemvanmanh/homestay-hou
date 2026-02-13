'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    email: 'user@example.com',
    password: 'password123',
  })
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      await login({
        email: formData.email,
        password: formData.password,
      })
      router.push('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi')
    }
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="space-y-2">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xl">
            H
          </div>
        </div>
        <CardTitle className="text-2xl text-center">Đăng Nhập</CardTitle>
        <CardDescription className="text-center">
          Chào mừng bạn quay lại HomeStay
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="flex items-gap gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              disabled={isLoading}
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Mật Khẩu</label>
            <Input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              disabled={isLoading}
              className="h-10"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded w-4 h-4" />
              <span className="text-gray-700">Ghi nhớ tôi</span>
            </label>
            <a href="#" className="text-blue-600 hover:text-blue-700">
              Quên mật khẩu?
            </a>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-10 bg-black text-white hover:bg-gray-800"
          >
            {isLoading ? 'Đang xử lý...' : 'Đăng Nhập'}
          </Button>
        </form>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Hoặc</span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full h-10 border-gray-300"
          disabled={isLoading}
        >
          Đăng nhập với Google
        </Button>

        <p className="text-center text-sm text-gray-600">
          Chưa có tài khoản?{' '}
          <Link
            href="/auth/register"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Đăng ký ngay
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
