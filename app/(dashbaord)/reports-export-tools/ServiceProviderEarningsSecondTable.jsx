'use client';
import React from 'react';
import ReusableTable from '@/components/Reusble/ReusbaleTables';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetAllEarningDetailsQuery } from '@/rtk/features/all-apis/report/report';

export default function ServiceProviderEarnings() {
  const { data, isLoading, isError } = useGetAllEarningDetailsQuery();

  const headers = [
    { label: 'Provider', key: 'provider', sortable: true },
    { label: 'Total Booking', key: 'totalBooking', sortable: true },
    { label: 'Completed', key: 'completed', sortable: true },
    { label: 'Total Earning', key: 'totalEarning', sortable: true },
    { label: 'Avg Rating', key: 'avgRating', sortable: true },
    { label: 'Last Active', key: 'lastActive', sortable: true },
    { label: 'Status', key: 'status', sortable: true },
  ];

  const renderCell = (item, header) => {
    if (header.key === 'provider') {
      return (
        <div className="flex items-center gap-3">
          <img
            src={item.avatar}
            alt={item.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="font-medium text-gray-900">{item.name}</span>
        </div>
      );
    }

    if (header.key === 'totalBooking')
      return <span className="font-semibold">{item.totalBooking}</span>;

    if (header.key === 'completed')
      return <span className="font-semibold">{item.completed}</span>;

    if (header.key === 'totalEarning')
      return <span className="font-semibold">${item.totalEarning}</span>;

    if (header.key === 'avgRating')
      return (
        <div className="flex items-center gap-1">
          <span className="font-semibold">{item.avgRating}</span>
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
        </div>
      );

    if (header.key === 'lastActive')
      return <span className="text-sm font-medium">{item.lastActive}</span>;

    if (header.key === 'status')
      return (
        <span className="text-sm font-medium bg-[#D9FFDB] text-[#4CAF50] px-6 py-1 rounded-xl">
          {item.status}
        </span>
      );

    return undefined;
  };

  if (isError)
    return (
      <div className="p-4 text-red-600 bg-red-50 border border-red-300 rounded-lg">
        Failed to load data.
      </div>
    );

  return (
    <div className="w-full space-y-4 bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <h2 className="text-lg font-semibold">Service Provider Earnings</h2>
        <Button className="bg-[#1E90FF] hover:bg-[#1E90FF]/80 cursor-pointer text-white px-4 py-2">
          Export CSV
        </Button>
      </div>

      <ReusableTable
        headers={headers}
        isLoading={isLoading}
        data={data || []}
        itemsPerPage={8}
        itemsPerPageOptions={[8, 16, 24, 32]}
        showPagination
        showCheckbox={false}
        customCellRenderer={renderCell}
        emptyStateMessage={
          isLoading ? 'Loading...' : 'No service providers found.'
        }
      />
    </div>
  );
}
