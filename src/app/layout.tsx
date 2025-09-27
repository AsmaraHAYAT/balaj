import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Simple Website',
  description: 'Next.js 15 Simple Website'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="p-4 bg-blue-600 text-white flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </header>
        <main className="p-8">{children}</main>
        <footer className="p-4 bg-blue-600 text-white text-center">
          © 2024 My Website
        </footer>
      </body>
    </html>
  )
}
