// app/admin/page.tsx
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import DashboardHeader from './overview/DashboardHeader'
import RevenueChart from './overview/RevenueChart'
import { Star, Trophy } from 'lucide-react'
import { Stethoscope, Users, Pill, DollarSign } from 'lucide-react'

interface Doctor {
  rank: number;
  name: string;
  consultations: number;
  specialty?: string;
}

interface Subscriber {
  rank: number;
  name: string;
  amount: number;
  consultations?: number;
}

const doctors: Doctor[] = [
  { rank: 1, name: 'Dr. Sarah', consultations: 87, specialty: 'Cardiology' },
  { rank: 2, name: 'Dr. Michael Chen', consultations: 76, specialty: 'Neurology' },
  { rank: 3, name: 'Dr. Emily Rodz', consultations: 65, specialty: 'Pediatrics' },
  { rank: 4, name: 'Dr. James Wilson', consultations: 59, specialty: 'Orthopedics' },
  { rank: 5, name: 'Dr. Lisa Anderson', consultations: 82, specialty: 'Dermatology' },
]

const topSubscribers: Subscriber[] = [
  { rank: 1, name: "Dr. Sarah", amount: 12500, consultations: 87 },
  { rank: 2, name: "Dr. Michael Chen", amount: 11000, consultations: 76 },
  { rank: 3, name: "Dr. Emily Rodz", amount: 9000, consultations: 65 },
  { rank: 4, name: "Dr. James Wilson", amount: 8200, consultations: 59 },
  { rank: 5, name: "Dr. Lisa Anderson", amount: 7600, consultations: 82 },
]

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-3 sm:px-4 md:px-5 lg:px-6 py-3 sm:py-4 md:py-5 lg:py-6">
        {/* Mobile Header - Visible only on small screens */}
        <div className="lg:hidden mb-3 sm:mb-4">
          <DashboardHeader />
        </div>
        
        {/* Desktop Header - Hidden on mobile */}
        <div className="hidden lg:block mb-4 md:mb-5 lg:mb-6">
          <DashboardHeader />
        </div>
        
        {/* Stats Grid - Responsive grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card className="rounded-lg sm:rounded-xl shadow-sm bg-gradient-to-br from-teal-400 to-teal-500 border-0">
            <CardContent className="p-4 sm:p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-teal-50 text-xs sm:text-sm font-medium">Verified Doctors</p>
                  <p className="text-white text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">478</p>
                </div>
                <Stethoscope className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-lg sm:rounded-xl shadow-sm bg-gradient-to-br from-blue-600 to-blue-700 border-0">
            <CardContent className="p-4 sm:p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-50 text-xs sm:text-sm font-medium">Active Patients</p>
                  <p className="text-white text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">2,360</p>
                </div>
                <Users className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-lg sm:rounded-xl shadow-sm bg-gradient-to-br from-orange-500 to-orange-600 border-0">
            <CardContent className="p-4 sm:p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-50 text-xs sm:text-sm font-medium">Active Pharmacy</p>
                  <p className="text-white text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">2,102</p>
                </div>
                <Pill className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-lg sm:rounded-xl shadow-sm bg-gradient-to-br from-cyan-400 to-cyan-500 border-0">
            <CardContent className="p-4 sm:p-5 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-50 text-xs sm:text-sm font-medium">Total Revenue</p>
                  <p className="text-white text-xl sm:text-2xl md:text-3xl font-bold mt-1 sm:mt-2">$15,00</p>
                </div>
                <DollarSign className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {/* Revenue Chart - Full width on mobile, 2/3 on desktop */}
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          
          {/* Top Consultant Doctors */}
          <Card className="bg-white">
            <CardHeader className="pb-2 sm:pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base sm:text-lg font-semibold">Top Consultant Doctors</CardTitle>
                <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 sm:space-y-3">
                {doctors.map((doctor) => (
                  <div 
                    key={doctor.rank} 
                    className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                  >
                    {/* Rank Badge */}
                    <div className="flex-shrink-0">
                      {doctor.rank <= 3 ? (
                        <div className={`h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 rounded-full flex items-center justify-center ${
                          doctor.rank === 1 ? 'bg-amber-100 text-amber-700' :
                          doctor.rank === 2 ? 'bg-gray-100 text-gray-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          <span className="font-bold text-sm sm:text-base md:text-lg">#{doctor.rank}</span>
                        </div>
                      ) : (
                        <div className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 rounded-full flex items-center justify-center bg-blue-50 text-blue-700">
                          <span className="font-bold text-sm sm:text-base md:text-lg">#{doctor.rank}</span>
                        </div>
                      )}
                    </div>

                    {/* Doctor Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                        <h3 className="font-semibold text-xs sm:text-sm truncate">{doctor.name}</h3>
                        {doctor.rank === 1 && (
                          <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-amber-400 text-amber-400" />
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] sm:text-xs text-gray-500">{doctor.specialty}</p>
                        <div className="flex items-center gap-0.5 sm:gap-1">
                          <span className="text-xs sm:text-sm font-semibold text-gray-800">
                            {doctor.consultations}
                          </span>
                          <span className="text-[8px] sm:text-xs text-gray-500">consults</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* View All Button */}
              <button className="w-full mt-3 sm:mt-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors">
                View all doctors →
              </button>
            </CardContent>
          </Card>
        </div>

        {/* Top Subscribers */}
        <div className="mt-4 sm:mt-5 md:mt-6">
          <Card className="bg-white">
            <CardHeader className="py-3 sm:py-4">
              <CardTitle className="text-base sm:text-lg font-semibold">Top Subscribers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                {topSubscribers.map((subscriber) => (
                  <div key={subscriber.rank} className="space-y-1 sm:space-y-2">
                    <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 xs:gap-3">
                      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                        {/* Rank Badge */}
                        <div className={`flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 items-center justify-center rounded-full text-sm sm:text-base md:text-lg font-bold text-white ${
                          subscriber.rank === 1 ? 'bg-amber-500' :
                          subscriber.rank === 2 ? 'bg-gray-400' :
                          subscriber.rank === 3 ? 'bg-orange-600' :
                          'bg-blue-500'
                        }`}>
                          #{subscriber.rank}
                        </div>

                        {/* Name and Consultations */}
                        <div className="flex flex-col xs:flex-row xs:items-center gap-0.5 xs:gap-2">
                          <span className="font-medium text-xs sm:text-sm md:text-base text-gray-900">
                            {subscriber.name}
                          </span>
                          <div className="flex items-center gap-0.5 xs:gap-1">
                            <span className="text-xs sm:text-sm font-semibold text-gray-800">
                              {subscriber.consultations}
                            </span>
                            <span className="text-[10px] xs:text-xs text-gray-500">consults</span>
                          </div>
                        </div>
                      </div>

                      {/* Amount */}
                      <span className="text-base sm:text-lg md:text-xl font-bold text-blue-400 ml-auto xs:ml-0">
                        ${subscriber.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
