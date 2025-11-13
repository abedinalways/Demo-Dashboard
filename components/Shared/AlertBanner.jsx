'use client'
import React, { useState } from 'react';
import AlrtIcon from '../CustomIcon/dashboard/AlrtIcon';
import { RxCross2 } from "react-icons/rx";
const AlertBanner = ({
  type = 'warning',
  title,
  description,
  onClose,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  if (!isVisible) return null;

  const getAlertStyles = () => {
    switch (type) {
      case 'warning':
        return 'bg-pink-50 border-red-200 text-gray-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-pink-50 border-red-200 text-gray-800';
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'warning':
        return 'text-red-500';
      case 'error':
        return 'text-red-500';
      case 'success':
        return 'text-green-500';
      case 'info':
        return 'text-blue-500';
      default:
        return 'text-red-500';
    }
  };

  return (
    <div className={`rounded-lg border p-4 ${getAlertStyles()} ${className}`}>
      <div className="flex items-center justify-center gap-2">
        {/* Warning Icon */}
        <div className="flex-shrink-0 mr-3">
          <AlrtIcon />
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-[#1D1F2C] mb-1">
            {title}
          </h3>
          <p className="text-sm text-[#4A4C56]">
            {description}
          </p>
        </div>

        {/* Close Button */}
        <div className="flex-shrink-0 ml-3">
          <button
            onClick={handleClose}
            className="text-gray-600 cursor-pointer hover:text-gray-800 transition-colors duration-200"
            aria-label="Close alert"
          >
            <RxCross2 className='text-lg' />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertBanner;
