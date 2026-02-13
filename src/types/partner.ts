export interface PartnerRegistration {
  // Step 1: Basic Info
  fullName: string
  email: string
  phone: string
  address: string

  // Step 2: ID Info
  idNumber: string
  idIssuedDate: string
  idIssuedPlace: string

  // Step 3: Bank Info
  bankName: string
  bankAccountNumber: string
  bankAccountHolder: string

  // Step 4: Property Info
  propertyName: string
  propertyDescription: string
  propertyLocation: string
  propertyType: 'apartment' | 'villa' | 'house' | 'resort'
  bedrooms: number
  bathrooms: number
  maxGuests: number

  // Step 5: Amenities & Images
  amenities: string[]
  propertyImages: string[]

  // Step 6: Pricing
  pricePerNight: number
  serviceFee: number
  cancellationPolicy: 'flexible' | 'moderate' | 'strict'

  // Metadata
  status?: 'draft' | 'submitted' | 'approved' | 'rejected'
  createdAt?: Date
}

export interface Partner {
  id: string
  userId: string
  fullName: string
  email: string
  phone: string
  address: string
  idNumber: string
  bankAccountNumber: string
  propertyName: string
  propertyLocation: string
  propertyType: string
  bedrooms: number
  bathrooms: number
  maxGuests: number
  amenities: string[]
  pricePerNight: number
  status: 'pending' | 'approved' | 'rejected'
  approvedAt?: Date
  createdAt: Date
}
