import { url } from 'inspector'
import React from 'react'
import BackgrounImage from '../../../public/images/background-frame.jpg'
import Image from 'next/image'
export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div  className="min-h-screen bg-cover bg-center flex flex-col flex-row">
            <Image src={BackgrounImage} alt="Background Image" className="w-full md:w-full absolute z-0  h-full object-cover"/>
            <div className='z-50   w-full flex flex-col justify-center items-center' >
                {children}
            </div>
         
        </div>
    )
}
