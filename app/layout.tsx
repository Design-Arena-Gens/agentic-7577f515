import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Risk Management Platform',
  description: 'Enterprise Risk Management System for Financial Services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
