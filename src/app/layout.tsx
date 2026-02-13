import type { Metadata, Viewport } from 'next'
import { Sora, Inter } from 'next/font/google'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { AuthProvider } from '@/context/AuthContext'
import { PartnerProvider } from '@/context/PartnerContext'
import { CartProvider } from '@/context/CartContext'
import { HomestayProvider } from '@/context/HomestayContext'
import { ToastProvider } from '@/components/ui/toast'

import './globals.css'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'HomeStay - Tìm Nhà Cho Thuê Tuyệt Vời',
  description: 'Khám phá những căn homestay đẹp, giá tốt tại các địa điểm yêu thích của bạn',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d0d0d',
  userScalable: true,
}

// Ant Design theme configuration
const antTheme = {
  token: {
    colorPrimary: '#000000',
    borderRadius: 6,
    fontFamily: 'var(--font-inter)',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className={`${sora.variable} ${inter.variable} font-sans antialiased bg-white text-gray-900`}>
        <AntdRegistry>
          <ConfigProvider locale={viVN} theme={antTheme}>
            <ToastProvider>
              <AuthProvider>
                <CartProvider>
                  <HomestayProvider>
                    <PartnerProvider>
                      {children}
                    </PartnerProvider>
                  </HomestayProvider>
                </CartProvider>
              </AuthProvider>
            </ToastProvider>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  )
}
