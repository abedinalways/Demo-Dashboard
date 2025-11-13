"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'react-hot-toast';
import { useSendNotificationMutation } from '@/rtk/features/all-apis/notification/notificationApi';

export default function AddSendMessageModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    sendTo: '',
    title: '',
    message: '',
    type: '',
  });

  const [sendNotification, { isLoading }] = useSendNotificationMutation();

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validate required fields
    if (
      !formData.sendTo ||
      !formData.title ||
      !formData.message ||
      !formData.type
    ) {
      toast.error('Please fill all required fields');
      return;
    }

    const payload = {
      sendTo: formData.sendTo,
      title: formData.title,
      message: formData.message,
      type: formData.type,
    };

    try {
      await sendNotification(payload).unwrap();
      toast.success('Notification sent successfully');
      handleClose();
    } catch (error) {
      console.error("Failed to send notification:", error);
      toast.error(
        error?.data?.message?.message?.[0] ||
          error?.data?.message ||
          'Failed to send notification'
      );
    }
  };

  const handleClose = () => {
    setFormData({
      sendTo: '',
      title: '',
      message: '',
      type: '',
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-[95vw] max-w-lg mx-auto sm:w-full p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-2 pb-4">
          <DialogTitle className="text-lg sm:text-xl">
            Send Notification
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {/* Send To */}
          <div className="space-y-1.5 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium text-gray-700">
              Send To
            </label>
            <Select
              value={formData.sendTo}
              onValueChange={(value) => handleInputChange("sendTo", value)}
            >
              <SelectTrigger className="w-full cursor-pointer h-9 sm:h-10 text-sm">
                <SelectValue placeholder="Select recipient group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all_users" className="text-sm">
                  All Users
                </SelectItem>
                <SelectItem value="all_washers" className="text-sm">
                  All Washers
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Title */}
          <div className="space-y-1.5 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium text-gray-700">
              Title
            </label>
            <Input
              placeholder="Notification title"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              required
            />
          </div>

          {/* Message */}
          <div className="space-y-1.5 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium text-gray-700">
              Message
            </label>
            <Textarea
              placeholder="Enter your message"
              className="w-full h-24 sm:h-32 text-sm resize-none"
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              required
            />
          </div>

          {/* Type (optional) */}
          {/* <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Type</label>
            <Input
              placeholder="Type (optional)"
              value={formData.type}
              onChange={(e) => handleInputChange("type", e.target.value)}
            />
          </div> */}

          {/* Type (optional) */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Type
            </label>
            <Select
              value={formData.type}
              onValueChange={(value) => handleInputChange("type", value)}
            >
              <SelectTrigger className="w-full cursor-pointer h-9 sm:h-10 text-sm">
                <SelectValue placeholder="Select notification type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="broadcast" className="text-sm">
                  Broadcast
                </SelectItem>
                <SelectItem value="message_providers" className="text-sm">
                  Message Providers
                </SelectItem>
                <SelectItem value="schedule_message" className="text-sm">
                  Schedule Message
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="w-full sm:w-auto h-9 sm:h-10 text-sm"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto bg-[#1E90FF] text-white px-4 sm:px-6 h-9 sm:h-10 text-sm hover:bg-[#1E90FF]/80 transition-all duration-300"
            >
              {isLoading ? "Sending..." : "Send Notification"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
