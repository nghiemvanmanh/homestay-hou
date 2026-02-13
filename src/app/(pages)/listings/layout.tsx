'use client'

import { HomestayProvider } from '@/context/HomestayContext'

export default function ListingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <HomestayProvider>
      {children}
    </HomestayProvider>
  )
}
