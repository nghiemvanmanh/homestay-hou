'use client'

import React from 'react'

export function ProcessSection() {
  const steps = [
    {
      number: 1,
      title: 'Tìm Kiếm',
      description: 'Nhập địa điểm, ngày tháng và lọc theo nhu cầu của bạn',
      icon: '🔍',
    },
    {
      number: 2,
      title: 'So Sánh',
      description: 'Xem chi tiết, hình ảnh, giá và đánh giá của các homestay',
      icon: '📊',
    },
    {
      number: 3,
      title: 'Đặt Phòng',
      description: 'Chọn phòng, ngày tháng và tiến hành thanh toán',
      icon: '📅',
    },
    {
      number: 4,
      title: 'Nhận Phòng',
      description: 'Nhận khóa hoặc hướng dẫn từ chủ nhà, tận hưởng kỳ nghỉ',
      icon: '🔑',
    },
  ]

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Quy Trình Đơn Giản
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chỉ 4 bước dễ dàng để bạn tìm được chỗ ở tuyệt vời
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-black via-black to-transparent"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                {/* Step Circle */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center font-bold text-2xl">
                      {step.number}
                    </div>
                    <div className="text-5xl absolute -top-2 -right-4">{step.icon}</div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Sẵn sàng bắt đầu cuộc phiêu lưu của bạn?
          </p>
          <button className="inline-block px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-semibold text-lg">
            Tìm Homestay Ngay
          </button>
        </div>
      </div>
    </section>
  )
}
