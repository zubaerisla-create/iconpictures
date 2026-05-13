"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, CheckCircle } from "lucide-react";
import DashboardHeader from "../overview/DashboardHeader";

// Mock data
const pendingPayments = [
  {
    id: "Pay-001",
    patient: "John Smith",
    details: "Family subscription",
    amount: 150,
    date: "11/26/2026, 10:30:00 AM",
  },
  {
    id: "Pay-002",
    patient: "John Smith",
    details: "Basic subscription",
    amount: 150,
    date: "11/26/2026, 10:30:00 AM",
  },
  {
    id: "Pay-003",
    patient: "Alice Brown",
    details: "Premium plan",
    amount: 300,
    date: "12/10/2025, 09:15:00 AM",
  },
  {
    id: "Pay-004",
    patient: "Michael Lee",
    details: "Family subscription",
    amount: 150,
    date: "12/12/2025, 14:45:00 PM",
  },
  {
    id: "Pay-005",
    patient: "Sarah Wilson",
    details: "Annual plan",
    amount: 1200,
    date: "12/13/2025, 11:20:00 AM",
  },
];

const completedPayments = [
  {
    id: "Pay-101",
    patient: "Emma Davis",
    details: "Basic subscription",
    amount: 150,
    date: "12/14/2025, 08:00:00 AM",
  },
  {
    id: "Pay-102",
    patient: "Robert Clark",
    details: "Family subscription",
    amount: 150,
    date: "12/14/2025, 09:30:00 AM",
  },
  {
    id: "Pay-103",
    patient: "Olivia Martinez",
    details: "Premium plan",
    amount: 300,
    date: "12/14/2025, 11:45:00 AM",
  },
  {
    id: "Pay-104",
    patient: "James Taylor",
    details: "Basic subscription",
    amount: 150,
    date: "12/14/2025, 13:20:00 PM",
  },
];

export default function PaymentMonitoringPage() {
  const totalPendingAmount = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
  const totalCompletedToday = completedPayments.length;

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto p-4 md:p-6">
        <DashboardHeader />

        {/* Top Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
          <Card className="bg-teal-500 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">Pending</CardTitle>
              <Clock className="h-5 w-5" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                ${totalPendingAmount} ({pendingPayments.length})
              </div>
            </CardContent>
          </Card>

          <Card className="bg-orange-500 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">Completed Today</CardTitle>
              <CheckCircle className="h-5 w-5" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalCompletedToday}</div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Monitoring with Tabs */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Payment Monitoring</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="pending" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
                <TabsTrigger value="pending" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Pending ({pendingPayments.length})
                </TabsTrigger>
                <TabsTrigger value="completed" className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Completed ({completedPayments.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="pending">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingPayments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">
                          <div>{payment.id}</div>
                          <div className="text-sm text-gray-500">{payment.patient}</div>
                        </TableCell>
                        <TableCell>{payment.details}</TableCell>
                        <TableCell>${payment.amount}</TableCell>
                        <TableCell>{payment.date}</TableCell>
                        <TableCell className="text-right">
                          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                            Pending
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="completed">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {completedPayments.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">
                          <div>{payment.id}</div>
                          <div className="text-sm text-gray-500">{payment.patient}</div>
                        </TableCell>
                        <TableCell>{payment.details}</TableCell>
                        <TableCell>${payment.amount}</TableCell>
                        <TableCell>{payment.date}</TableCell>
                        <TableCell className="text-right">
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            Completed
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
