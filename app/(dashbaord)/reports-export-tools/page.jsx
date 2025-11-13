'use client';
// import React from 'react';
import * as React from 'react';
import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';

import { SlidersHorizontal } from 'lucide-react';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectTrigger,
  SelectItem,
  SelectLabel,
  SelectValue,
} from '@/components/ui/select';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import AllBookings from '../_components/BookingManagement/AllBookings';
import { Button } from '@/components/ui/button';
import ServiceProviderEarnings from './ServiceProviderEarnings';
import ServiceProviderEarningsSecondTable from './ServiceProviderEarningsSecondTable';
export default function ReportsExportTools() {
    const [date, setDate] = useState();
    const [activeTab, setActiveTab] = useState("all")
  return (
    <div>
      {/* Filter Reports */}
      <div className="bg-white rounded-xl p-4">
        <span className="flex gap-4 font-bold text-2xl items-center">
          <SlidersHorizontal /> Filter Reports
        </span>
        <div className="mt-3 grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Start Date */}
          <Select>
            <SelectTrigger className="max-w-[280px] w-full">
              <SelectValue placeholder="Start Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border shadow-sm"
                  captionLayout="dropdown"
                />
              </SelectGroup>
            </SelectContent>
          </Select>
          {/* End Date */}
          <Select>
            <SelectTrigger className="max-w-[280px] w-full">
              <SelectValue placeholder="End Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border shadow-sm"
                  captionLayout="dropdown"
                />
              </SelectGroup>
            </SelectContent>
          </Select>
          {/* Status */}
          <Select>
            <SelectTrigger className="max-w-[280px] w-full">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Status</SelectLabel>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          {/* Service Type */}
          <Select>
            <SelectTrigger className="max-w-[280px] w-full">
              <SelectValue placeholder="Service Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Service Type</SelectLabel>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          {/* All Providers */}
          <Select>
            <SelectTrigger className="max-w-[280px] w-full">
              <SelectValue placeholder="All Providers" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>All Providers</SelectLabel>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* Booking Management */}
      <div className="space-y-4 bg-white rounded-lg p-5 mt-12">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full "
        >
          <div className="flex justify-between">
            <TabsList>
              <TabsTrigger value="all">All Bookings</TabsTrigger>
              <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
              <TabsTrigger value="ongoing">Ongoing Completed</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            </TabsList>
            <Button className="bg-[#1E90FF] hover:bg-[#1E90FF]">
              Export CSV
            </Button>
          </div>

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
      {/* Service Provider Earnings */}

      <div className="mt-12">
        <ServiceProviderEarnings />
      </div>
      <div className="mt-12">
        <ServiceProviderEarningsSecondTable />
      </div>
    </div>
  );
}
