'use client';
import React, { useMemo } from 'react';
import { Users, DollarSign, Clock, AlertTriangle } from 'lucide-react';
import { useGetAllPaymentsAndWithdrawsQuery } from '@/rtk/features/all-apis/payment-and-withdrawals/paymentAndWithdraws';


export default function CardData() {
  // 🔹 Fetch data via RTK Query
  const { data, isLoading, isError } = useGetAllPaymentsAndWithdrawsQuery();

  // 🔹 Safely extract and transform data
  const dashboardData = useMemo(() => {
    if (!data || typeof data !== 'object') return [];

    const stats = data?.data || {};

    return [
      {
        id: 1,
        title: 'Total Users',
        value: stats.totalUsers ?? 0,
        icon: Users,
        bgColor: 'bg-blue-100',
        iconColor: 'text-blue-600',
      },
      {
        id: 2,
        title: 'Total Earnings',
        value: `$${stats.totalEarnings ?? 0}`,
        icon: DollarSign,
        bgColor: 'bg-green-100',
        iconColor: 'text-green-600',
      },
      {
        id: 3,
        title: 'Pending Bookings',
        value: stats.pendingBookings ?? 0,
        icon: Clock,
        bgColor: 'bg-yellow-100',
        iconColor: 'text-yellow-600',
      },
      {
        id: 4,
        title: 'Cancelled Orders',
        value: stats.cancelledOrders ?? 0,
        icon: AlertTriangle,
        bgColor: 'bg-red-100',
        iconColor: 'text-red-600',
      },
    ];
  }, [data]);

  // 🔹 Handle loading and error states
  if (isLoading) {
    return (
      <p className="text-gray-500 text-center">Loading dashboard data...</p>
    );
  }

  if (isError) {
    return (
      <p className="text-red-500 text-center">Failed to load dashboard data.</p>
    );
  }

  // 🔹 Render cards
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-roboto">
      {dashboardData.map(card => {
        const IconComponent = card.icon;
        return (
          <div
            key={card.id}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4 mb-4">
              <div
                className={`w-12 h-12 ${card.bgColor} rounded-full flex items-center justify-center`}
              >
                <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
              </div>
              <div>
                <p className="text-lg font-medium text-gray-700">
                  {card.title}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-3xl font-bold text-gray-900">{card.value}</h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}
