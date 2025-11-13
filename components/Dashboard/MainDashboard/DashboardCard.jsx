'use client';

import React from 'react';
import {
  TrendingUp,
  Users,
  Calendar,
  CheckCircle,
  DollarSign,
} from 'lucide-react';
import { useGetAllDashboardQuery } from '@/rtk/features/all-apis/admin/dashboard';
import { Skeleton } from '@/components/ui/skeleton';

// Map icon names from API to components
const iconMap = {
  Users: Users,
  Calendar: Calendar,
  CheckCircle: CheckCircle,
  DollarSign: DollarSign,
};

export default function DashboardCard() {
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
  if (isError) return <p>Error loading dashboard data.</p>;

  // Ensure data is an array
  const dashboardItems = Array.isArray(data) ? data : [];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-roboto">
      {dashboardItems.map(card => {
        const IconComponent = iconMap[card.iconName] || Users;

        return (
          <div
            key={card.id}
            className="bg-white rounded-lg p-6 border border-[#E9E9E]"
          >
            {/* Icon and Title */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-[#1141CB1A] rounded-full flex items-center justify-center">
                <IconComponent className="w-5 h-5 text-[#1E90FF]" />
              </div>
              <div>
                <p className="text-lg font-medium text-[#444950]">
                  {card.title}
                </p>
              </div>
            </div>

            {/* Value, Change, Time Period */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <h3 className="text-3xl font-bold text-gray-900">
                  {card.value}
                </h3>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1">
                  <TrendingUp
                    className={`w-4 h-4 ${
                      card.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      card.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {card.change}
                  </span>
                </div>
                <span className="text-xs text-[#93979A]">
                  {card.timePeriod}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
