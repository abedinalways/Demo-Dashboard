"use client";

import React, { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import ReusableTable from "@/components/Reusble/ReusbaleTables";
import ConfirmModal from "@/components/Shared/ConfirmModal";
import WashersDataTable from "../_components/UserManagement/WashersDataTable";
import {
  useDeleteUserMutation,
  useGetAllUsersQuery,
  useRestoreUserMutation,
  useSuspendUserMutation,
} from "@/rtk/features/all-apis/user-management/userManagement";
import toast from "react-hot-toast";

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState("users");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [queryParams, setQueryParams] = useState({
    page: 1,
  });

  const {
    data: userData,
    isLoading,
    isFetching,
    refetch,
  } = useGetAllUsersQuery(queryParams, { refetchOnMountOrArgChange: true }); // use query params later

  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const [restoreUser, { isLoading: isRestoring }] = useRestoreUserMutation();
  const [suspendUser, { isLoading: isSuspending }] = useSuspendUserMutation();

  const users = userData?.data || [];
  const totalUsers = userData?.meta?.total || 0;

  // Table headers
  const headers = useMemo(
    () => [
      { key: "name", label: "Customer Name", sortable: true },
      { key: "joinDate", label: "Join Date", sortable: true },
      { key: "phone", label: "Phone", sortable: true },
      { key: "email", label: "Email", sortable: true },
      { key: "status", label: "Status", sortable: true },
      { key: "actions", label: "Action", sortable: false },
    ],
    []
  );

  const handleDeleteClick = (item) => {
    // Defer opening the confirm dialog until after the dropdown menu closes
    setTimeout(() => {
      setPendingDelete(item);
      setConfirmOpen(true);
    }, 0);
  };

  const handleConfirmDelete = async () => {
    setConfirmOpen(false);
    if (!pendingDelete?.id) return;

    try {
      const res = await deleteUser({ id: pendingDelete.id }).unwrap();
      toast.success(res?.message || "User deleted successfully.");
      refetch();
    } catch (error) {
      console.error("Failed to delete user:", error);

      const errorMessage =
        typeof error?.data?.message === "string"
          ? error.data.message
          : error?.data?.error || "Failed to delete user.";

      toast.error(errorMessage);
    } finally {
      setPendingDelete(null);
    }
  };

  const handleRestore = async (item) => {
    try {
      const res = await restoreUser({ id: item.id }).unwrap();
      toast.success(res?.message || "User restored successfully.");
      refetch();
    } catch (error) {
      toast.error(error?.data?.message || "Failed to restore user.");
      console.error("Restore error:", error);
    }
  };

  const handleSuspend = async (item) => {
    try {
      const res = await suspendUser({ id: item.id }).unwrap();
      toast.success(res?.message || "User suspend successfully.");
      refetch();
    } catch (error) {
      toast.error(error?.data?.message || "Failed to suspend user.");
      console.error("Suspend error:", error);
    }
  };

  const actions = [
    { label: "Suspend", onClick: handleSuspend },
    { label: "Delete", onClick: handleDeleteClick, variant: "destructive" },
    { label: "Restore", onClick: handleRestore },
  ];

  // Custom cell renderer for user table
  const renderUserCell = (item, header) => {
    switch (header.key) {
      case "status":
        const getStatusStyles = (status) => {
          switch (status) {
            case "active":
              return "bg-green-100 text-green-800";
            case "suspended":
              return "bg-orange-100 text-orange-800";
            case "deleted":
              return "bg-red-100 text-red-800";
            default:
              return "bg-gray-100 text-gray-800";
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

      default:
        return undefined;
    }
  };

  const handleTableChange = (newPage, newLimit) => {
    setQueryParams((prev) => ({
      ...prev,
      page: newPage,
      // limit: newLimit,
    }));
  };

  return (
    <div className="space-y-4 bg-white rounded-lg p-5 border border-[#E9E9E9]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            {activeTab === "washers"
              ? `Washers (10)`
              : `Users (${totalUsers || users.length})`}
          </h2>
        </div>
        <div className="flex gap-2">
          <Button
            variant={activeTab === "users" ? "default" : "outline"}
            className={
              activeTab === "users"
                ? "cursor-pointer bg-[#1E90FF] text-white hover:bg-[#1E90FF]/80 transition-all duration-300 ease-in-out"
                : "cursor-pointer"
            }
            onClick={() => setActiveTab("users")}
          >
            User
          </Button>
          <Button
            variant={activeTab === "washers" ? "default" : "outline"}
            className={
              activeTab === "washers"
                ? "cursor-pointer bg-[#1E90FF] text-white hover:bg-[#1E90FF]/80 transition-all duration-300 ease-in-out"
                : "cursor-pointer"
            }
            onClick={() => setActiveTab("washers")}
          >
            Washers
          </Button>
        </div>
      </div>

      {activeTab === "washers" ? (
        <WashersDataTable />
      ) : (
        <ReusableTable
          headers={headers}
          data={users}
          actions={actions}
          itemsPerPage={queryParams.limit}
          currentPage={queryParams.page}
          totalItems={totalUsers}
          onPageChange={handleTableChange}
          itemsPerPageOptions={[5, 10, 20, 50]}
          showPagination
          showCheckbox={false}
          selectedItems={[]}
          onSelectionChange={() => {}}
          isLoading={isLoading || isFetching}
          emptyStateMessage={isLoading ? "Loading..." : "No users found."}
          customCellRenderer={renderUserCell}
        />
      )}

      <ConfirmModal
        open={confirmOpen}
        title="Delete user"
        description={`Are you sure you want to delete ${
          pendingDelete?.name || "this user"
        }?`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setConfirmOpen(false);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
