"use client"
import React, { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import AllBookings from "../_components/BookingManagement/AllBookings"

export default function BookingManagement() {
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="space-y-4 bg-white rounded-lg p-5 ">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full ">
        <TabsList>
          <TabsTrigger value="all">All Bookings</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="ongoing">Ongoing Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <div className="mt-5">
          <TabsContent value="all">
            <AllBookings activeTab={activeTab} />
          </TabsContent>
          <TabsContent value="scheduled">
            <AllBookings activeTab={activeTab} />
          </TabsContent>
          <TabsContent value="ongoing">
            <AllBookings activeTab={activeTab} />
          </TabsContent>
          <TabsContent value="cancelled">
            <AllBookings activeTab={activeTab} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
