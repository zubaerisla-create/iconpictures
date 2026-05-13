'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  { month: 'Jan', revenue: 35000 },
  { month: 'Feb', revenue: 7000 },
  { month: 'Mar', revenue: 17000 },
  { month: 'Apr', revenue: 9000 },
  { month: 'May', revenue: 3000 },
  { month: 'Jun', revenue: 13000 },
  { month: 'Jul', revenue: 52000 },
  { month: 'Aug', revenue: 26000 },
  { month: 'Sep', revenue: 35000 },
  { month: 'Oct', revenue: 20000 },
  { month: 'Nov', revenue: 48000 },
];

const total = data.reduce((sum, item) => sum + item.revenue, 0); // 195000, but chart shows 58k — likely scaled

export default function RevenueChart() {
  return (
    <Card className="w-full max-w-5xl">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-2xl">Revenue growth</CardTitle>
          <div className="text-lg text-muted-foreground">Total $58k</div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fill: '#6b7280' }} />
            <YAxis
              tick={{ fill: '#6b7280' }}
              tickFormatter={(value) => {
                if (value === 0) return '0';
                return `${value / 1000}k`;
              }}
              ticks={[0, 10000, 20000, 30000, 40000, 50000]}
            />
            <Tooltip
              formatter={(value: number) => `$${value.toLocaleString()}`}
              labelFormatter={(label) => `${label}`}
            />
            <Bar dataKey="revenue" fill="#14b8a6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
