"use client";

import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetAllDashboardQuery } from "@/rtk/features/all-apis/admin/dashboard";
import { Skeleton } from '@/components/ui/skeleton';

// Custom tooltip for the chart
const CustomTooltip = ({ active, payload, label, selectedPeriod }) => {
  if (active && payload && payload.length) {
    const getLabelText = () => {
      switch (selectedPeriod) {
        case "Daily":
        case "Weekly":
          return `${label}`;
        case "Monthly":
          return `${label} 2025`;
        case "Yearly":
          return `${label}`;
        default:
          return label;
      }
    };

    const getValueText = () => {
      switch (selectedPeriod) {
        case "Daily":
          return `Today: ${payload[0].value}`;
        case "Weekly":
          return `This Week: ${payload[0].value}`;
        case "Monthly":
          return `This Month: ${payload[0].value}`;
        case "Yearly":
          return `This Year: ${payload[0].value}`;
        default:
          return `Value: ${payload[0].value}`;
      }
    };

    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="font-semibold text-gray-900">{getLabelText()}</p>
        <p className="text-sm text-gray-600">{getValueText()}</p>
      </div>
    );
  }
  return null;
};

export default function BookingChart() {
  const [selectedPeriod, setSelectedPeriod] = useState("Monthly");
  const { data, isLoading, isError } = useGetAllDashboardQuery();
  console.log("dashboard data: ", data);
  if (isLoading) return (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
  if (isError) return <p>Error loading chart data.</p>;

  /**
   * Assuming API returns a structure like:
   * {
   *   daily: [{ day: 'Mon', value: 45 }, ...],
   *   weekly: [{ week: 'Week 1', value: 320 }, ...],
   *   monthly: [{ month: 'Jan', value: 230 }, ...],
   *   yearly: [{ year: '2020', value: 1200 }, ...],
   *   summary: { totalValue: 1234, trend: 'up', percentage: 10 }
   * }
   */

  const getChartData = () => {
    switch (selectedPeriod) {
      case "Daily":
        return data.daily || [];
      case "Weekly":
        return data.weekly || [];
      case "Monthly":
        return data.monthly || [];
      case "Yearly":
        return data.yearly || [];
      default:
        return data.monthly || [];
    }
  };

  const getDataKey = () => {
    switch (selectedPeriod) {
      case "Daily":
        return "day";
      case "Weekly":
        return "week";
      case "Monthly":
        return "month";
      case "Yearly":
        return "year";
      default:
        return "month";
    }
  };

  const getTotalValue = () => {
    const chartData = getChartData();
    return chartData.reduce((sum, item) => sum + item.value, 0);
  };

  const chartData = getChartData();
  const dataKey = getDataKey();
  const totalValue = getTotalValue();
  const trend = data.summary?.trend || "up";
  const percentage = data.summary?.percentage || 0;

  const getTitle = () => {
    switch (selectedPeriod) {
      case "Daily":
        return "Bookings - Last 7 Days";
      case "Weekly":
        return "Bookings - Last 7 Weeks";
      case "Monthly":
        return "Bookings - Last Month";
      case "Yearly":
        return "Bookings - Last 6 Years";
      default:
        return "Bookings";
    }
  };

  return (
    <div className="bg-white rounded-lg p-5 border border-[#E9E9E9]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-[#444950] mb-2">
            {getTitle()}
          </h3>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-[#151C24]">
              ${totalValue}K
            </span>
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded-full border ${
                trend === "up"
                  ? "bg-[#4CAF501A] border-[#4CAF50]"
                  : "bg-[#FF00001A] border-[#FF0000]"
              }`}
            >
              <span
                className={`text-sm font-medium ${
                  trend === "up" ? "text-[#3F9917]" : "text-red-600"
                }`}
              >
                {percentage}%
              </span>
              <TrendingUp
                className={`w-4 h-4 ${
                  trend === "up" ? "text-[#3F9917]" : "text-red-600"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Time Period Selector */}
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-[140px] cursor-pointer">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem className="cursor-pointer" value="Daily">
              Daily
            </SelectItem>
            <SelectItem className="cursor-pointer" value="Weekly">
              Weekly
            </SelectItem>
            <SelectItem className="cursor-pointer" value="Monthly">
              Monthly
            </SelectItem>
            <SelectItem className="cursor-pointer" value="Yearly">
              Yearly
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Chart */}
      <div className="h-[450px] w-full overflow-x-auto">
        <div className="min-w-[600px] h-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey={dataKey}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#666" }}
                interval="preserveStartEnd"
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#666" }}
                width={40}
                domain={
                  selectedPeriod === "Yearly"
                    ? [
                        0,
                        Math.max(...chartData.map((item) => item.value)) * 1.2,
                      ]
                    : [
                        0,
                        Math.max(...chartData.map((item) => item.value)) * 1.2,
                      ]
                }
              />
              <Tooltip
                content={(props) => (
                  <CustomTooltip {...props} selectedPeriod={selectedPeriod} />
                )}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#1E90FF"
                strokeWidth={3}
                dot={{ fill: "#1E90FF", strokeWidth: 2, r: 4 }}
                activeDot={{
                  r: 6,
                  stroke: "#1E90FF",
                  strokeWidth: 2,
                  fill: "#fff",
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
