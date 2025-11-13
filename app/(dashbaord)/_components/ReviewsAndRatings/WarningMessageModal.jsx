'use client';
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
export default function AddSendMessageModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    message: '',
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      message: '',
    });
    onClose();
  };

  const handleClose = () => {
    setFormData({
      message: '',
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle></DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Warning Message */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black py-4">
              Send Warning
            </label>
            <Textarea
              type="notification title"
              placeholder="Enter your message"
              className="w-full h-20 bg-gray-100"
              value={formData.message}
              onChange={e => handleInputChange('message', e.target.value)}
              required
            />
          </div>
          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="px-6 cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-500  cursor-pointer transition-all duration-300 hover:bg-blue-500 text-white px-6"
            >
              Submit Warning
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
