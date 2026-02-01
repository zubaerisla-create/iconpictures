import HospitalOfficialDetailsPage from '@/components/auth-components/HospitalOfficialDetailsPage/HospitalOfficialDetailsPage'
import HospitalPartnerInfo from '@/components/auth-components/HospitalOfficialDetailsPage/HospitalPartnerInfo'
import HospitalSignupPage from '@/components/auth-components/HospitalOfficialDetailsPage/HospitalSignUpPage'
import React from 'react'

export default function page() {
    return (
        <div className='w-full px-4 sm:px-6 md:px-10 lg:px-16 xl:pr-90' >
            <HospitalSignupPage />
        </div>
    )
}
