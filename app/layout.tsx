import './globals.css'
import type { Metadata } from 'next'
import Header from '@/components/ui/Header'
import Sidebar from '@/components/ui/Sidebar'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Voxon2 — AI Holography Streaming',
  description: 'Next.js + Tailwind dashboard for HoloLens streaming',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <div className="mx-auto max-w-7xl flex-1 flex gap-6 px-6 w-full">
          <Sidebar />
          <div className="flex-1 py-6 flex flex-col">{children}</div>
        </div>
        <Footer />
      </body>
    </html>
  )
}


