// app/admin/page.tsx
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { Calendar, TrendingUp, Star, Trophy } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Stethoscope, Users, Pill, DollarSign } from 'lucide-react'
import DashboardHeader from "./overview/DashboardHeader"

import RevenueChart from './../super-admin-dashboard/overview/RevenueChart';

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
      <div className="container mx-auto p-4 md:p-6">
        {/* Mobile Header */}
        <div className="lg:hidden mt-16 mb-4">
          <DashboardHeader />
        </div>
        
        {/* Desktop Header */}
        <div className="hidden lg:block">
          <DashboardHeader />
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-8 mt-8 gap-4  ">
          <Card className="rounded-xl shadow-sm bg-gradient-to-br from-teal-400 to-teal-500 border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-teal-50 text-sm font-medium">Verified Doctors</p>
                  <p className="text-white text-3xl font-bold mt-2">478</p>
                </div>
                <Stethoscope className="h-10 w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-xl shadow-sm bg-gradient-to-br from-blue-600 to-blue-700 border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-50 text-sm font-medium">Active Patients</p>
                  <p className="text-white text-3xl font-bold mt-2">2,360</p>
                </div>
                <Users className="h-10 w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-xl shadow-sm bg-gradient-to-br from-orange-500 to-orange-600 border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-50 text-sm font-medium">Active Pharmacy</p>
                  <p className="text-white text-3xl font-bold mt-2">2,102</p>
                </div>
                <Pill className="h-10 w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-xl shadow-sm bg-gradient-to-br from-cyan-400 to-cyan-500 border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-50 text-sm font-medium">Total Revenue</p>
                  <p className="text-white text-3xl font-bold mt-2">$ 15,00</p>
                </div>
                <DollarSign className="h-10 w-10 text-white opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          
          {/* Top Consultant Doctors - Updated for responsiveness */}
          <Card className="bg-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Top Consultant Doctors</CardTitle>
                <Trophy className="h-5 w-5 text-amber-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {doctors.map((doctor) => (
                  <div 
                    key={doctor.rank} 
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                  >
                    {/* Rank Badge */}
                    <div className="flex-shrink-0">
                      {doctor.rank <= 3 ? (
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          doctor.rank === 1 ? 'bg-amber-100 text-amber-700' :
                          doctor.rank === 2 ? 'bg-gray-100 text-gray-700' :  
                          'bg-orange-100 text-orange-700'
                        }`}>
                          <span className="font-bold text-lg">#{doctor.rank}</span>
                        </div>
                      ) : (
                        <div className="h-10 w-10 rounded-full flex items-center justify-center bg-blue-50 text-blue-700">
                          <span className="font-bold text-lg">#{doctor.rank}</span>
                        </div>
                      )}
                    </div>

                    {/* Doctor Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-sm truncate">{doctor.name}</h3>
                        {doctor.rank === 1 && (
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500">{doctor.specialty}</p>
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-semibold text-gray-800">
                            {doctor.consultations}
                          </span>
                          <span className="text-xs text-gray-500">consults</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* View All Button */}
              <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors">
                View all doctors →
              </button>
            </CardContent>
          </Card>
        </div>

        {/* Top Subscribers */}
        <div className="mt-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Top subscriber</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {topSubscribers.map((subscriber) => (
                  <div key={subscriber.rank} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {/* Rank Badge */}
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-white ${
                          subscriber.rank === 1 ? 'bg-amber-500' :
                          subscriber.rank === 2 ? 'bg-gray-400' :
                          subscriber.rank === 3 ? 'bg-orange-600' :
                          'bg-blue-500'
                        }`}>
                          #{subscriber.rank}
                        </div>

                        {/* Name */}
                        <span className="font-medium text-gray-900">{subscriber.name}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-semibold text-gray-800">
                            {subscriber.consultations}
                          </span>
                          <span className="text-xs text-gray-500">consults</span>
                        </div>
                      </div>

                      {/* Amount */}
                      <span className="text-xl font-bold text-blue-400">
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
