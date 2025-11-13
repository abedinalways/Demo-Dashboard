'use client';

import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Star } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useGetAllDashboardQuery } from '@/rtk/features/all-apis/admin/dashboard';
import { Skeleton } from '@/components/ui/skeleton';

// Custom tooltip for BarChart
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="font-semibold text-gray-900">{data.name}</p>
        <p className="text-sm text-gray-600">Jobs: {data.jobs}</p>
        <p className="text-sm text-gray-600">Rating: {data.rating} ⭐</p>
      </div>
    );
  }
  return null;
};

export default function TopPerformingBarChart() {
  const [selectedPeriod, setSelectedPeriod] = useState('Monthly');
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
  if (isError) return <p>Error loading top performers.</p>;

  /**
   * Assuming API returns:
   * {
   *   daily: [{ name, jobs, rating, value }],
   *   weekly: [...],
   *   monthly: [...],
   *   yearly: [...]
   * }
   */

  const getChartData = () => {
    switch (selectedPeriod) {
      case 'Daily':
        return data.daily || [];
      case 'Weekly':
        return data.weekly || [];
      case 'Monthly':
        return data.monthly || [];
      case 'Yearly':
        return data.yearly || [];
      default:
        return data.monthly || [];
    }
  };

  const chartData = getChartData();

  const getTitle = () => {
    switch (selectedPeriod) {
      case 'Daily':
        return 'Top Performing Washers - Today';
      case 'Weekly':
        return 'Top Performing Washers - This Week';
      case 'Monthly':
        return 'Top Performing Washers - This Month';
      case 'Yearly':
        return 'Top Performing Washers - This Year';
      default:
        return 'Top Performing Washers';
    }
  };

  return (
    <div className="bg-white rounded-lg p-5 border border-[#E9E9E9]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-[#444950]">{getTitle()}</h3>

        {/* Time Period Selector */}
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-[140px] cursor-pointer">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Daily">Daily</SelectItem>
            <SelectItem value="Weekly">Weekly</SelectItem>
            <SelectItem value="Monthly">Monthly</SelectItem>
            <SelectItem value="Yearly">Yearly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bar Chart */}
      <div className="h-64 w-full overflow-x-auto mb-6">
        <div className="min-w-[500px] h-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#666' }}
                interval="preserveStartEnd"
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#1D4ED8' }}
                domain={[0, 'dataMax + 10']}
                width={40}
              />
              <Tooltip content={CustomTooltip} />
              <Bar
                dataKey="value"
                fill="#1E90FF"
                radius={[4, 4, 0, 0]}
                maxBarSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ranked List */}
      <div className="space-y-2">
        {chartData.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between px-3 py-2 rounded-md bg-[#F8FAFF] hover:bg-[#F1F5FF] transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[#1E90FF]">
                {index + 1}.
              </span>
              <span className="text-sm font-medium text-[#1E90FF] hover:underline cursor-pointer">
                {item.name}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-[#667085]">{item.jobs} Jobs</span>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-[#151C24]">
                  {item.rating}
                </span>
                <Star className="w-4 h-4 text-[#FDB022] fill-current" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
