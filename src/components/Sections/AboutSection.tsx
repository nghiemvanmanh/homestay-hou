'use client'

import React from 'react'
import { Button } from '@/components/Common/Button'

export function AboutSection() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" strokeWidth="2" />
        </svg>
      ),
      title: 'Chọn Lọc Kỹ Càng',
      description: 'Mọi homestay đều được kiểm duyệt chất lượng cao, đảm bảo tiêu chuẩn sạch sẽ',
    },
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" strokeWidth="2" />
        </svg>
      ),
      title: 'Chủ Nhà Tận Tâm',
      description: 'Tất cả chủ nhà đều được xác minh danh tính, có đánh giá từ khách hàng',
    },
    {
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 1v22m11-9H1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 1c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 16.523 2 11 6.477 1 12 1z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: 'Giá Cạnh Tranh',
      description: 'Giá cả rõ ràng, không phí ẩn. Giá tốt nhất so với các nền tảng khác',
    },
  ]

  return (
    <section className="w-full bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div className="animate-slideInLeft">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Tại Sao Chọn HomeStay?
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              HomeStay là nền tảng hàng đầu cho thuê homestay tại Việt Nam. 
              Chúng tôi kết nối những chủ nhà tận tâm với những du khách tìm kiếm 
              trải nghiệm đặc biệt, chính hãng như ở nhà riêng.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="primary" size="lg">
              Khám Phá Thêm
            </Button>
          </div>

          {/* Right Side - Image */}
          <div className="animate-slideInRight">
            <div className="relative rounded-xl overflow-hidden shadow-xl">
              <img
                src="/about-image.jpg"
                alt="Giới thiệu về HomeStay"
                className="w-full h-96 sm:h-[500px] object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10" />
              
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white rounded-lg p-6 shadow-lg">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <span className="font-semibold text-gray-900">4.8/5 (2,847 reviews)</span>
                </div>
                <p className="text-sm text-gray-600">
                  "Tuyệt vời! Những homestay lọc chọn, chủ nhà thân thiện, giá hợp lý."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
