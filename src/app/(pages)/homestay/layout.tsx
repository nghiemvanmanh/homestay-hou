'use client'

import { HomestayProvider } from '@/context/HomestayContext'

export default function HomestayLayout({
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
