# Homestay Website - Project Summary

## Project Overview
Xây dựng một website cho thuê homestay hoàn chỉnh với hệ thống xác thực, quản lý người dùng, danh sách sản phẩm, chi tiết sản phẩm, và chức năng trở thành đối tác.

## Technology Stack
- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19 + Tailwind CSS
- **Components:** shadcn/ui
- **State Management:** React Context API
- **Forms:** React Hook Form (setup sẵn, có thể integrate)
- **Language:** TypeScript

## Features Implemented

### 1. Authentication System ✅
**Location:** `app/auth/`

#### Pages:
- **Login** (`/auth/login`)
  - Form đăng nhập với email/password
  - "Ghi nhớ tôi" checkbox
  - Đăng nhập Google placeholder
  - Link đến Register page
  - Test account: user@example.com / password123

- **Register** (`/auth/register`)
  - Form tạo tài khoản mới
  - Validation mật khẩu
  - Đăng ký Google placeholder
  - Link đến Login page

#### Features:
- Session management với localStorage (tạm thời)
- Mock authentication data trong `data/mockUsers.ts`
- AuthContext cung cấp user state toàn ứng dụng
- Auto-redirect nếu chưa đăng nhập khi access protected routes

### 2. Header with User Dropdown ✅
**Location:** `components/Layout/Header.tsx`

#### Features:
- Logo HomeStay
- Navigation menu (Trang Chủ, Danh Sách, Giới Thiệu, Đánh Giá)
- "Trở Thành Đối Tác" button
- User avatar dropdown (khi đăng nhập):
  - Hiển thị tên & email
  - Link đến Profile
  - Dashboard link (nếu là partner)
  - Logout button
- Responsive mobile menu

### 3. User Profile Page ✅
**Location:** `app/profile/` + `components/Profile/ProfileForm.tsx`

#### Features:
- Avatar display
- Thông tin cá nhân (tên, email, số điện thoại, địa chỉ)
- Edit mode cho tất cả thông tin
- Lịch sử đặt phòng (placeholder)
- Mục yêu thích (placeholder)
- Phần bảo mật & đổi mật khẩu (placeholder)
- Update thành công/lỗi notifications

### 4. Listings Page with Advanced Filters ✅
**Location:** `app/listings/` + `components/Listings/`

#### Features:
- **Bộ Lọc Nâng Cao:**
  - Khu vực (Hà Nội, TP.HCM, Đà Lạt, Nha Trang, Hội An, Sapa, Phú Quốc)
  - Khoảng giá (min-max slider)
  - Số phòng ngủ
  - Số phòng tắm
  - Số khách tối đa
  - Tiện nghi (checkboxes)
  - Đánh giá tối thiểu
  - Xoá/Áp dụng bộ lọc

- **Sắp Xếp:**
  - Mới nhất
  - Giá: Thấp đến Cao
  - Giá: Cao đến Thấp
  - Đánh Giá Cao Nhất

- **Listing Grid:**
  - Responsive card layout (1-3 cột)
  - Ảnh homestay với hover effect
  - Nút lưu yêu thích (heart icon)
  - Badge đánh giá
  - Thông tin phòng (phòng ngủ, tắm, khách)
  - Giá mỗi đêm định dạng VNĐ
  - Link đến chi tiết (click card)

### 5. Homestay Details Page ✅
**Location:** `app/homestay/[id]/`

#### Components:
- **ImageGallery** (`components/Detail/ImageGallery.tsx`)
  - Main image display
  - Thumbnail navigation
  - Previous/Next buttons
  - Image counter (1/4 etc)
  - Keyboard support

- **AmenityList** (`components/Detail/AmenityList.tsx`)
  - Grid layout
  - Emoji icons cho mỗi tiện nghi

- **ReviewSection** (`components/Detail/ReviewSection.tsx`)
  - Rating summary (5 sao display)
  - Write review form
  - Star rating selector
  - Mock reviews list
  - Review cards với avatar, tên, ngày, nội dung

- **BookingCard** (`components/Detail/BookingCard.tsx`)
  - Sticky sidebar (lg screens)
  - Check-in date picker
  - Check-out date picker
  - Guest count selector
  - Price calculation (ngày × giá/đêm)
  - Total price display
  - "Đặt Ngay" button
  - "Lưu Yêu Thích" button
  - Disclaimer text

- **MapSection** (`components/Detail/MapSection.tsx`)
  - Map placeholder (ready for Google Maps API)
  - Address display
  - Nearby places list
  - Note about exact address reveal after booking

#### Features:
- Tiêu đề, vị trí, đánh giá
- Full description
- Room info grid (phòng ngủ, tắm, khách)
- Host info card
- 8 homestays với images, descriptions, hosts

### 6. Partner Registration (Multi-step Form) ✅
**Location:** `app/become-partner/` + `components/Partner/`

#### Steps:
1. **Thông Tin Cơ Bản**
   - Tên, Email, Số điện thoại, Địa chỉ

2. **CCCD**
   - Số CCCD, Ngày cấp, Nơi cấp

3. **Ngân Hàng**
   - Tên ngân hàng, Số tài khoản, Tên chủ tài khoản

4. **Thông Tin Phòng**
   - Tên phòng, Mô tả
   - Địa chỉ chi tiết
   - Loại phòng (apartment, villa, house, resort)
   - Phòng ngủ, phòng tắm, khách tối đa

5. **Tiện Nghi & Ảnh**
   - Checkboxes cho 11 tiện nghi
   - File upload placeholder (11 ảnh max)

6. **Giá & Chính Sách**
   - Giá mỗi đêm
   - Phí dịch vụ
   - Chính sách hủy phòng (flexible, moderate, strict)

#### Features:
- Step indicator với progress
- Persist form data trong PartnerContext
- Navigation buttons (Quay lại, Tiếp Theo, Gửi)
- Validation cơ bản
- Success notification sau submit
- Auto-redirect nếu chưa đăng nhập

## Mock Data

### Homestays (`data/mockHomestays.ts`)
- 8 homestays đầy đủ thông tin
- Phân bố 7 khu vực khác nhau
- Full images array (4 ảnh mỗi homestay)
- Host info với rating
- Amenities đa dạng
- Price range: 600K - 2.5M VNĐ/đêm

### Users (`data/mockUsers.ts`)
- 2 user: regular user + partner
- Thông tin đầy đủ (name, email, phone, address, avatar)

## Architecture

### Folders Structure
```
app/
├── auth/
│   ├── layout.tsx
│   ├── login/page.tsx
│   └── register/page.tsx
├── profile/
│   └── page.tsx
├── listings/
│   └── page.tsx
├── homestay/
│   └── [id]/page.tsx
├── become-partner/
│   └── page.tsx
├── layout.tsx
├── page.tsx
└── globals.css

components/
├── Layout/
│   ├── Header.tsx
│   └── Footer.tsx
├── Profile/
│   └── ProfileForm.tsx
├── Listings/
│   ├── AdvancedFilter.tsx
│   └── ListingGrid.tsx
├── Detail/
│   ├── ImageGallery.tsx
│   ├── AmenityList.tsx
│   ├── ReviewSection.tsx
│   ├── BookingCard.tsx
│   └── MapSection.tsx
├── Partner/
│   ├── StepIndicator.tsx
│   ├── PartnerSteps.tsx
│   └── (6 step components)
└── ui/
    └── (shadcn components)

context/
├── AuthContext.tsx
├── HomestayContext.tsx
└── PartnerContext.tsx

types/
├── auth.ts
├── homestay.ts
└── partner.ts

data/
├── mockHomestays.ts
├── mockUsers.ts
└── mockReviews.ts (inline)
```

### Context Providers
1. **AuthContext** - User authentication & profile
2. **HomestayContext** - Homestays data & filters
3. **PartnerContext** - Partner registration form state

## Next Steps - API Integration

### Priority 1 (Critical)
1. Implement `/api/auth/*` endpoints (login, register, logout)
2. Implement `/api/homestays` endpoints (list, detail)
3. Setup user session/token management

### Priority 2 (Important)
4. Implement `/api/users/*` endpoints (profile, bookings, favorites)
5. Implement `/api/partner/register` endpoint
6. Add file upload service for images

### Priority 3 (Enhancement)
7. Implement `/api/bookings/*` endpoints
8. Add payment integration (Stripe, etc)
9. Implement real-time notifications
10. Add Google Maps API integration

## Testing Accounts

### Regular User
- **Email:** user@example.com
- **Password:** password123

### Partner User
- **Email:** partner@example.com
- **Password:** password123

## Known Limitations & TODOs

1. **Authentication**
   - Currently uses localStorage (not secure for production)
   - Need to implement proper JWT/session auth
   - Google OAuth not implemented

2. **File Upload**
   - Image upload UI is placeholder
   - Need to integrate with cloud storage (AWS S3, Vercel Blob, etc)

3. **Maps**
   - Google Maps placeholder only
   - Need to integrate Google Maps API

4. **Checkout**
   - Booking flow incomplete
   - Need payment integration

5. **Admin Dashboard**
   - Partner dashboard not implemented
   - Need admin panel for partner management

6. **Search**
   - Currently only client-side filtering
   - Should move to server-side for better performance

## Performance Considerations

- Images should be optimized with next/image
- Consider pagination for homestay listings
- Implement image lazy loading
- Use React.memo for expensive components
- Consider server-side filtering for large datasets

## Accessibility

- All forms have proper labels
- Error messages linked to inputs
- Navigation is keyboard accessible
- Color contrast meets WCAG standards
- Alt text for images

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment Notes

- Environment variables needed:
  - Database connection string
  - Auth provider credentials
  - File storage credentials
  - Google Maps API key (if using)
  - Email service credentials (for notifications)

- Recommended deployment: Vercel (Next.js native support)

## Getting Started for Developers

1. Clone repository
2. `npm install` or `pnpm install`
3. Check mock data in `/data` folder
4. Start dev server: `npm run dev`
5. Login with test accounts
6. Explore features
7. Check `API_ENDPOINTS.md` for integration points

---

**Status:** MVP Complete with Mock Data
**Last Updated:** February 2026
