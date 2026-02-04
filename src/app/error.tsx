'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import NotFound from './not-found'

export default function Error() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to custom 404 page after a short delay to ensure error handling works
    const timer = setTimeout(() => {
      router.replace('/not-found')
    }, 100)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-gray-600">Redirecting...</p>
      </div>
    </div>
  )
}