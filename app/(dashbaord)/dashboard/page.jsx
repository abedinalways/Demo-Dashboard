import React from 'react';
import DashboardCard from '@/components/Dashboard/MainDashboard/DashboardCard';
import BookingChart from '@/components/Dashboard/MainDashboard/BookingChart';
import TopPerformingBarChart from '@/components/Dashboard/MainDashboard/TopPerformingBarChart';
import Busiestlocations from '@/components/Dashboard/MainDashboard/Busiestlocations';
import PendingWithdrawals from '@/components/Dashboard/MainDashboard/PendingWithdrawals';

export default function Dashboard() {
  return (
    <>
      {/* Dashboard Cards */}
      <div className="mb-8">
        <DashboardCard />
      </div>

      <div className="space-y-6">
        {/* Booking Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BookingChart />
          <TopPerformingBarChart />
        </div>
        {/* Booking Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Busiestlocations />
          <PendingWithdrawals />
        </div>
      </div>
    </>
  );
}
