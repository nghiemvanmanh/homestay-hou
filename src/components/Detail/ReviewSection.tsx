'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star } from 'lucide-react'

interface Review {
  id: string
  author: string
  avatar: string
  rating: number
  date: string
  content: string
}

interface ReviewSectionProps {
  homestayId: string
  currentRating: number
  totalReviews: number
}

const mockReviews: Review[] = [
  {
    id: '1',
    author: 'Nguyễn Hải',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
    rating: 5,
    date: '2024-02-01',
    content: 'Căn hộ rất đẹp, sạch sẽ và thoáng mát. Chủ nhà rất thân thiện. Sẽ quay lại!',
  },
  {
    id: '2',
    author: 'Trần Hương',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2',
    rating: 4,
    date: '2024-01-28',
    content: 'Tuyệt vời! Vị trí tốt, gần các tiện ích. Một số dụng cụ nhà bếp cần sửa chữa.',
  },
  {
    id: '3',
    author: 'Phạm Minh',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user3',
    rating: 5,
    date: '2024-01-20',
    content: 'Tuyệt vời! Mọi thứ như mô tả. Chủ nhà hỗ trợ rất tốt. Chắc chắn sẽ ở lại lần nữa.',
  },
]

export function ReviewSection({ homestayId, currentRating, totalReviews }: ReviewSectionProps) {
  const [showForm, setShowForm] = useState(false)
  const [rating, setRating] = useState(5)
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      // TODO: API call to /api/homestays/${homestayId}/reviews
      await new Promise(resolve => setTimeout(resolve, 500))
      setContent('')
      setRating(5)
      setShowForm(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold text-gray-900">{currentRating}</span>
            <span className="text-gray-600">/ 5</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(currentRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-gray-600 mb-4">{totalReviews} đánh giá</p>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-black text-white hover:bg-gray-800"
        >
          {showForm ? 'Hủy' : 'Viết Đánh Giá'}
        </Button>
      </Card>

      {/* Review Form */}
      {showForm && (
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Đánh Giá</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-8 h-8 cursor-pointer transition-colors ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300 hover:text-yellow-400'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Nhận Xét</label>
              <Textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Chia sẻ trải nghiệm của bạn..."
                className="min-h-32"
                disabled={isSubmitting}
              />
            </div>

            <Button
              type="submit"
              disabled={!content.trim() || isSubmitting}
              className="bg-black text-white hover:bg-gray-800"
            >
              {isSubmitting ? 'Đang gửi...' : 'Gửi Đánh Giá'}
            </Button>
          </form>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900">Đánh Giá Gần Đây</h3>
        {mockReviews.map(review => (
          <Card key={review.id} className="p-6">
            <div className="flex items-start gap-4 mb-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={review.avatar} alt={review.author} />
                <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-gray-900">{review.author}</h4>
                  <span className="text-sm text-gray-600">
                    {new Date(review.date).toLocaleDateString('vi-VN')}
                  </span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700">{review.content}</p>
          </Card>
        ))}
      </div>

      {/* TODO: API call to /api/homestays/${homestayId}/reviews for more reviews */}
    </div>
  )
}
