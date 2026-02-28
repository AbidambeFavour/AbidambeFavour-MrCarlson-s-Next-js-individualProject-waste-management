"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";

export default function ClientDashboard() {
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [requests, setRequests] = useState([
    { id: "1", type: "General Waste", volume: "Small", address: "123 Main St", status: "pending", price: 5000, date: "2026-03-01" },
    { id: "2", type: "Recyclable", volume: "Medium", address: "456 Oak Ave", status: "completed", price: 7500, date: "2026-02-25" },
    { id: "3", type: "Organic", volume: "Large", address: "789 Pine Rd", status: "in_progress", price: 10000, date: "2026-02-28" },
  ]);

  const [collectors] = useState([
    { id: "1", name: "John Doe", rating: 4.8, jobs: 234, area: "Yaoundé Center", available: true },
    { id: "2", name: "Maria Kim", rating: 4.9, jobs: 567, area: "Yaoundé North", available: true },
    { id: "3", name: "Paul Smith", rating: 4.5, jobs: 123, area: "Yaoundé South", available: false },
  ]);

  const statusColors: Record<string, string> = {
    pending: "warning",
    accepted: "info",
    in_progress: "info",
    completed: "success",
    cancelled: "danger",
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Client Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your waste collection requests</p>
        </div>
        <Button onClick={() => setShowNewRequest(true)}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Request
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Requests</p>
                <p className="text-2xl font-bold text-gray-900">{requests.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{requests.filter(r => r.status === "pending").length}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{requests.filter(r => r.status === "in_progress").length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{requests.filter(r => r.status === "completed").length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{request.type}</p>
                    <p className="text-sm text-gray-600">{request.address}</p>
                    <p className="text-xs text-gray-500">{request.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <p className="font-semibold text-gray-900">{request.price.toLocaleString()} XAF</p>
                  <Badge variant={statusColors[request.status] as any}>{request.status.replace("_", " ")}</Badge>
                  {request.status === "completed" && (
                    <Button size="sm" variant="outline">Rate</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Available Collectors */}
      <Card>
        <CardHeader>
          <CardTitle>Available Collectors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {collectors.map((collector) => (
              <div key={collector.id} className="p-4 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
                      {collector.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{collector.name}</p>
                      <p className="text-xs text-gray-500">{collector.area}</p>
                    </div>
                  </div>
                  <Badge variant={collector.available ? "success" : "danger"}>
                    {collector.available ? "Online" : "Offline"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-medium">{collector.rating}</span>
                  </div>
                  <p className="text-sm text-gray-500">{collector.jobs} jobs</p>
                </div>
                <Button className="w-full mt-3" variant={collector.available ? "primary" : "outline"} disabled={!collector.available}>
                  Select Collector
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* New Request Modal */}
      <Modal isOpen={showNewRequest} onClose={() => setShowNewRequest(false)} title="Create New Request" size="lg">
        <form className="space-y-4">
          <Select
            label="Waste Type"
            options={[
              { value: "general", label: "General Waste" },
              { value: "recyclable", label: "Recyclable Waste" },
              { value: "hazardous", label: "Hazardous Waste" },
              { value: "organic", label: "Organic Waste" },
            ]}
          />
          <Select
            label="Volume"
            options={[
              { value: "small", label: "Small (1-10 kg)" },
              { value: "medium", label: "Medium (10-50 kg)" },
              { value: "large", label: "Large (50-100 kg)" },
              { value: "xlarge", label: "Extra Large (100+ kg)" },
            ]}
          />
          <Input label="Address" placeholder="Enter your pickup address" />
          <Input label="Scheduled Date" type="date" />
          <Input label="Scheduled Time" type="time" />
          <Textarea label="Special Instructions" placeholder="Any special instructions..." />
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Estimated Price:</strong> 5,000 - 15,000 XAF (will be confirmed by collector)
            </p>
          </div>
          <div className="flex space-x-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setShowNewRequest(false)}>Cancel</Button>
            <Button className="flex-1" onClick={() => setShowNewRequest(false)}>Submit Request</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
