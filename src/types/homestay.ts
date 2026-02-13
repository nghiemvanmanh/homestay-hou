export interface Room {
  id: string
  name: string
  bedrooms: number
  bathrooms: number
  maxGuests: number
  pricePerNight: number
  amenities: string[]
  description: string
  images?: string[]
  // TODO: Replace with API call - GET /api/rooms/{id} for latest data
  depositType: 'deposit' | 'prepayment' | 'none' // cọc, trả trước, không cần cọc
  depositPercentage?: number // Phần trăm cọc/trả trước (default: 30%)
}

export interface Homestay {
  id: string
  title: string
  location: string
  region: string // Hà Nội, TP.HCM, Đà Lạt, Nha Trang, etc
  price: number
  pricePerNight?: number
  rating: number
  reviewCount: number
  image: string
  images?: string[]
  fullImages?: string[]
  description: string
  fullDescription?: string
  bedrooms: number
  bathrooms: number
  maxGuests: number
  amenities: string[]
  rooms?: Room[]
  isFavorite?: boolean
  host?: {
    id: string
    name: string
    avatar: string
    rating: number
    responseTime?: string
  }
  latitude?: number
  longitude?: number
}

export interface Review {
  id: string
  authorName: string
  authorImage: string
  rating: number
  content: string
  date: string
}

export interface SearchFilters {
  location?: string
  region?: string
  checkIn?: string
  checkOut?: string
  guests?: number
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  amenities?: string[]
  rating?: number
  sortBy?: 'price-low' | 'price-high' | 'rating' | 'newest'
}
