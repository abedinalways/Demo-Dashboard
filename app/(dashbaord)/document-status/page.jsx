"use client";

import { useState } from "react";
import React from "react";
import ReusableTable from "@/components/Reusble/ReusbaleTables";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ConfirmModal from "@/components/Shared/ConfirmModal";
import ViewModal from "@/components/Shared/ViewModal";

export default function DocumentStatus() {
  const [isLoading, setIsLoading] = useState(false);
  const [documents, setDocument] = useState([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  // Mock Data
  const headers = [
    { label: "Provider", key: "provider", sortable: true },
    { label: "Document Type", key: "documentType", sortable: true },
    { label: "Upload Date", key: "createdAt", sortable: true },
    { label: "Expiry Date", key: "expiryDate", sortable: false },
    { label: "Status", key: "status", sortable: true },
    { label: "Actions", key: "actions", sortable: false },
  ];

  // Long Mock Data for showing the Pagination
  const allDocuments = [
    {
      id: 1,
      provider: {
        name: "Albert Flores",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      documentType: "License",
      createdAt: "2025-01-15",
      expiryDate: "2025-02-15",
      status: "Approved",
    },
    {
      id: 2,
      provider: {
        name: "Jenny Wilson",
        avatar: "https://i.pravatar.cc/150?img=2",
      },
      documentType: "Insurance",
      createdAt: "2025-03-10",
      expiryDate: "2026-03-10",
      status: "Pending",
    },
    {
      id: 3,
      provider: {
        name: "Jacob Jones",
        avatar: "https://i.pravatar.cc/150?img=3",
      },
      documentType: "License",
      createdAt: "2024-11-01",
      expiryDate: "2025-11-01",
      status: "Expired",
    },
    {
      id: 4,
      provider: {
        name: "Dianne Russell",
        avatar: "https://i.pravatar.cc/150?img=4",
      },
      documentType: "Insurance",
      createdAt: "2025-04-15",
      expiryDate: "2026-04-15",
      status: "Approved",
    },
    {
      id: 5,
      provider: {
        name: "Devon Lane",
        avatar: "https://i.pravatar.cc/150?img=5",
      },
      documentType: "License",
      createdAt: "2025-02-20",
      expiryDate: "2026-02-20",
      status: "Pending",
    },
    {
      id: 6,
      provider: {
        name: "Courtney Henry",
        avatar: "https://i.pravatar.cc/150?img=6",
      },
      documentType: "Insurance",
      createdAt: "2025-01-05",
      expiryDate: "2025-07-05",
      status: "Expired",
    },
    {
      id: 7,
      provider: {
        name: "Wade Warren",
        avatar: "https://i.pravatar.cc/150?img=7",
      },
      documentType: "License",
      createdAt: "2025-05-01",
      expiryDate: "2026-05-01",
      status: "Approved",
    },
    {
      id: 8,
      provider: {
        name: "Kristin Watson",
        avatar: "https://i.pravatar.cc/150?img=8",
      },
      documentType: "Insurance",
      createdAt: "2025-06-12",
      expiryDate: "2026-06-12",
      status: "Pending",
    },
    {
      id: 9,
      provider: {
        name: "Ronald Richards",
        avatar: "https://i.pravatar.cc/150?img=9",
      },
      documentType: "License",
      createdAt: "2024-08-15",
      expiryDate: "2025-08-15",
      status: "Expired",
    },
    {
      id: 10,
      provider: {
        name: "Arlene McCoy",
        avatar: "https://i.pravatar.cc/150?img=10",
      },
      documentType: "Insurance",
      createdAt: "2025-02-01",
      expiryDate: "2026-02-01",
      status: "Approved",
    },
    {
      id: 11,
      provider: {
        name: "Marvin McKinney",
        avatar: "https://i.pravatar.cc/150?img=11",
      },
      documentType: "License",
      createdAt: "2025-03-03",
      expiryDate: "2026-03-03",
      status: "Pending",
    },
    {
      id: 12,
      provider: {
        name: "Cameron Williamson",
        avatar: "https://i.pravatar.cc/150?img=12",
      },
      documentType: "Insurance",
      createdAt: "2024-12-01",
      expiryDate: "2025-12-01",
      status: "Expired",
    },
    {
      id: 13,
      provider: {
        name: "Esther Howard",
        avatar: "https://i.pravatar.cc/150?img=13",
      },
      documentType: "License",
      createdAt: "2025-07-01",
      expiryDate: "2026-07-01",
      status: "Approved",
    },
    {
      id: 14,
      provider: {
        name: "Brooklyn Simmons",
        avatar: "https://i.pravatar.cc/150?img=14",
      },
      documentType: "Insurance",
      createdAt: "2025-05-10",
      expiryDate: "2026-05-10",
      status: "Pending",
    },
    {
      id: 15,
      provider: {
        name: "Floyd Miles",
        avatar: "https://i.pravatar.cc/150?img=15",
      },
      documentType: "License",
      createdAt: "2024-10-20",
      expiryDate: "2025-10-20",
      status: "Expired",
    },
    {
      id: 16,
      provider: {
        name: "Jerome Bell",
        avatar: "https://i.pravatar.cc/150?img=16",
      },
      documentType: "Insurance",
      createdAt: "2025-04-04",
      expiryDate: "2026-04-04",
      status: "Approved",
    },
    {
      id: 17,
      provider: {
        name: "Leslie Alexander",
        avatar: "https://i.pravatar.cc/150?img=17",
      },
      documentType: "License",
      createdAt: "2025-06-06",
      expiryDate: "2026-06-06",
      status: "Pending",
    },
    {
      id: 18,
      provider: {
        name: "Kathryn Murphy",
        avatar: "https://i.pravatar.cc/150?img=18",
      },
      documentType: "Insurance",
      createdAt: "2025-01-25",
      expiryDate: "2025-07-25",
      status: "Expired",
    },
    {
      id: 19,
      provider: {
        name: "Eleanor Pena",
        avatar: "https://i.pravatar.cc/150?img=19",
      },
      documentType: "License",
      createdAt: "2025-08-01",
      expiryDate: "2026-08-01",
      status: "Approved",
    },
    {
      id: 20,
      provider: {
        name: "Guy Hawkins",
        avatar: "https://i.pravatar.cc/150?img=20",
      },
      documentType: "Insurance",
      createdAt: "2025-09-09",
      expiryDate: "2026-09-09",
      status: "Pending",
    },
    {
      id: 21,
      provider: {
        name: "Savannah Nguyen",
        avatar: "https://i.pravatar.cc/150?img=21",
      },
      documentType: "License",
      createdAt: "2024-09-01",
      expiryDate: "2025-09-01",
      status: "Expired",
    },
    {
      id: 22,
      provider: {
        name: "Annette Black",
        avatar: "https://i.pravatar.cc/150?img=22",
      },
      documentType: "Insurance",
      createdAt: "2025-03-30",
      expiryDate: "2026-03-30",
      status: "Approved",
    },
    {
      id: 23,
      provider: {
        name: "Ralph Edwards",
        avatar: "https://i.pravatar.cc/150?img=23",
      },
      documentType: "License",
      createdAt: "2025-05-20",
      expiryDate: "2026-05-20",
      status: "Pending",
    },
    {
      id: 24,
      provider: {
        name: "Deborah Robertson",
        avatar: "https://i.pravatar.cc/150?img=24",
      },
      documentType: "Insurance",
      createdAt: "2024-07-15",
      expiryDate: "2025-07-15",
      status: "Expired",
    },
    {
      id: 25,
      provider: {
        name: "Jane Cooper",
        avatar: "https://i.pravatar.cc/150?img=25",
      },
      documentType: "License",
      createdAt: "2025-10-01",
      expiryDate: "2026-10-01",
      status: "Approved",
    },
  ];

  // Actions configuration for the three-dot menu
  const actions = [
    {
      label: "View",

      onClick: (doc) => handleViewDocument(doc),
    },
    {
      label: "Approve",

      // onClick: (doc) => handleEditDocument(doc),
    },
    {
      label: "Reject",
      onClick: (doc) => handleDeleteDocument(doc),
      variant: "destructive",
    },
  ];

  const renderCell = (item, header) => {
    if (header.key === "provider") {
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={item.provider.avatar} alt={item.fullName} />
            <AvatarFallback>
              {item.provider.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{item.provider.name}</span>
        </div>
      );
    }

    if (header.key === "status") {
      const getStatusStyles = (status) => {
        switch (status) {
          case "Pending":
            return "bg-blue-100 text-blue-600";
          case "Approved":
            return "bg-green-100 text-green-600";
          case "Expired":
            return "bg-red-100 text-red-600";
          default:
            return "bg-gray-100 text-gray-600";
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
    return undefined;
  };

  const handleDeleteDocument = (item) => {
    // Defer opening the confirm dialog until after the dropdown menu closes
    setTimeout(() => {
      setPendingDelete(item);
      setConfirmOpen(true);
    }, 0);
  };

  const handleConfirmDelete = () => {
    // Close dialog first to ensure overlay unmounts before list updates
    setConfirmOpen(false);
    // Slight defer to avoid any focus/overlay race conditions
    setTimeout(() => {
      // Replace with API call
      setDocument((prev) => prev.filter((u) => u.id !== pendingDelete?.id));
      setPendingDelete(null);
    }, 0);
  };

  const handleViewDocument = (doc) => {
    setSelectedDoc(doc);
    setIsViewOpen(true);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Document Status</h1>

      <ReusableTable
        headers={headers}
        isLoading={isLoading}
        data={allDocuments}
        itemsPerPage={8}
        itemsPerPageOptions={[8, 16, 24, 32]}
        showPagination
        showCheckbox={false}
        customCellRenderer={renderCell}
        actions={actions}
        emptyStateMessage={isLoading ? "Loading..." : "No Documents found."}
      />

      <ConfirmModal
        open={confirmOpen}
        title="Delete document"
        description={`Are you sure you want to delete ${
          pendingDelete?.provider.name || "this user"
        }?`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setConfirmOpen(false);
          setPendingDelete(null);
        }}
      />

      <ViewModal
        open={isViewOpen}
        document={selectedDoc}
        onClose={() => {
          setIsViewOpen(false);
          setSelectedDoc(null);
        }}
      />
    </div>
  );
}
