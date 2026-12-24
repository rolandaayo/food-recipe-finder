'use client'

import React from 'react'
import Link from 'next/link'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function NotFound() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-16 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center justify-center text-center">
          <p className="text-9xl font-extrabold text-orange-600">404</p>
          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            Page Not Found
          </h1>
          <p className="mt-3 text-gray-600 max-w-md">
            Sorry, the recipe or page you are looking for does not exist or
            may have been moved.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/"
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
            >
              Back to Home
            </Link>
            <Link
              href="/recipes"
              className="px-6 py-3 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors font-medium"
            >
              Browse Recipes
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
