// app/admin/components/RevenueChart.tsx
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp } from 'lucide-react'

type ChartData = {
  period: string;
  revenue: number;
};

type RevenueChartProps = {
  title?: string;
  data?: ChartData[];
  type?: "bar" | "line" | "combined";
  barColor?: string;
  lineColor?: string;
  showStats?: boolean;
};

const defaultData = [
  { period: 'Jan', revenue: 22000 },
  { period: 'Feb', revenue: 18000 },
  { period: 'Mar', revenue: 32000 },
  { period: 'Apr', revenue: 28000 },
  { period: 'May', revenue: 35000 },
  { period: 'Jun', revenue: 42000 },
  { period: 'Jul', revenue: 38000 },
  { period: 'Aug', revenue: 45000 },
  { period: 'Sep', revenue: 52000 },
  { period: 'Oct', revenue: 48000 },
  { period: 'Nov', revenue: 55000 },
  { period: 'Dec', revenue: 58000 },
]

export default function RevenueChart({ 
  title = "Revenue Growth",
  data = defaultData,
  type = "line",
  barColor = "#3b82f6",
  lineColor = "#3b82f6",
  showStats = true
}: RevenueChartProps) {
  
  const formatYAxis = (value: number) => {
    if (value >= 1000) {
      return `${value / 1000}k`
    }
    return value.toString()
  }

  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0)
  const avgRevenue = totalRevenue / data.length
  const growthPercentage = 23.5 // This could be calculated dynamically

  return (
    <Card className="bg-white col-span-1">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        <div className="flex items-center space-x-2">
          {type === "line" || type === "combined" ? (
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: lineColor }}></div>
              <span className="text-sm text-gray-600 ml-2">Revenue</span>
            </div>
          ) : null}
          {type === "bar" || type === "combined" ? (
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: barColor }}></div>
              <span className="text-sm text-gray-600 ml-2">Revenue</span>
            </div>
          ) : null}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {type === "bar" && (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="period" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#666' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#666' }}
                  tickFormatter={formatYAxis}
                />
                <Tooltip
                  formatter={(value) => [`$${value}`, 'Revenue']}
                  labelFormatter={(label) => `Period: ${label}`}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                  }}
                />
                <Bar 
                  dataKey="revenue" 
                  fill={barColor}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            )}

            {type === "line" && (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="period" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#666' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#666' }}
                  tickFormatter={formatYAxis}
                />
                <Tooltip
                  formatter={(value) => [`$${value}`, 'Revenue']}
                  labelFormatter={(label) => `Period: ${label}`}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke={lineColor}
                  strokeWidth={3}
                  dot={{ fill: lineColor, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            )}

            {type === "combined" && (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="period" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#666' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#666' }}
                  tickFormatter={formatYAxis}
                />
                <Tooltip
                  formatter={(value) => [`$${value}`, 'Revenue']}
                  labelFormatter={(label) => `Period: ${label}`}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                  }}
                />
                <Bar 
                  dataKey="revenue" 
                  fill={barColor}
                  radius={[4, 4, 0, 0]}
                  opacity={0.7}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke={lineColor}
                  strokeWidth={2}
                  dot={{ fill: lineColor, strokeWidth: 2, r: 3 }}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
        
        {showStats && (
          <div className="flex justify-between items-center mt-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">${(totalRevenue / 1000).toFixed(0)}k</p>
              <p className="text-sm text-gray-600">Total Revenue</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-700">${(avgRevenue / 1000).toFixed(1)}k</p>
              <p className="text-sm text-gray-600">Monthly Average</p>
            </div>
            <div className="flex items-center text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="text-sm">+{growthPercentage}% from last year</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
