'use client';
import React from 'react';
import ReusableTable from '@/components/Reusble/ReusbaleTables';
import { Star, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetAllEarningDetailsQuery } from '@/rtk/features/all-apis/report/report';

export default function ServiceProviderEarnings() {
  const { data, isLoading, isError } = useGetAllEarningDetailsQuery();

  const headers = [
    { label: 'Provider', key: 'provider', sortable: true },
    { label: 'Total Earnings', key: 'totalEarnings', sortable: true },
    { label: 'Platform fee', key: 'platformFee', sortable: true },
    { label: 'Net Earning', key: 'netEarning', sortable: true },
    { label: 'Booking', key: 'booking', sortable: true },
    { label: 'Period', key: 'period', sortable: true },
  ];

  // Get data from API
  const serviceProviders = data?.data || [];

  const renderCell = (item, header) => {
    if (header.key === 'provider') {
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
    }

    if (header.key === 'totalEarnings') {
      return (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900">
            ${item.totalEarnings?.toFixed(2)}
          </span>
          <span className="text-xs text-gray-500">
            Since {item.earningsSince}
          </span>
        </div>
      );
    }

    if (header.key === 'platformFee') {
      return (
        <span className="font-semibold text-gray-900">
          ${item.platformFee?.toFixed(2)}
        </span>
      );
    }

    if (header.key === 'netEarning') {
      return (
        <span className="font-medium text-gray-900">${item.netEarning}</span>
      );
    }

    if (header.key === 'booking') {
      return (
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-900">{item.booking}</span>
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
        </div>
      );
    }

    if (header.key === 'period') {
      return (
        <div className="flex items-center gap-1">
          <TrendingUp className="w-4 h-4 text-green-500" />
          <span className="text-sm font-medium text-green-600">
            {item.period}
          </span>
        </div>
      );
    }

    return undefined;
  };

  return (
    <div className="w-full space-y-4 bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-8/12">
          <h2 className="text-lg font-semibold">Service Provider Earnings</h2>
        </div>
        <div>
          <Button className="bg-[#1E90FF] hover:bg-[#1E90FF]/80 text-white px-4 py-2">
            Export CSV
          </Button>
        </div>
      </div>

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
          isLoading ? 'Loading...' : 'No service providers found.'
        }
      />
    </div>
  );
}
