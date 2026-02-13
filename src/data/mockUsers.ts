import { User } from '@/types/auth'

// Mock users for testing - In production, replace with API call
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'user@example.com',
    name: 'Nguyễn Văn A',
    phone: '0912345678',
    address: '123 Nguyễn Hữu Cảnh, Bình Thạnh, TP.HCM',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
    createdAt: new Date('2024-01-15'),
    role: 'user',
  },
  {
    id: '2',
    email: 'partner@example.com',
    name: 'Trần Thị B',
    phone: '0987654321',
    address: '456 Trần Hưng Đạo, Quận 1, TP.HCM',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2',
    createdAt: new Date('2024-02-20'),
    role: 'partner',
  },
]

// Password is "password123" for all test accounts
// In production, this should be hashed with bcrypt
export const mockUsersWithPassword = mockUsers.map(user => ({
  ...user,
  password: 'password123', // Test password only
}))
