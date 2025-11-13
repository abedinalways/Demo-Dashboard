'use client';
import React, { useState, useMemo } from 'react';
import { useGetAllBookingsQuery } from '@/rtk/features/all-apis/booking-management/bookingManagement';
import ReusableTable from '@/components/Reusble/ReusbaleTables';
import { Input } from '@/components/ui/input';
import { Edit, Trash2, Eye } from 'lucide-react';

export default function AllBookings({ activeTab = 'all' }) {
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ Fetch data via RTK Query
  const { data, isLoading, isError } = useGetAllBookingsQuery();

  const bookings = Array.isArray(data?.data) ? data.data : [];

  // ✅ Filter bookings
  const filteredBookings = useMemo(() => {
    let filtered = bookings;

    switch (activeTab) {
      case 'scheduled':
        filtered = filtered.filter(b => b.status === 'Scheduled');
        break;
      case 'ongoing':
        filtered = filtered.filter(b => b.status === 'Complete');
        break;
      case 'cancelled':
        filtered = filtered.filter(b => b.status === 'Canceled');
        break;
      default:
        break;
    }

    if (searchTerm.trim()) {
      const lowerSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(
        b =>
          b.bookingId?.toLowerCase().includes(lowerSearch) ||
          b.fullName?.toLowerCase().includes(lowerSearch) ||
          b.service?.toLowerCase().includes(lowerSearch) ||
          b.vehicleModel?.toLowerCase().includes(lowerSearch)
      );
    }

    return filtered;
  }, [bookings, activeTab, searchTerm]);

  const headers = [
    { label: 'Booking ID', key: 'bookingId', sortable: true },
    { label: 'Customer', key: 'fullName', sortable: true },
    { label: 'Service', key: 'service', sortable: true },
    { label: 'Vehicle', key: 'vehicle', sortable: false },
    { label: 'Date & Time', key: 'date', sortable: true },
    { label: 'Washer', key: 'washer', sortable: true },
    { label: 'Status', key: 'status', sortable: true },
    { label: 'Earning', key: 'amount', sortable: true },
    { label: 'Actions', key: 'actions', sortable: false },
  ];

  const actions = [
    {
      label: 'View Details',
      icon: <Eye className="mr-2 h-4 w-4" />,
      onClick: b => alert(`Viewing ${b.bookingId}`),
    },
    {
      label: 'Edit Booking',
      icon: <Edit className="mr-2 h-4 w-4" />,
      onClick: b => alert(`Editing ${b.bookingId}`),
    },
    {
      label: 'Delete Booking',
      icon: <Trash2 className="mr-2 h-4 w-4" />,
      onClick: b => alert(`Deleting ${b.bookingId}`),
      variant: 'destructive',
    },
  ];

  const renderCell = (item, header) => {
    if (header.key === 'vehicle') {
      return (
        <div className="flex flex-col">
          <span>{item.vehicleModel}</span>
          <span className="text-xs text-gray-500">{item.vehiclePlate}</span>
        </div>
      );
    }

    if (header.key === 'date') {
      return (
        <div className="flex flex-col">
          <span>{item.date}</span>
          <span className="text-xs text-gray-500">{item.time}</span>
        </div>
      );
    }

    if (header.key === 'service') {
      const [title, sub] = (item.service || '').split('\n');
      return (
        <div className="flex flex-col">
          <span>{title}</span>
          {sub && <span className="text-xs text-gray-500">{sub}</span>}
        </div>
      );
    }

    if (header.key === 'status') {
      const statusClass =
        {
          Scheduled: 'bg-blue-100 text-blue-600',
          Complete: 'bg-green-100 text-green-600',
          Canceled: 'bg-red-100 text-red-600',
        }[item.status] || 'bg-gray-100 text-gray-600';

      return (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClass}`}
        >
          {item.status}
        </span>
      );
    }

    return item[header.key];
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <h2 className="text-lg font-semibold">All Bookings</h2>
        <Input
          type="text"
          placeholder="Search bookings..."
          className="w-full md:w-1/3"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {isError ? (
        <p className="text-red-500">
          Failed to load bookings. Please log in again.
        </p>
      ) : (
        <ReusableTable
          headers={headers}
          isLoading={isLoading}
          data={filteredBookings}
          itemsPerPage={8}
          itemsPerPageOptions={[8, 16, 24, 32]}
          showPagination
          showCheckbox={false}
          customCellRenderer={renderCell}
          actions={actions}
          emptyStateMessage={isLoading ? 'Loading...' : 'No bookings found.'}
        />
      )}
    </div>
  );
}
