'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import { useGetAllDashboardQuery } from '@/rtk/features/all-apis/admin/dashboard'; // adjust import path
import { Skeleton } from '@/components/ui/skeleton';

export default function BusiestLocations() {
  const { data, isLoading, isError } = useGetAllDashboardQuery();

  if (isLoading) return (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
  if (isError) return <p>Error loading locations.</p>;

  // Assuming API returns: data.locations = [{ id, name, value }]
  const locations = data?.locations || [];

  return (
    <div className="bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <h3 className="text-lg font-semibold text-[#1D1F2C] mb-6">
        Busiest locations
      </h3>

      <div className="space-y-4">
        {locations.map(item => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4"
          >
            {/* Left: location */}
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#1141CB1A] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 " />
              </div>
              <span className="text-sm font-medium text-[#1E90FF] hover:underline cursor-pointer break-words">
                {item.name}
              </span>
            </div>

            {/* Right: progress bar + value */}
            <div className="flex items-center gap-3 w-full sm:max-w-[50%]">
              <div className="relative h-3 w-full bg-[#E5E7EB] rounded-full overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-3 bg-[#1E90FF] rounded-full"
                  style={{ width: `${item.value}%` }}
                />
              </div>
              <span className="text-sm text-[#667085] w-8 text-right flex-shrink-0">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
