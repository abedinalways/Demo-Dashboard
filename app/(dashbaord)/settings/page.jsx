"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch.jsx";
import MessageModal from "../_components/TermsAndConditions/MessageModal.jsx";
import {
  FileText,
  Shield,
  HelpCircle,
  BarChart3,
  Wrench,
  Phone,
} from "lucide-react";
import SystemHealthCard from "@/components/Dashboard/MainDashboard/SystemHealthCard.jsx";
import PrivacyAndPolicyModal from "../_components/PrivacyPolicy/PrivacyAndPolicyModal.jsx";
import FAQModal from "../_components/FAQSection/FAQModal.jsx";
import {
  useGetTermsAndConditionsQuery,
  useGetPrivacyPolicyQuery,
  useGetFaqQuery,
  useCreateTermsAndConditionMutation,
  useCreatePrivacyPolicyMutation,
  useCreateFaqMutation,
  useUpdateTermsAndConditionMutation,
  useUpdatePrivacyPolicyMutation,
  useUpdateFaqMutation,
} from "@/rtk/features/all-apis/settings/settingApi.js";
import toast from "react-hot-toast";

export default function Settings() {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isFAQModalOpen, setIsFAQModalOpen] = useState(false);

  const { data: terms, isLoading: isTermsLoading } =
    useGetTermsAndConditionsQuery();

  const { data: privacyPolicy, isLoading: isPrivacyLoading } =
    useGetPrivacyPolicyQuery();
  const { data: faqs, isLoading: isFaqLoading } = useGetFaqQuery();

  const [createTerms] = useCreateTermsAndConditionMutation();
  const [createPrivacyPolicy] = useCreatePrivacyPolicyMutation();
  const [createFaq] = useCreateFaqMutation();

  const [updateTerms] = useUpdateTermsAndConditionMutation();
  const [updatePrivacyPolicy] = useUpdatePrivacyPolicyMutation();
  const [updateFaq] = useUpdateFaqMutation();

  const hasTerms = !!terms?.data;
  const hasPrivacyPolicy = !!privacyPolicy?.data;
  const hasFaq = !!faqs?.data;

  const handleTermsSubmit = async (formData) => {
    const id = terms?.data?.id;

    try {
      if (hasTerms) {
        const res = await updateTerms({
          params: { id },
          body: {
            id,
            termsAndConditions: formData.message,
          },
        }).unwrap();

        if (res.success) {
          toast.success(
            res.message || "Terms & Conditions updated successfully!"
          );
        }
      } else {
        const res = await createTerms({
          body: { termsAndConditions: formData.message },
        }).unwrap();

        if (res.success) {
          toast.success(
            res.message || "Terms & Conditions created successfully!"
          );
        }
      }

      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to save Terms & Conditions:", error);
      toast.error("Failed to save. Please try again.");
    }
  };

  const handlePrivacyPolicySubmit = async (formData) => {
    const id = privacyPolicy?.data?.id;

    try {
      if (hasPrivacyPolicy) {
        const res = await updatePrivacyPolicy({
          params: { id },
          body: {
            id,
            privacyPolicy: formData.message,
          },
        }).unwrap();

        if (res.success) {
          toast.success(res.message || "Privacy Policy updated successfully!");
        }
      } else {
        const res = await createPrivacyPolicy({
          body: { privacyPolicy: formData.message },
        }).unwrap();
        if (res.success) {
          toast.success(res.message || "Privacy Policy created successfully!");
        }
      }
      setIsPrivacyModalOpen(false);
    } catch (error) {
      console.error("Failed to save Privacy Policy:", error);
      toast.error("Failed to save. Please try again.");
    }
  };

  const handleFaqSubmit = async (formData) => {
    const id = faqs?.data?.id;
    try {
      if (hasFaq) {
        const res = await updateFaq({
          params: { id },
          body: {
            id,
            faqSection: formData.message,
          },
        }).unwrap();

        if (res.success) {
          toast.success(res.message || "FAQ updated successfully!");
        }
      } else {
        const res = await createFaq({
          body: { faqSection: formData.message },
        }).unwrap();

        if (res.success) {
          toast.success(res.message || "FAQ created successfully!");
        }
      }
      setIsFAQModalOpen(false);
    } catch (error) {
      console.error("Failed to save FAQ:", error);
      toast.error("Failed to save. Please try again.");
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* Page Title */}
      <h1 className="text-2xl font-bold text-gray-900">Platform Settings</h1>

      {/* Content Management Section */}
      <div className="bg-white rounded-lg p-6 border border-[#E9E9E9]">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Content Management
        </h2>

        <div className="space-y-4">
          {/* Terms & Conditions */}
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">
                  Terms & Conditions
                </h3>
              </div>
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="outline"
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
              disabled={isTermsLoading}
            >
              {isTermsLoading ? "Loading..." : hasTerms ? "Edit" : "Add"}
            </Button>
          </div>

          {/* Privacy Policy */}
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Privacy Policy</h3>
              </div>
            </div>
            <Button
              onClick={() => setIsPrivacyModalOpen(true)}
              variant="outline"
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
              disabled={isPrivacyLoading}
            >
              {isPrivacyLoading
                ? "Loading..."
                : hasPrivacyPolicy
                ? "Edit"
                : "Add"}
            </Button>
          </div>

          {/* FAQ Section */}
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">FAQ Section</h3>
              </div>
            </div>
            <Button
              onClick={() => setIsFAQModalOpen(true)}
              variant="outline"
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
              disabled={isFaqLoading}
            >
              {isFaqLoading ? "Loading..." : hasFaq ? "Edit" : "Add"}
            </Button>
          </div>
        </div>
      </div>

      {/* System Controls Section */}
      {/* <div className="bg-white rounded-lg p-6 border border-[#E9E9E9]">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          System Controls
        </h2> */}

        {/* <div className="space-y-4"> */}
          {/* Platform Status */}
          {/* <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Platform Status</h3>
                <p className="text-sm text-gray-500">System operational</p>
              </div>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div> */}

          {/* Maintenance Mode */}
          {/* <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Wrench className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Maintenance Mode</h3>
              </div>
            </div>
            <Switch
              checked={maintenanceMode}
              onCheckedChange={setMaintenanceMode}
            />
          </div> */}

          {/* Support Email */}
          {/* <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Support Email</h3>
              </div>
            </div>
            <Button
              variant="outline"
              className="text-blue-600 border-blue-200 hover:bg-blue-50"
            >
              Configure
            </Button>
          </div>
        </div>
      </div> */}
      {/* System health */}

      {/* <div className="bg-white rounded-lg p-6 border border-[#E9E9E9]">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          System Health
        </h2>

        <div className="mb-8">
          <SystemHealthCard />
        </div>
      </div> */}
      {/* Terms And Conditions Modal */}
      <MessageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleTermsSubmit}
        initialContent={terms?.data?.termsAndConditions || ""}
        isEditMode={hasTerms}
      />
      {/* Privacy Policy Modal */}
      <PrivacyAndPolicyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        onSubmit={handlePrivacyPolicySubmit}
        initialContent={privacyPolicy?.data?.privacyPolicy || ""}
        isEditMode={hasPrivacyPolicy}
      />
      {/* FAQ Modal */}
      <FAQModal
        isOpen={isFAQModalOpen}
        onClose={() => setIsFAQModalOpen(false)}
        onSubmit={handleFaqSubmit}
        initialContent={faqs?.data?.faqSection || ""}
        isEditMode={hasFaq}
      />
    </div>
  );
}
