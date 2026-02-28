"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";

export default function CollectorDashboard() {
  const [showRequest, setShowRequest] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [isAvailable, setIsAvailable] = useState(true);

  const [requests] = useState([
    { id: "1", type: "General Waste", volume: "Small", address: "123 Main St, Yaoundé", client: "Alice M.", phone: "+237 600 000 001", price: 5000, scheduled: "2026-03-01 09:00" },
    { id: "2", type: "Recyclable", volume: "Medium", address: "456 Oak Ave, Yaoundé", client: "Bob K.", phone: "+237 600 000 002", price: 7500, scheduled: "2026-03-01 11:00" },
    { id: "3", type: "Organic", volume: "Large", address: "789 Pine Rd, Yaoundé", client: "Carol S.", phone: "+237 600 000 003", price: 10000, scheduled: "2026-03-02 08:00" },
  ]);

  const [myJobs] = useState([
    { id: "101", type: "General Waste", address: "321 Elm St", status: "completed", earnings: 4000, date: "2026-02-25" },
    { id: "102", type: "Recyclable", address: "654 Maple Ave", status: "in_progress", earnings: 0, date: "2026-02-28" },
  ]);

  const earnings = {
    today: 4000,
    week: 25000,
    month: 120000,
    pending: 15000,
  };

  const handleAccept = (request: any) => {
    setSelectedRequest(request);
    setShowRequest(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Collector Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your collection jobs and earnings</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Availability:</span>
            <Button
              variant={isAvailable ? "primary" : "outline"}
              size="sm"
              onClick={() => setIsAvailable(!isAvailable)}
            >
              {isAvailable ? "Online" : "Offline"}
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Earnings</p>
                <p className="text-2xl font-bold text-green-600">{earnings.today.toLocaleString()} XAF</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <p className="text-sm text-gray-600">This Week</p>
                <p className="text-2xl font-bold text-gray-900">{earnings.week.toLocaleString()} XAF</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-gray-900">{earnings.month.toLocaleString()} XAF</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Payment</p>
                <p className="text-2xl font-bold text-yellow-600">{earnings.pending.toLocaleString()} XAF</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Available Requests */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>New Requests</CardTitle>
          <Badge variant="warning">{requests.length} pending</Badge>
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
                    <p className="font-medium text-gray-900">{request.type} - {request.volume}</p>
                    <p className="text-sm text-gray-600">{request.address}</p>
                    <p className="text-xs text-gray-500">Client: {request.client} • {request.scheduled}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <p className="font-semibold text-green-600">{request.price.toLocaleString()} XAF</p>
                  <Button size="sm" onClick={() => handleAccept(request)}>View</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* My Jobs */}
      <Card>
        <CardHeader>
          <CardTitle>My Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{job.type}</p>
                    <p className="text-sm text-gray-600">{job.address}</p>
                    <p className="text-xs text-gray-500">{job.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant={job.status === "completed" ? "success" : "info"}>
                    {job.status.replace("_", " ")}
                  </Badge>
                  {job.status === "completed" && (
                    <p className="font-semibold text-green-600">+{job.earnings.toLocaleString()} XAF</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Request Details Modal */}
      <Modal isOpen={showRequest} onClose={() => setShowRequest(false)} title="Request Details" size="md">
        {selectedRequest && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Waste Type</p>
                <p className="font-medium">{selectedRequest.type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Volume</p>
                <p className="font-medium">{selectedRequest.volume}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Client</p>
                <p className="font-medium">{selectedRequest.client}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium">{selectedRequest.phone}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="font-medium">{selectedRequest.address}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Scheduled</p>
              <p className="font-medium">{selectedRequest.scheduled}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex justify-between items-center">
                <p className="text-sm text-green-800">Your Earnings (40%)</p>
                <p className="text-xl font-bold text-green-700">{(selectedRequest.price * 0.4).toLocaleString()} XAF</p>
              </div>
              <p className="text-xs text-green-600 mt-1">Admin takes 60% ({(selectedRequest.price * 0.6).toLocaleString()} XAF)</p>
            </div>
            <div className="flex space-x-3 pt-4">
              <Button variant="danger" className="flex-1" onClick={() => setShowRequest(false)}>Decline</Button>
              <Button className="flex-1" onClick={() => setShowRequest(false)}>Accept Job</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
