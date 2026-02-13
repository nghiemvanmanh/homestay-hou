'use client'

import React from 'react'
import { Button } from '@/components/Common/Button'

export function FeaturesSection() {
  const features = [
    {
      icon: '🏠',
      title: 'Đa Dạng Loại Chỗ Ở',
      description: 'Từ phòng studio, villa, biệt thự đến resort - lựa chọn vô hạn cho mọi nhu cầu',
    },
    {
      icon: '💰',
      title: 'Giá Linh Hoạt',
      description: 'Các phòng khác nhau với các mức giá khác nhau, phù hợp mọi ngân sách',
    },
    {
      icon: '📸',
      title: 'Hình Ảnh Thực Tế',
      description: 'Tất cả hình ảnh được xác minh và cập nhật thường xuyên, không sai lệch',
    },
    {
      icon: '⚡',
      title: 'Đặt Phòng Nhanh',
      description: 'Quy trình đặt phòng đơn giản, nhanh chóng, chỉ cần vài click',
    },
    {
      icon: '🛡️',
      title: 'An Toàn Giao Dịch',
      description: 'Thanh toán bảo mật, bảo vệ quyền lợi khách hàng và chủ nhà',
    },
    {
      icon: '📞',
      title: 'Hỗ Trợ 24/7',
      description: 'Đội ngũ chăm sóc khách hàng sẵn sàng giúp đỡ mọi lúc',
    },
  ]

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Những Tính Năng Nổi Bật
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            HomeStay cung cấp tất cả những gì bạn cần để tìm và đặt phòng lý tưởng
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="primary" size="lg">
            Khám Phá Tất Cả Tính Năng
          </Button>
        </div>
      </div>
    </section>
  )
}
