'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MdOutlineNotificationsActive } from 'react-icons/md';
import { TbMessageCircle } from 'react-icons/tb';
import AddSendMessageModal from '../_components/NotificationsAndBroadcast/AddSendMessageModal';
import { useGetAllNotificationsQuery } from '@/rtk/features/all-apis/notification/notificationApi';
import { Skeleton } from '@/components/ui/skeleton';


export default function Notification() {
  const [activeTab, setActiveTab] = useState('broadcast');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Fetch data from API
  const { data, isLoading, isError } = useGetAllNotificationsQuery();

  // Left side tabs
  const leftTabs = [
    {
      id: 'broadcast',
      title: 'Broadcast to All',
      subtitle: 'Send message to all users',
    },
    {
      id: 'providers',
      title: 'Message Providers',
      subtitle: 'Send message to service providers',
    },
    {
      id: 'schedule',
      title: 'Schedule Message',
      subtitle: 'Send message on specific time',
    },
  ];

  // Handle send message modal submit
  const handleAddProvider = providerData => {
    console.log('Sending new message:', providerData);
    // You’ll handle the POST using useCreateNotificationMutation in modal component
  };

  return (
    <div className="bg-white rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <MdOutlineNotificationsActive className="text-2xl text-[#ADADAD]" />
          <h1 className="text-lg font-semibold text-gray-900">Notification</h1>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1E90FF] hover:bg-[#1E90FF]/80 text-white px-4 rounded-lg cursor-pointer py-5"
        >
          <TbMessageCircle className="text-2xl" />
          Send message
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Left Sidebar */}
        <div className="lg:w-5/12 w-full bg-[#F8F8F8] rounded-lg p-4">
          <div className="space-y-3">
            {leftTabs.map(tab => (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`p-4 rounded-lg cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-50 border border-blue-200'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activeTab === tab.id ? 'bg-blue-500' : 'bg-gray-300'
                    }`}
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{tab.title}</h3>
                    <p className="text-sm text-gray-500">{tab.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:w-7/12 w-full p-4 rounded-lg bg-[#F8F8F8]">
          <div className="mb-4">
            <h2 className="text-lg font-medium text-gray-900 mb-1">Today</h2>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="text-center text-gray-500 py-8">
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="text-center text-red-500 py-8">
              Failed to load notifications.
            </div>
          )}

          {/* Notification List */}
          {!isLoading && !isError && data?.notifications?.length > 0 && (
            <div className="space-y-4">
              {data.notifications.map((notification, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MdOutlineNotificationsActive />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">
                        {notification.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-gray-500">
                          {notification.time}
                        </p>
                        <div className="h-4 w-0.5 bg-[#C8C8C8] rounded-full"></div>
                        <p className="text-sm text-[#777980]">
                          {notification.recipient}
                        </p>
                      </div>
                      <p className="text-sm text-[#777980]">
                        {notification.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && data?.notifications?.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-5 5v-5zM4 19h10a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No notifications
              </h3>
              <p className="text-gray-500">
                There are no notifications for this category yet.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Send Message Modal */}
      <AddSendMessageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddProvider}
      />
    </div>
  );
}
