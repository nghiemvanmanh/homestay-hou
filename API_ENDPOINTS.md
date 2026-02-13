# API Endpoints - Homestay App

Tài liệu này ghi chú tất cả các endpoint API cần được implement. Hiện tại, ứng dụng đang sử dụng mock data để test.

## Authentication Endpoints

### POST /api/auth/login
**Mục đích:** Đăng nhập người dùng
**Mock Location:** `context/AuthContext.tsx` - Line ~48

```typescript
Request:
{
  email: string
  password: string
}

Response:
{
  user: User
  token: string
}
```

### POST /api/auth/register
**Mục đích:** Đăng ký người dùng mới
**Mock Location:** `context/AuthContext.tsx` - Line ~66

```typescript
Request:
{
  name: string
  email: string
  password: string
}

Response:
{
  user: User
  token: string
}
```

### POST /api/auth/logout
**Mục đích:** Đăng xuất
**Mock Location:** `context/AuthContext.tsx` - Line ~94

## User Endpoints

### GET /api/users/:id
**Mục đích:** Lấy thông tin người dùng
**Mock Location:** `context/AuthContext.tsx` - Line ~101 (updateProfile)

### PUT /api/users/:id
**Mục đích:** Cập nhật thông tin người dùng
**Mock Location:** `context/AuthContext.tsx` - Line ~101

```typescript
Request:
{
  name?: string
  phone?: string
  address?: string
}

Response:
{
  user: User
}
```

### GET /api/users/:id/bookings
**Mục đích:** Lấy lịch sử đặt phòng
**Mock Location:** `components/Profile/ProfileForm.tsx` - Line ~137

### GET /api/users/:id/favorites
**Mục đích:** Lấy danh sách yêu thích
**Mock Location:** `components/Profile/ProfileForm.tsx` - Line ~150

## Homestay Endpoints

### GET /api/homestays
**Mục đích:** Lấy danh sách homestay (có hỗ trợ filter)
**Mock Location:** `data/mockHomestays.ts`
**UI Location:** `components/Listings/ListingGrid.tsx` - Line ~18 (filtering logic)

```typescript
Query Parameters:
- region?: string
- minPrice?: number
- maxPrice?: number
- bedrooms?: number
- bathrooms?: number
- guests?: number
- amenities?: string[]
- rating?: number
- sortBy?: 'price-low' | 'price-high' | 'rating'

Response:
{
  homestays: Homestay[]
}
```

### GET /api/homestays/:id
**Mục đích:** Lấy chi tiết một homestay
**Mock Location:** `app/homestay/[id]/page.tsx` - Line ~32

```typescript
Response:
{
  homestay: Homestay
}
```

### GET /api/homestays/:id/reviews
**Mục đích:** Lấy danh sách bình luận
**Mock Location:** `components/Detail/ReviewSection.tsx` - Line ~23-38 (mockReviews)

```typescript
Response:
{
  reviews: Review[]
}
```

### POST /api/homestays/:id/reviews
**Mục đích:** Thêm bình luận mới
**Mock Location:** `components/Detail/ReviewSection.tsx` - Line ~69

```typescript
Request:
{
  rating: number (1-5)
  content: string
}

Response:
{
  review: Review
}
```

## Favorites Endpoints

### POST /api/favorites/toggle/:homestayId
**Mục đích:** Thêm/xóa yêu thích
**Mock Location:** `components/Listings/ListingGrid.tsx` - Line ~50
**Mock Location:** `components/Detail/BookingCard.tsx` - Line ~61

```typescript
Response:
{
  isFavorite: boolean
}
```

## Booking Endpoints

### POST /api/bookings/create
**Mục đích:** Tạo đơn đặt phòng
**Mock Location:** `components/Detail/BookingCard.tsx` - Line ~58

```typescript
Request:
{
  homestayId: string
  checkIn: string (YYYY-MM-DD)
  checkOut: string (YYYY-MM-DD)
  guestCount: number
  totalPrice: number
}

Response:
{
  booking: Booking
}
```

## Partner Endpoints

### POST /api/partner/register
**Mục đích:** Đăng ký trở thành đối tác
**Mock Location:** `context/PartnerContext.tsx` - Line ~38

```typescript
Request:
{
  fullName: string
  email: string
  phone: string
  address: string
  idNumber: string
  idIssuedDate: string
  idIssuedPlace: string
  bankName: string
  bankAccountNumber: string
  bankAccountHolder: string
  propertyName: string
  propertyDescription: string
  propertyLocation: string
  propertyType: 'apartment' | 'villa' | 'house' | 'resort'
  bedrooms: number
  bathrooms: number
  maxGuests: number
  amenities: string[]
  propertyImages: string[]
  pricePerNight: number
  serviceFee: number
  cancellationPolicy: 'flexible' | 'moderate' | 'strict'
}

Response:
{
  registration: PartnerRegistration
  status: 'submitted'
}
```

### GET /api/partner/:userId/dashboard
**Mục đích:** Lấy dashboard của đối tác
**Note:** Chưa được implement trong UI

### POST /api/partner/:userId/property
**Mục đích:** Thêm phòng mới
**Note:** Chưa được implement trong UI

## Data Models

### User
```typescript
{
  id: string
  email: string
  name: string
  phone?: string
  address?: string
  avatar?: string
  createdAt: Date
  role: 'user' | 'partner'
}
```

### Homestay
```typescript
{
  id: string
  title: string
  location: string
  region: string
  price: number
  pricePerNight?: number
  rating: number
  reviewCount: number
  image: string
  fullImages?: string[]
  description: string
  fullDescription?: string
  bedrooms: number
  bathrooms: number
  maxGuests: number
  amenities: string[]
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
```

## Implementation Notes

1. **Authentication:**
   - Hiện tại sử dụng localStorage để lưu session (tạm thời)
   - Cần implement JWT hoặc session-based auth
   - Tất cả requests cần gửi token trong header Authorization

2. **File Upload:**
   - Cần implement upload ảnh cho homestay và partner registration
   - Component Step5AmenitiesAndImages cần kết nối với file upload service (AWS S3, Vercel Blob, etc.)

3. **Validation:**
   - Phía server cần validate tất cả dữ liệu input
   - Phía client đã có validation cơ bản với React Hook Form + Zod

4. **Error Handling:**
   - Tất cả API responses nên có error handling
   - Client đã có try-catch blocks tại những nơi cần thiết

5. **Rate Limiting:**
   - Nên implement rate limiting trên server để tránh abuse

## Test Accounts

**User:**
- Email: user@example.com
- Password: password123

**Partner:**
- Email: partner@example.com
- Password: password123

## TODO Comments in Code

Tìm kiếm "TODO: Replace with API call" hoặc "TODO: API call to" để xác định tất cả nơi cần integrate API.
