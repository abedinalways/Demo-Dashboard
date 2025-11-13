'use client';
import React, { useState, useMemo } from 'react';
import ReusableTable from '@/components/Reusble/ReusbaleTables';
import { Input } from '@/components/ui/input';
import { useGetAllPaymentsAndWithdrawsQuery } from '@/rtk/features/all-apis/payment-and-withdrawals/paymentAndWithdraws';


export default function PaymentHistory() {
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ Fetch data from backend
  const { data, isLoading, isFetching, error } =
    useGetAllPaymentsAndWithdrawsQuery();

  // ✅ Table headers
  const headers = [
    { label: 'Date & Time', key: 'dateTime', sortable: true },
    { label: 'Provider', key: 'provider', sortable: true },
    { label: 'Amount', key: 'amount', sortable: true },
    { label: 'Method', key: 'method', sortable: true },
    { label: 'Status', key: 'status', sortable: true },
    { label: 'Transaction ID', key: 'transactionId', sortable: true },
    { label: 'Fee', key: 'fee', sortable: true },
  ];

  // ✅ Format & filter data
  const formattedData = useMemo(() => {
    if (!data?.paymentHistory) return [];

    return data.paymentHistory
      .filter(item =>
        item.provider?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .map(item => ({
        ...item,
        date: item.date || new Date(item.createdAt).toLocaleDateString(),
        time: item.time || new Date(item.createdAt).toLocaleTimeString(),
      }));
  }, [data, searchTerm]);

  // ✅ Custom cell rendering
  const renderCell = (item, header) => {
    if (header.key === 'dateTime') {
      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">{item.date}</span>
          <span className="text-xs text-gray-500">{item.time}</span>
        </div>
      );
    }

    if (header.key === 'provider') {
      return (
        <div className="flex items-center gap-3">
          <img
            src={item.avatar || '/default-avatar.png'}
            alt={item.provider}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="font-medium text-gray-900">{item.provider}</span>
        </div>
      );
    }

    if (header.key === 'amount') {
      return (
        <span className="font-semibold text-gray-900">
          ${item.amount?.toFixed(2)}
        </span>
      );
    }

    if (header.key === 'method') {
      return <span className="font-medium text-gray-900">{item.method}</span>;
    }

    if (header.key === 'status') {
      const getStatusStyles = status => {
        switch (status) {
          case 'Complete':
            return 'bg-green-100 text-green-600';
          case 'Pending':
            return 'bg-orange-100 text-orange-600';
          case 'Failed':
            return 'bg-red-100 text-red-600';
          case 'Cancelled':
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

    if (header.key === 'transactionId') {
      return (
        <span className="font-mono text-sm text-gray-600">
          {item.transactionId}
        </span>
      );
    }

    if (header.key === 'fee') {
      return (
        <span className="font-medium text-gray-900">
          ${item.fee?.toFixed(2)}
        </span>
      );
    }

    return undefined;
  };

  return (
    <div className="w-full space-y-4 bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-8/12">
          <h2 className="text-lg font-semibold">Payment History</h2>
        </div>
        <div className="w-full md:w-4/12">
          <Input
            type="text"
            className="w-full"
            placeholder="Search payments..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <ReusableTable
        headers={headers}
        isLoading={isLoading || isFetching}
        data={formattedData}
        itemsPerPage={8}
        itemsPerPageOptions={[8, 16, 24, 32]}
        showPagination
        showCheckbox={false}
        customCellRenderer={renderCell}
        emptyStateMessage={
          isLoading
            ? 'Loading...'
            : error
            ? 'Failed to load payment history.'
            : 'No payment history found.'
        }
      />
    </div>
  );
}
