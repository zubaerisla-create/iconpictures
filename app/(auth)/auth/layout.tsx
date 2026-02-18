"use client"
import AuthLayout from '@/components/auth-components/AuthLayout/AuthLayout'
import AuthProvider from '@/lib/interface/auth/AuthProvider'
import { store } from '@/lib/store/store'

import React from 'react'
import { Provider } from 'react-redux'

export default function layout({ children }: { children: React.ReactNode }) {
    return (
  
          <AuthLayout>
          <Provider store={store} >
             <AuthProvider>
                 <div className='w-full' >{children}</div>
             </AuthProvider>
          </Provider>
        </AuthLayout>
   
    )
}
