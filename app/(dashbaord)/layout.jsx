"use client";

import AlertBanner from "@/components/Shared/AlertBanner";
import { MainLayout } from "@/components/Shared/MainLayout";
import React from "react";
import { Provider as ReduxProvider } from "react-redux";
import Store from "@/rtk/Store";
import { Toaster } from "react-hot-toast";

export default function Layout({ children }) {
  return (
    <ReduxProvider store={Store}>
      <MainLayout>
        {/* Alert Banner */}
        <AlertBanner
          type="warning"
          title="Pending Actions"
          description="3 withdrawal requests pending • 1 system alert requiring attention"
          className="mb-6 border border-[#FFA1A1] bg-[#F9E5E5] p-4"
        />
        {children}
        <Toaster />
      </MainLayout>
    </ReduxProvider>
  );
}
