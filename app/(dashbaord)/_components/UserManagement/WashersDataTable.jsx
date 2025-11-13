"use client";
import React, { useMemo, useState } from "react";
import ReusableTable from "@/components/Reusble/ReusbaleTables";
import ConfirmModal from "@/components/Shared/ConfirmModal";
import {
  useGetAllUsersQuery,
  useDeleteUserMutation,
  useSuspendUserMutation,
  useRestoreUserMutation,
} from "@/rtk/features/all-apis/user-management/userManagement";
import toast from "react-hot-toast";

export default function WashersDataTable() {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);
  const [queryParams, setQueryParams] = useState({ role: "washers" });

  const { data, isLoading, isError, refetch } =
    useGetAllUsersQuery(queryParams);

  const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation();
  const [suspendUser, { isLoading: suspending }] = useSuspendUserMutation();
  const [restoreUser, { isLoading: restoring }] = useRestoreUserMutation();

  const washers = data?.data || [];

  const headers = useMemo(
    () => [
      { key: "name", label: "Washer Name", sortable: true },
      { key: "phone", label: "Phone", sortable: true },
      { key: "status", label: "Status", sortable: true },
      { key: "rating", label: "Rating", sortable: true },
      { key: "verification", label: "Verification", sortable: true },
      { key: "actions", label: "Actions", sortable: false },
    ],
    []
  );

  const openConfirmModal = (item, action) => {
    setPendingAction(item);
    setSelectedAction(action);
    setConfirmOpen(true);
  };

  const handleConfirmAction = async () => {
    if (!pendingAction?.id) return;
    try {
      let response;
      if (selectedAction === "delete") {
        response = await deleteUser({ id: pendingAction.id }).unwrap();
        toast.success(response?.message || "Washer deleted successfully");
      }
      if (selectedAction === "suspend") {
        response = await suspendUser({ id: pendingAction.id }).unwrap();
        toast.success(response?.message || "Washer suspended successfully");
      }
      if (selectedAction === "restore") {
        response = await restoreUser({ id: pendingAction.id }).unwrap();
        toast.success(response?.message || "Washer restored successfully");
      }

      setConfirmOpen(false);
      setPendingAction(null);
      setSelectedAction(null);
      refetch();
    } catch (error) {
      console.error("Action failed:", error);
      const errMsg =
        error?.data?.message ||
        error?.message ||
        "Something went wrong. Try again.";
      toast.error(errMsg);
    }
  };

  const actions = [
    { label: "View", onClick: (item) => console.log("View", item.id) },
    { label: "Suspend", onClick: (item) => openConfirmModal(item, "suspend") },
    { label: "Restore", onClick: (item) => openConfirmModal(item, "restore") },
    {
      label: "Delete",
      onClick: (item) => openConfirmModal(item, "delete"),
      variant: "destructive",
    },
  ];

  const renderCell = (item, header) => {
    switch (header.key) {
      case "status": {
        const colors =
          item.status === "Active"
            ? "bg-green-100 text-green-800"
            : item.status === "Suspended"
            ? "bg-orange-100 text-orange-800"
            : "bg-gray-100 text-gray-800";
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors}`}
          >
            {item.status}
          </span>
        );
      }

      case "rating":
        return (
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">⭐</span>
            <span className="text-sm font-medium">{item.rating || "—"}</span>
          </div>
        );

      case "verification": {
        const vColors =
          item.verification === "Verified"
            ? "bg-green-100 text-green-800"
            : item.verification === "Pending"
            ? "bg-red-100 text-red-800"
            : "bg-gray-100 text-gray-800";
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${vColors}`}
          >
            {item.verification}
          </span>
        );
      }

      default:
        return undefined;
    }
  };

  return (
    <div className="space-y-4">
      <ReusableTable
        headers={headers}
        data={washers}
        actions={actions}
        itemsPerPage={10}
        itemsPerPageOptions={[5, 10, 15, 20]}
        showPagination
        showCheckbox={false}
        selectedItems={[]}
        onSelectionChange={() => {}}
        isLoading={isLoading}
        emptyStateMessage={
          isLoading
            ? "Loading washers..."
            : isError
            ? "Failed to load washers."
            : "No washers found."
        }
        customCellRenderer={renderCell}
      />

      <ConfirmModal
        open={confirmOpen}
        title={
          selectedAction === "delete"
            ? "Delete Washer"
            : selectedAction === "suspend"
            ? "Suspend Washer"
            : "Restore Washer"
        }
        description={`Are you sure you want to ${
          selectedAction || "perform this action"
        } for ${pendingAction?.name || "this washer"}?`}
        confirmText={
          selectedAction === "delete"
            ? "Delete"
            : selectedAction === "suspend"
            ? "Suspend"
            : "Restore"
        }
        cancelText="Cancel"
        onConfirm={handleConfirmAction}
        onCancel={() => {
          setConfirmOpen(false);
          setPendingAction(null);
        }}
        loading={deleting || suspending || restoring}
      />
    </div>
  );
}
