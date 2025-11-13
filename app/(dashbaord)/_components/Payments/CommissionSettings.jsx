'use client';
import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import toast from 'react-hot-toast';
import { useGetAllPaymentsAndWithdrawsQuery } from '@/rtk/features/all-apis/payment-and-withdrawals/paymentAndWithdraws';

export default function CommissionSettings() {
  const [formData, setFormData] = useState({
    platformCommissionRate: '',
    minimumPayoutAmount: '',
    processingFee: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  // Fetch commission settings data
  const { data, isLoading, isError, refetch } =
    useGetAllPaymentsAndWithdrawsQuery();

  // Populate form with fetched data
  useEffect(() => {
    if (data?.commissionSettings) {
      setFormData({
        platformCommissionRate:
          data.commissionSettings.platformCommissionRate?.toString() || '',
        minimumPayoutAmount:
          data.commissionSettings.minimumPayoutAmount?.toString() || '',
        processingFee: data.commissionSettings.processingFee?.toString() || '',
      });
    }
  }, [data]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Call your update API endpoint here
      const response = await fetch(
        '/dashboard/payments-and-withdraws/commission-settings',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            platformCommissionRate: parseFloat(formData.platformCommissionRate),
            minimumPayoutAmount: parseFloat(formData.minimumPayoutAmount),
            processingFee: parseFloat(formData.processingFee),
          }),
        }
      );

      if (response.ok) {
        console.log('Commission settings saved successfully');
        toast.success('Commission settings saved successfully');
        refetch();
      } else {
        console.error('Failed to save commission settings');
        toast.error('Failed to save commission settings');
      }
    } catch (error) {
      console.error('Error saving commission settings:', error);
      toast.error('Error saving commission settings');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full bg-white rounded-lg p-6 border border-[#E9E9E9]">
        <div className="flex items-center justify-center py-12">
          <div className="text-gray-500">Loading commission settings...</div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full bg-white rounded-lg p-6 border border-[#E9E9E9]">
        <div className="flex items-center justify-center py-12">
          <div className="text-red-500">
            Error loading commission settings. Please try again.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-lg p-6 border border-[#E9E9E9]">
      <h2 className="text-lg font-semibold mb-4">Commission Settings</h2>

      <div className="space-y-8">
        {/* Platform Commission Rate */}
        <div className="space-y-2">
          <label
            htmlFor="platformCommissionRate"
            className="text-sm font-medium text-[#4A4C56]"
          >
            Platform Commission Rate (%)
          </label>
          <Input
            id="platformCommissionRate"
            type="number"
            placeholder="15"
            value={formData.platformCommissionRate}
            onChange={e =>
              handleInputChange('platformCommissionRate', e.target.value)
            }
            className="w-full mt-2"
            min="0"
            max="100"
            step="0.1"
          />
          <p className="text-xs text-[#93979A]">
            Current rate: {formData.platformCommissionRate || '15'}% - Platform
            earns $
            {(parseFloat(formData.platformCommissionRate) || 15).toFixed(2)} per
            $100 booking
          </p>
        </div>

        {/* Minimum Payout Amount */}
        <div className="space-y-2">
          <label
            htmlFor="minimumPayoutAmount"
            className="text-sm font-medium text-[#4A4C56]"
          >
            Minimum Payout Amount ($)
          </label>
          <Input
            id="minimumPayoutAmount"
            type="number"
            placeholder="50"
            value={formData.minimumPayoutAmount}
            onChange={e =>
              handleInputChange('minimumPayoutAmount', e.target.value)
            }
            className="w-full mt-2"
            min="0"
            step="0.01"
          />
          <p className="text-xs text-[#93979A]">
            Service providers must reach this amount before they can request a
            payout
          </p>
        </div>

        {/* Processing Fee */}
        <div className="space-y-2">
          <label
            htmlFor="processingFee"
            className="text-sm font-medium text-[#4A4C56]"
          >
            Processing Fee ($)
          </label>
          <Input
            id="processingFee"
            type="number"
            placeholder="2.5"
            value={formData.processingFee}
            onChange={e => handleInputChange('processingFee', e.target.value)}
            className="w-full mt-2"
            min="0"
            step="0.01"
          />
          <p className="text-xs text-[#93979A]">
            Fixed fee charged per transaction for payment processing
          </p>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full sm:w-auto cursor-pointer bg-[#1E90FF] hover:bg-[#1E90FF] text-white px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </div>
  );
}
