"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";

export default function AdminDashboard() {
  const [showAddCollector, setShowAddCollector] = useState(false);
  const [showPricing, setShowPricing] = useState(false);

  const stats = {
    totalRevenue: 2500000,
    monthlyRevenue: 850000,
    totalClients: 1250,
    totalCollectors: 85,
    activeCollectors: 62,
    pendingRequests: 28,
    totalTransactions: 3420,
  };

  const [collectors] = useState([
    { id: "1", name: "John Doe", email: "john@email.com", phone: "+237 600 000 001", area: "Yaoundé Center", rating: 4.8, jobs: 234, status: "active" },
    { id: "2", name: "Maria Kim", email: "maria@email.com", phone: "+237 600 000 002", area: "Yaoundé North", rating: 4.9, jobs: 567, status: "active" },
    { id: "3", name: "Paul Smith", email: "paul@email.com", phone: "+237 600 000 003", area: "Yaoundé South", rating: 4.5, jobs: 123, status: "suspended" },
  ]);

  const [transactions] = useState([
    { id: "TXN001", client: "Alice M.", collector: "John Doe", amount: 5000, adminShare: 3000, status: "completed", date: "2026-02-28" },
    { id: "TXN002", client: "Bob K.", collector: "Maria Kim", amount: 7500, adminShare: 4500, status: "completed", date: "2026-02-28" },
    { id: "TXN003", client: "Carol S.", collector: "John Doe", amount: 10000, adminShare: 6000, status: "pending", date: "2026-02-27" },
  ]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">System overview and management</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => setShowPricing(true)}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Pricing
          </Button>
          <Button onClick={() => setShowAddCollector(true)}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Add Collector
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Total Revenue</p>
                <p className="text-3xl font-bold">{stats.totalRevenue.toLocaleString()} XAF</p>
                <p className="text-sm text-green-100 mt-1">+12% from last month</p>
              </div>
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Clients</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalClients}</p>
              </div>
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Collectors</p>
                <p className="text-3xl font-bold text-gray-900">{stats.activeCollectors}/{stats.totalCollectors}</p>
              </div>
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Requests</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingRequests}</p>
              </div>
              <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Collectors Management */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Collector Management</CardTitle>
          <Badge variant="success">{stats.activeCollectors} active</Badge>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Contact</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Area</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Rating</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Jobs</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {collectors.map((collector) => (
                  <tr key={collector.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm">
                          {collector.name[0]}
                        </div>
                        <span className="font-medium">{collector.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{collector.phone}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{collector.area}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span>{collector.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{collector.jobs}</td>
                    <td className="py-3 px-4">
                      <Badge variant={collector.status === "active" ? "success" : "danger"}>
                        {collector.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="ghost">Edit</Button>
                        <Button size="sm" variant="ghost" className="text-red-600">
                          {collector.status === "active" ? "Suspend" : "Activate"}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((txn) => (
              <div key={txn.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{txn.id}</p>
                    <p className="text-sm text-gray-600">{txn.client} → {txn.collector}</p>
                    <p className="text-xs text-gray-500">{txn.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{txn.amount.toLocaleString()} XAF</p>
                    <p className="text-sm text-green-600">Admin: {txn.adminShare.toLocaleString()} XAF</p>
                  </div>
                  <Badge variant={txn.status === "completed" ? "success" : "warning"}>
                    {txn.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Collector Modal */}
      <Modal isOpen={showAddCollector} onClose={() => setShowAddCollector(false)} title="Add New Collector" size="md">
        <form className="space-y-4">
          <Input label="Full Name" placeholder="Enter collector's full name" />
          <Input label="Email" type="email" placeholder="Enter email address" />
          <Input label="Phone" type="tel" placeholder="+237 600 000 000" />
          <Input label="Service Area" placeholder="e.g., Yaoundé Center" />
          <Input label="License Number" placeholder="Business license number" />
          <Input label="Vehicle Information" placeholder="Vehicle type and plate number" />
          <div className="flex space-x-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddCollector(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowAddCollector(false)}>Add Collector</Button>
          </div>
        </form>
      </Modal>

      {/* Pricing Modal */}
      <Modal isOpen={showPricing} onClose={() => setShowPricing(false)} title="Pricing Configuration" size="lg">
        <div className="space-y-4">
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <p className="text-sm text-yellow-800">
              <strong>Revenue Split:</strong> 60% Admin | 40% Collector
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-gray-500">General Waste (per kg)</p>
              <p className="text-xl font-bold">100 XAF</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-gray-500">Recyclable (per kg)</p>
              <p className="text-xl font-bold">50 XAF</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-gray-500">Hazardous (per kg)</p>
              <p className="text-xl font-bold">250 XAF</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-gray-500">Organic (per kg)</p>
              <p className="text-xl font-bold">75 XAF</p>
            </div>
          </div>
          <div className="flex space-x-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setShowPricing(false)}>Close</Button>
            <Button className="flex-1" onClick={() => setShowPricing(false)}>Save Changes</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
