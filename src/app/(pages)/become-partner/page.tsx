'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { usePartner } from '@/context/PartnerContext'
import { Header } from '@/components/Layout/Header'
import { Footer } from '@/components/Layout/Footer'
import { StepIndicator } from '@/components/Partner/StepIndicator'
import {
  Step1BasicInfo,
  Step2IDInfo,
  Step3BankInfo,
  Step4PropertyInfo,
  Step5AmenitiesAndImages,
  Step6Pricing,
} from '@/components/Partner/PartnerSteps'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'

const STEPS = [
  'Thông Tin',
  'CCCD',
  'Ngân Hàng',
  'Phòng',
  'Tiện Nghi',
  'Giá',
]

export default function BecomePartnerPage() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const { currentStep, setCurrentStep, formData, submitRegistration, isLoading } = usePartner()

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, authLoading, router])

  if (authLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
            <div className="h-96 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async () => {
    const requiredFields = [
      'fullName',
      'email',
      'phone',
      'address',
      'idNumber',
      'idIssuedDate',
      'idIssuedPlace',
      'bankName',
      'bankAccountNumber',
      'bankAccountHolder',
      'propertyName',
      'propertyDescription',
      'propertyLocation',
      'propertyType',
      'bedrooms',
      'bathrooms',
      'maxGuests',
      'amenities',
      'pricePerNight',
      'cancellationPolicy',
    ]

    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData])

    if (missingFields.length > 0) {
      alert(`Vui lòng điền đầy đủ thông tin: ${missingFields.join(', ')}`)
      return
    }

    try {
      await submitRegistration(formData as any)
      alert('Đã gửi đơn đăng ký. Chúng tôi sẽ xem xét và liên hệ lại với bạn sớm!')
      router.push('/')
    } catch (error) {
      alert('Có lỗi xảy ra. Vui lòng thử lại.')
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1BasicInfo />
      case 2:
        return <Step2IDInfo />
      case 3:
        return <Step3BankInfo />
      case 4:
        return <Step4PropertyInfo />
      case 5:
        return <Step5AmenitiesAndImages />
      case 6:
        return <Step6Pricing />
      default:
        return null
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Trở Thành Đối Tác Của Chúng Tôi</h1>
          <p className="text-gray-600">Chia sẻ homestay của bạn và kiếm tiền từ ngay hôm nay</p>
        </div>

        {/* Info Alert */}
        <Alert className="mb-8 border-blue-200 bg-blue-50">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800">
            Quá trình xác minh thường mất 2-3 ngày làm việc. Chúng tôi sẽ liên hệ với bạn qua email {user.email} để xác nhận.
          </AlertDescription>
        </Alert>

        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} totalSteps={STEPS.length} steps={STEPS} />

        {/* Step Content */}
        <div className="mb-8">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentStep === 1 || isLoading}
            variant="outline"
            className="px-6 border-gray-300"
          >
            Quay Lại
          </Button>

          <div className="flex gap-4">
            {currentStep < STEPS.length && (
              <Button
                onClick={handleNext}
                disabled={isLoading}
                className="bg-black text-white hover:bg-gray-800 px-6"
              >
                Tiếp Theo
              </Button>
            )}

            {currentStep === STEPS.length && (
              <Button
                onClick={handleSubmit}
                disabled={isLoading}
                className="bg-green-600 text-white hover:bg-green-700 px-6"
              >
                {isLoading ? 'Đang gửi...' : 'Gửi Đơn Đăng Ký'}
              </Button>
            )}
          </div>
        </div>

        {/* Progress Text */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Bước {currentStep} / {STEPS.length}
        </div>
      </main>
      <Footer />
    </div>
  )
}
