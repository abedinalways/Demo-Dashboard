'use client';
import React, { useState, useEffect, useMemo } from 'react';
import ReusableTable from '@/components/Reusble/ReusbaleTables';
import { Input } from '@/components/ui/input';
import { Star, MoreVertical } from 'lucide-react';
import { useGetAllPaymentsAndWithdrawsQuery } from '@/rtk/features/all-apis/payment-and-withdrawals/paymentAndWithdraws';


export default function RecentWithdrawalRequests() {
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch API data using RTK Query
  const { data, isLoading, isFetching, error } =
    useGetAllPaymentsAndWithdrawsQuery();

  // Define table headers
  const headers = [
    { label: 'Provider', key: 'provider', sortable: true },
    { label: 'Amount', key: 'amount', sortable: true },
    { label: 'Method', key: 'method', sortable: true },
    { label: 'Rating', key: 'rating', sortable: true },
    { label: 'Status', key: 'status', sortable: true },
    { label: 'Actions', key: 'actions', sortable: false },
  ];

  // Filter data based on search
  const filteredData = useMemo(() => {
    if (!data?.withdrawRequests) return [];
    return data.withdrawRequests.filter(item =>
      item.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  // Render each cell
  const renderCell = (item, header) => {
    if (header.key === 'provider') {
      return (
        <div className="flex items-center gap-3">
          <img
            src={item.avatar || '/default-avatar.png'}
            alt={item.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="font-medium text-gray-900">{item.name}</span>
        </div>
      );
    }

    if (header.key === 'amount') {
      return (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900">
            ${item.amount?.toFixed(2)}
          </span>
          <span className="text-xs text-gray-500">{item.date || '—'}</span>
        </div>
      );
    }

    if (header.key === 'method') {
      return <span className="font-medium text-gray-900">{item.method}</span>;
    }

    if (header.key === 'rating') {
      return (
        <div className="flex items-center gap-1">
          <span className="font-semibold text-gray-900">
            {item.rating || '—'}
          </span>
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
        </div>
      );
    }

    if (header.key === 'status') {
      const getStatusStyles = status => {
        switch (status) {
          case 'Pending':
            return 'bg-orange-100 text-orange-600';
          case 'Approved':
            return 'bg-green-100 text-green-600';
          case 'Flagged':
            return 'bg-red-100 text-red-600';
          case 'Rejected':
            return 'bg-gray-100 text-gray-600';
          default:
            return 'bg-gray-100 text-gray-600';
        }
      };

      return (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(
            item.status
          )}`}
        >
          {item.status}
        </span>
      );
    }

    if (header.key === 'actions') {
      return (
        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
          <MoreVertical className="w-4 h-4 text-gray-500" />
        </button>
      );
    }

    return undefined;
  };

  return (
    <div className="w-full space-y-4 bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-8/12">
          <h2 className="text-lg font-semibold">Recent Withdrawal Requests</h2>
        </div>
        <div className="w-full md:w-4/12">
          <Input
            type="text"
            className="w-full"
            placeholder="Search requests..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <ReusableTable
        headers={headers}
        isLoading={isLoading || isFetching}
        data={filteredData}
        itemsPerPage={8}
        itemsPerPageOptions={[8, 16, 24, 32]}
        showPagination
        showCheckbox={false}
        customCellRenderer={renderCell}
        emptyStateMessage={
          isLoading
            ? 'Loading...'
            : error
            ? 'Failed to load data.'
            : 'No withdrawal requests found.'
        }
      />
    </div>
  );
}
