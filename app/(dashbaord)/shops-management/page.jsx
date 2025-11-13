"use client";
import React, { useState, useMemo } from "react";
import ReusableTable from "@/components/Reusble/ReusbaleTables";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Edit,
  DollarSign,
  Gift,
  Search,
  Filter,
  Plus,
  Star,
} from "lucide-react";
import AddShopsManagementModal from "../_components/ShopsManagement/AddShopsManagementModal";
import {
  useGetAllReviewsQuery,
  useAddProvidersMutation,
} from "@/rtk/features/all-apis/shop-management/shopManagement";
import toast from "react-hot-toast";

export default function ShopsManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading, isError } = useGetAllReviewsQuery();
  const shopsData = Array.isArray(data?.data?.shops) ? data.data.shops : [];

  const [addProvider] = useAddProvidersMutation();

  const handleAddProvider = async (providerData) => {
    try {
      const res = await addProvider(providerData).unwrap();
      setIsModalOpen(false);
      if (res.success) {
        toast.success(res.message || "Provider added successfully");
      }
    } catch (error) {
      console.error("Failed to add Provider.", error);
      toast.success(res.message || "Failed to add Provider.");
    }
  };

  // ✅ Table Headers
  const headers = [
    { label: "Business Name", key: "provider", sortable: true },
    { label: "Contact", key: "contact", sortable: false },
    { label: "Location", key: "location", sortable: true },
    { label: "Performance", key: "performance", sortable: false },
    { label: "Status", key: "status", sortable: true },
    { label: "Action", key: "action", sortable: false },
  ];

  // ✅ Filter shops by provider name or location
  const filteredShops = useMemo(() => {
    return shopsData.filter((shop) => {
      const name = shop.provider?.name?.toLowerCase() || "";
      const location = shop.provider?.location?.toLowerCase() || "";
      return (
        name.includes(searchTerm.toLowerCase()) ||
        location.includes(searchTerm.toLowerCase())
      );
    });
  }, [shopsData, searchTerm]);

  // ✅ Render each cell properly
  const renderCell = (item, header) => {
    switch (header.key) {
      case "provider":
        return (
          <div className="flex items-center gap-3">
            <img
              src={item.provider?.image || "/default-avatar.png"}
              alt={item.provider?.name || "Shop"}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">
                {item.provider?.name || "Unnamed Shop"}
              </h3>
              <p className="text-xs text-gray-500">
                ID: {item.id?.slice(0, 8) || "N/A"}
              </p>
            </div>
          </div>
        );

      case "contact":
        return (
          <div className="space-y-1">
            <p className="text-sm text-gray-900">
              Amount: ${item.contact?.amount ?? 0}
            </p>
            <p className="text-xs text-gray-500">
              Since: {item.contact?.since || "N/A"}
            </p>
          </div>
        );

      case "location":
        return (
          <p className="text-sm font-medium text-gray-900">
            {item.provider?.location || "N/A"}
          </p>
        );

      case "performance":
        return (
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-gray-900">
                {item.performance?.rating || 0}
              </span>
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
            </div>
            <p className="text-xs text-gray-500">
              {item.performance?.jobs || 0} Jobs
            </p>
            <p className="text-xs text-gray-500">
              ${item.performance?.earnings?.toLocaleString() || 0} Earnings
            </p>
          </div>
        );

      case "status":
        const status = item.status || "inactive";
        const getStatusStyles = (status) => {
          switch (status.toLowerCase()) {
            case "active":
              return "bg-green-100 text-green-600";
            case "inactive":
              return "bg-gray-100 text-gray-600";
            case "pending":
              return "bg-yellow-100 text-yellow-600";
            default:
              return "bg-gray-100 text-gray-600";
          }
        };
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(
              status
            )}`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );

      case "action":
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-gray-100"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => console.log("Edit shop:", item.id)}
              >
                <Edit className="mr-2 h-4 w-4" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => console.log("Price caps for shop:", item.id)}
              >
                <DollarSign className="mr-2 h-4 w-4" /> Individual Price Caps
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  console.log("Create promotion for shop:", item.id)
                }
              >
                <Gift className="mr-2 h-4 w-4" /> Create Promotions
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );

      default:
        return null;
    }
  };

  if (isError) {
    return (
      <div className="text-red-500 text-center py-12">
        Failed to load shops.
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 bg-white rounded-lg p-6 border border-[#E9E9E9]">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-7">
          <h1 className="text-lg font-semibold">Service Providers</h1>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#1E90FF] hover:bg-[#1E90FF]/80 cursor-pointer text-white px-4 py-2"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Providers
          </Button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search Service Providers"
              className="pl-10 w-full rounded-2xl bg-gray-100"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="px-4 py-2">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </Button>
        </div>
      </div>

      {/* Table */}
      <ReusableTable
        headers={headers}
        isLoading={isLoading}
        data={filteredShops}
        itemsPerPage={8}
        itemsPerPageOptions={[8, 16, 24, 32]}
        showPagination
        showCheckbox={false}
        customCellRenderer={renderCell}
        emptyStateMessage={isLoading ? "Loading..." : "No shops found."}
      />

      {/* Add Provider Modal */}
      <AddShopsManagementModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddProvider}
      />
    </div>
  );
}
