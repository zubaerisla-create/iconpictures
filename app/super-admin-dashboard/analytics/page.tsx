"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardHeader from "../overview/DashboardHeader";
import RevenueChart from "./components/RevenueChart";

// Data for different time periods
const weeklyData = [
  { period: "Mon", revenue: 1200 },
  { period: "Tue", revenue: 1800 },
  { period: "Wed", revenue: 1400 },
  { period: "Thu", revenue: 2100 },
  { period: "Fri", revenue: 1600 },
  { period: "Sat", revenue: 1900 },
  { period: "Sun", revenue: 1700 },
];

const monthlyData = [
  { period: "Jan", revenue: 4500 },
  { period: "Feb", revenue: 3200 },
  { period: "Mar", revenue: 4800 },
  { period: "Apr", revenue: 5100 },
  { period: "May", revenue: 3800 },
  { period: "Jun", revenue: 4200 },
  { period: "Jul", revenue: 5500 },
  { period: "Aug", revenue: 4900 },
  { period: "Sep", revenue: 5200 },
  { period: "Oct", revenue: 4800 },
  { period: "Nov", revenue: 6100 },
  { period: "Dec", revenue: 5800 },
];

const yearlyData = [
  { period: "2020", revenue: 38000 },
  { period: "2021", revenue: 42000 },
  { period: "2022", revenue: 51000 },
  { period: "2023", revenue: 48000 },
  { period: "2024", revenue: 62000 },
  { period: "2025", revenue: 78000 },
];

// Variations per source (to keep visual difference)
const generateVariation = (baseData: typeof monthlyData, seed: number) => {
  return baseData.map((item, i) => ({
    period: item.period,
    revenue: item.revenue + Math.sin(i + seed) * 1500 + (Math.random() * 800 - 400),
  }));
};

export default function AnalyticsPage() {
  const [timePeriod, setTimePeriod] = useState<"weekly" | "monthly" | "yearly">("weekly");

  // Select base data
  const baseData = timePeriod === "weekly" ? weeklyData : timePeriod === "monthly" ? monthlyData : yearlyData;

  // Generate varied data for each revenue source
  const doctorData = generateVariation(baseData, 1);
  const hospitalData = generateVariation(baseData, 2);
  const diagnosticData = generateVariation(baseData, 3);
  const pharmacyData = generateVariation(baseData, 4);
  const storeData = generateVariation(baseData, 5);

  // Calculate total revenue for top cards (sum of all sources)
  const totalDoctor = Math.round(doctorData.reduce((sum, d) => sum + d.revenue, 0));
  const totalHospital = Math.round(hospitalData.reduce((sum, d) => sum + d.revenue, 0));
  const totalDiagnostic = Math.round(diagnosticData.reduce((sum, d) => sum + d.revenue, 0));
  const totalPharmacy = Math.round(pharmacyData.reduce((sum, d) => sum + d.revenue, 0));

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto p-4 md:p-6">
        <DashboardHeader />

        {/* Top Revenue Stat Cards - Update Dynamically */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-8">
          <Card className="bg-teal-500 text-white">
            <CardHeader className="pb-2">
              <div className="text-sm font-medium">Revenue from Doctor</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                ${totalDoctor.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-600 text-white">
            <CardHeader className="pb-2">
              <div className="text-sm font-medium">Revenue from Hospital</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                ${totalHospital.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-orange-500 text-white">
            <CardHeader className="pb-2">
              <div className="text-sm font-medium">Revenue from Diagnostic</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                ${totalDiagnostic.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-cyan-500 text-white">
            <CardHeader className="pb-2">
              <div className="text-sm font-medium">Revenue from Pharmacy</div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                ${totalPharmacy.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Time Period Tabs - Now Fully Functional */}
        <div className="flex justify-center mb-10">
          <Tabs value={timePeriod} onValueChange={(v) => setTimePeriod(v as any)} className="w-auto">
            <TabsList className="grid grid-cols-3  gap-4  text-center bg-[#F3DBCF] h-12 border border-orange-500">
              <TabsTrigger
                value="weekly"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
              >
                Weekly
              </TabsTrigger>
              <TabsTrigger 
                value="monthly"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
              >
                Monthly
              </TabsTrigger>
              <TabsTrigger 
                value="yearly"
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
              >
                Yearly
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Charts Grid - Updates on Tab Change */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <RevenueChart
            title="Revenue from Doctor"
            data={doctorData}
            type="bar"
            barColor="#3b82f6"
          />
          <RevenueChart
            title="Revenue from Hospital"
            data={hospitalData}
            type="line"
            lineColor="#10b981"
          />
          <RevenueChart
            title="Revenue from Diagnostic"
            data={diagnosticData}
            type="line"
            lineColor="#10b981"
          />
          <RevenueChart
            title="Revenue from Pharmacy"
            data={pharmacyData}
            type="bar"
            barColor="#3b82f6"
          />
          <RevenueChart
            title="Revenue from Store"
            data={storeData}
            type="line"
            lineColor="#10b981"
          />
        </div>
      </div>
    </div>
  );
}
