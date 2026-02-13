'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const { register, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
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

    // Validation
    if (!formData.name.trim()) {
      setError('Vui lòng nhập tên đầy đủ')
      return
    }

    if (!formData.email.trim()) {
      setError('Vui lòng nhập email')
      return
    }

    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }

    if (formData.password !== formData.passwordConfirm) {
      setError('Mật khẩu không trùng khớp')
      return
    }

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        passwordConfirm: formData.passwordConfirm,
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
        <CardTitle className="text-2xl text-center">Đăng Ký</CardTitle>
        <CardDescription className="text-center">
          Tạo tài khoản HomeStay của bạn ngay hôm nay
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="flex items-gap gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Tên đầy đủ</label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nguyễn Văn A"
              disabled={isLoading}
              className="h-10"
            />
          </div>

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
            <p className="text-xs text-gray-500">Tối thiểu 6 ký tự</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Xác nhận mật khẩu</label>
            <Input
              type="password"
              name="passwordConfirm"
              value={formData.passwordConfirm}
              onChange={handleChange}
              placeholder="••••••••"
              disabled={isLoading}
              className="h-10"
            />
          </div>

          <div className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="rounded w-4 h-4 mt-0.5" />
            <span className="text-gray-700">
              Tôi đồng ý với{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">
                Điều khoản dịch vụ
              </a>{' '}
              và{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">
                Chính sách bảo mật
              </a>
            </span>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-10 bg-black text-white hover:bg-gray-800"
          >
            {isLoading ? 'Đang xử lý...' : 'Đăng Ký'}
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
          Đăng ký với Google
        </Button>

        <p className="text-center text-sm text-gray-600">
          Đã có tài khoản?{' '}
          <Link
            href="/auth/login"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Đăng nhập
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
