import AuthLayout from '@/components/auth-components/AuthLayout/AuthLayout'
import React from 'react'

export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <AuthLayout>
            <div className='w-full' >{children}</div>
        </AuthLayout>
    )
}
