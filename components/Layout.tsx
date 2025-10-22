import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import React from 'react'

type Props = { children: React.ReactNode }

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      <header className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
        <div className="max-w-4xl mx-auto py-4 px-6 flex items-center justify-between">
          <Link href="/" className="text-2xl font-semibold">My MDX Blog</Link>
          <nav className="space-x-4 flex items-center">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/blog" className="hover:underline">Blog</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto py-8 px-6">{children}</main>

      <footer className="border-t dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto py-6 px-6 text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} My MDX Blog
        </div>
      </footer>
    </div>
  )
}
