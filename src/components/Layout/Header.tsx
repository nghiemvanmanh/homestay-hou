'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/Common/Button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { LogOut, User, Home, Heart, ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/CartContext'

export function Header() {
  const router = useRouter()
  const { user, logout, isAuthenticated } = useAuth()
  const { totalItems } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'Trang Chủ', href: '/' },
    { label: 'Danh Sách', href: '/listings' },
    { label: 'Giới Thiệu', href: '#about' },
    { label: 'Đánh Giá', href: '#testimonials' },
  ]

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleBecomePartner = () => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }
    router.push('/become-partner')
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold">
              H
            </div>
            <span className="text-xl font-bold text-gray-900 hidden sm:block">HomeStay</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-black transition-colors text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:block"
              onClick={handleBecomePartner}
            >
              Trở Thành Đối Tác
            </Button>

            {/* Wishlist Icon */}
            <button
              onClick={() => router.push('/wishlist')}
              className="relative p-2 text-gray-700 hover:text-red-500 transition-colors hidden sm:block"
              aria-label="Mục yêu thích"
            >
              <Heart className="w-5 h-5" />
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => router.push('/cart')}
              className="relative p-2 text-gray-700 hover:text-black transition-colors"
              aria-label="Giỏ hàng"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>

            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-full transition-colors">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2 cursor-pointer">
                      <User className="w-4 h-4" />
                      <span>Hồ Sơ Cá Nhân</span>
                    </Link>
                  </DropdownMenuItem>
                  {user.role === 'partner' && (
                    <DropdownMenuItem asChild>
                      <Link href="/partner/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <Home className="w-4 h-4" />
                        <span>Dashboard Đối Tác</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 cursor-pointer text-red-600">
                    <LogOut className="w-4 h-4" />
                    <span>Đăng Xuất</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden sm:block"
                  onClick={() => router.push('/auth/login')}
                >
                  Đăng Nhập
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => router.push('/auth/register')}
                >
                  Đăng Ký
                </Button>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-gray-700 hover:text-black text-sm font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-200 space-y-2">
              {isAuthenticated ? (
                <>
                  <Button asChild variant="ghost" size="sm" fullWidth className="justify-start">
                    <Link href="/profile">Hồ Sơ Cá Nhân</Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    fullWidth
                    className="justify-start text-red-600"
                    onClick={handleLogout}
                  >
                    Đăng Xuất
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    fullWidth
                    asChild
                    className="justify-start"
                  >
                    <Link href="/auth/login">Đăng Nhập</Link>
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    asChild
                  >
                    <Link href="/auth/register">Đăng Ký</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
