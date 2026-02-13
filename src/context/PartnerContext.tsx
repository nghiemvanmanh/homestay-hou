'use client'

import React, { createContext, useContext, useState } from 'react'
import { PartnerRegistration } from '@/types/partner'

interface PartnerContextType {
  formData: Partial<PartnerRegistration>
  currentStep: number
  setFormData: (data: Partial<PartnerRegistration>) => void
  setCurrentStep: (step: number) => void
  submitRegistration: (data: PartnerRegistration) => Promise<void>
  isLoading: boolean
}

const PartnerContext = createContext<PartnerContextType | undefined>(undefined)

export function PartnerProvider({ children }: { children: React.ReactNode }) {
  const [formData, setFormDataState] = useState<Partial<PartnerRegistration>>({
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    amenities: [],
    propertyImages: [],
    propertyType: 'apartment',
    cancellationPolicy: 'moderate',
  })
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const setFormData = (data: Partial<PartnerRegistration>) => {
    setFormDataState(prev => ({
      ...prev,
      ...data,
    }))
  }

  const submitRegistration = async (data: PartnerRegistration) => {
    setIsLoading(true)
    try {
      // TODO: API call to /api/partner/register
      // Send data to backend for approval
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Partner registration submitted:', data)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <PartnerContext.Provider
      value={{
        formData,
        currentStep,
        setFormData,
        setCurrentStep,
        submitRegistration,
        isLoading,
      }}
    >
      {children}
    </PartnerContext.Provider>
  )
}

export function usePartner() {
  const context = useContext(PartnerContext)
  if (!context) {
    throw new Error('usePartner must be used within PartnerProvider')
  }
  return context
}
