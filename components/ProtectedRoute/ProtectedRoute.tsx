"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppSelector } from '@/lib/store/hooks'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter()
  const { accessToken, user } = useAppSelector((state) => state.auth)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if we have a token in localStorage even if Redux state isn't loaded yet
    const localToken = localStorage.getItem('accessToken')
    
    if (!accessToken && !localToken) {
      router.push('/auth/sign-in')
    }
    
    setIsLoading(false)
  }, [accessToken, router])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
    </div> // loading spinner
  }

  if (!accessToken && !localStorage.getItem('accessToken')) {
    return null
  }

  return <>{children}</>
}
