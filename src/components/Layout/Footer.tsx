'use client'

import React from 'react'
import { Button } from '@/components/Common/Button'

export function Footer() {
  const socialLinks = [
    { icon: 'facebook', label: 'Facebook', href: '#' },
    { icon: 'instagram', label: 'Instagram', href: '#' },
    { icon: 'twitter', label: 'Twitter', href: '#' },
    { icon: 'linkedin', label: 'LinkedIn', href: '#' },
  ]

  const footerSections = [
    {
      title: 'Về Chúng Tôi',
      links: [
        { label: 'Giới Thiệu', href: '#' },
        { label: 'Tuyển Dụng', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Liên Hệ', href: '#' },
      ],
    },
    {
      title: 'Hỗ Trợ',
      links: [
        { label: 'Trung Tâm Trợ Giúp', href: '#' },
        { label: 'Hướng Dẫn', href: '#' },
        { label: 'Câu Hỏi Thường Gặp', href: '#' },
        { label: 'Liên Hệ Hỗ Trợ', href: '#' },
      ],
    },
    {
      title: 'Chính Sách',
      links: [
        { label: 'Điều Khoản Sử Dụng', href: '#' },
        { label: 'Chính Sách Bảo Mật', href: '#' },
        { label: 'Chính Sách Hoàn Hủy', href: '#' },
        { label: 'Cookie Settings', href: '#' },
      ],
    },
  ]

  return (
    <footer className="bg-black text-white">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-3">Nhận Tin Tức Mới Nhất</h3>
              <p className="text-gray-400">
                Đăng ký để nhận các ưu đãi độc quyền và cập nhật mới nhất từ HomeStay
              </p>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-900 border border-gray-800 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button variant="primary" size="md">
                Đăng Ký
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-black font-bold">
                H
              </div>
              <span className="text-xl font-bold">HomeStay</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Nền tảng hàng đầu cho thuê homestay tại Việt Nam. Kết nối chủ nhà với du khách tìm kiếm trải nghiệm thật.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gray-800 transition-colors"
                  aria-label={social.label}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    {social.icon === 'facebook' && (
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4V9.333C12 8.622 12.255 8 13.122 8H16V4.333C15.313 4.253 14.618 4.208 13.918 4.208c-3.766 0-6.082 2.296-6.082 6.508V8z" />
                    )}
                    {social.icon === 'instagram' && (
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                    )}
                    {social.icon === 'twitter' && (
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7a10.6 10.6 0 01-9-5.5z" />
                    )}
                    {social.icon === 'linkedin' && (
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; 2024 HomeStay. Tất cả các quyền được bảo lưu.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Điều Khoản</a>
            <a href="#" className="hover:text-white transition-colors">Bảo Mật</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
