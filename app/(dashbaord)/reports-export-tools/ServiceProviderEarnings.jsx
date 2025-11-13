'use client';
import React from 'react';
import ReusableTable from '@/components/Reusble/ReusbaleTables';
import { Star, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetAllEarningDetailsQuery } from '@/rtk/features/all-apis/report/report';
// 👆 adjust import path if your reportApi file is in a different folder

export default function ServiceProviderEarnings() {
  // 🔹 Fetch data from API using RTK Query
  const { data, isLoading, isError } = useGetAllEarningDetailsQuery();

  // 🔹 Define table headers
  const headers = [
    { label: 'Provider', key: 'provider', sortable: true },
    { label: 'Total Earnings', key: 'totalEarnings', sortable: true },
    { label: 'Platform fee', key: 'platformFee', sortable: true },
    { label: 'Net Earning', key: 'netEarning', sortable: true },
    { label: 'Booking', key: 'booking', sortable: true },
    { label: 'Period', key: 'period', sortable: true },
  ];

  // 🔹 Get API data safely
  const serviceProviders = data?.data || [];

  // 🔹 Render table cells dynamically
  const renderCell = (item, header) => {
    switch (header.key) {
      case 'provider':
        return (
          <div className="flex items-center gap-3">
            <img
              src={item.avatar || 'https://i.pravatar.cc/100'}
              alt={item.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="font-medium text-gray-900">{item.name}</span>
          </div>
        );

      case 'totalEarnings':
        return (
          <div className="flex flex-col">
            <span className="font-semibold text-gray-900">
              ${item.totalEarnings?.toFixed(2)}
            </span>
          </div>
        );

      case 'platformFee':
        return (
          <span className="font-semibold text-gray-900">
            ${item.platformFee?.toFixed(2)}
          </span>
        );

      case 'netEarning':
        return (
          <span className="font-medium text-gray-900">
            ${item.netEarning?.toFixed(2)}
          </span>
        );

      case 'booking':
        return (
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-900">{item.booking}</span>
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
          </div>
        );

      case 'period':
        return (
          <div className="flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm font-medium text-green-600">
              {item.period}
            </span>
          </div>
        );

      default:
        return <span>{item[header.key]}</span>;
    }
  };

  return (
    <div className="w-full space-y-4 bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-8/12">
          <h2 className="text-lg font-semibold">Service Provider Earnings</h2>
        </div>
        <div>
          <Button className="bg-[#1E90FF] hover:bg-[#1E90FF]/80 cursor-pointer text-white px-4 py-2">
            Export CSV
          </Button>
        </div>
      </div>

      {/* 🔹 Pass fetched API data into ReusableTable */}
      <ReusableTable
        headers={headers}
        isLoading={isLoading}
        data={serviceProviders}
        itemsPerPage={8}
        itemsPerPageOptions={[8, 16, 24, 32]}
        showPagination
        showCheckbox={false}
        customCellRenderer={renderCell}
        emptyStateMessage={
          isLoading
            ? 'Loading...'
            : isError
            ? 'Failed to fetch data.'
            : 'No service providers found.'
        }
      />
    </div>
  );
}
