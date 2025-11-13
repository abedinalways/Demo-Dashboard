'use client';

import React from 'react';
import { useGetAllDashboardQuery } from '@/rtk/features/all-apis/admin/dashboard'; 
import { Skeleton } from '@/components/ui/skeleton';

export default function PendingWithdrawals() {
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
  if (isError) return <p>Error loading pending withdrawals.</p>;

  // Assuming API returns: data.pendingWithdrawals = [{ id, name, method, time, amount }]
  const pendingData = data?.pendingWithdrawals || [];

  return (
    <div className="bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <h3 className="text-lg font-semibold text-[#1D1F2C] mb-4">
        Pending Withdrawals
      </h3>

      <div className="space-y-4">
        {pendingData.map((item, idx) => (
          <div key={idx} className="w-full">
            <div className="flex items-center justify-between bg-[#F8FAFF] rounded-xl px-4 py-4">
              {/* Left content */}
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#151C24]">
                  {item.name}
                  <span className="text-[#667085] font-normal">
                    {' '}
                    ( {item.method} )
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-[#6B7280] flex-wrap">
                  <span>{item.id}</span>
                  <span className="w-1 h-1 bg-[#D1D5DB] rounded-full" />
                  <span>{item.time}</span>
                </div>
              </div>

              {/* Amount */}
              <div className="ml-4 flex-shrink-0 text-sm font-medium text-[#151C24]">
                ${item.amount}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
