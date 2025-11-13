import React, { useState } from 'react'
import { BellIcon } from 'lucide-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.jsx'

export default function NotificationSection() {
    const [notificationCount, setNotificationCount] = useState(12)
    const [showAll, setShowAll] = useState(false)
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "New booking received",
            message: "John Doe booked a car wash service",
            time: "2 minutes ago",
            type: "booking"
        },
        {
            id: 2,
            title: "Payment completed",
            message: "Payment of $25.00 has been processed",
            time: "1 hour ago",
            type: "payment"
        },
        {
            id: 3,
            title: "Review submitted",
            message: "Sarah Wilson left a 5-star review",
            time: "3 hours ago",
            type: "review"
        },
        {
            id: 4,
            title: "Service completed",
            message: "Car wash service for BMW X5 completed",
            time: "5 hours ago",
            type: "service"
        },
        {
            id: 5,
            title: "New customer registered",
            message: "Mike Johnson joined the platform",
            time: "1 day ago",
            type: "customer"
        },
        {
            id: 6,
            title: "Maintenance reminder",
            message: "Equipment maintenance due next week",
            time: "2 days ago",
            type: "maintenance"
        },
        {
            id: 7,
            title: "Refund processed",
            message: "Refund of $15.00 processed for cancelled booking",
            time: "3 days ago",
            type: "refund"
        },
        {
            id: 8,
            title: "Staff schedule updated",
            message: "New schedule for next week is available",
            time: "4 days ago",
            type: "schedule"
        },
        {
            id: 9,
            title: "Inventory low",
            message: "Car wash supplies running low",
            time: "5 days ago",
            type: "inventory"
        },
        {
            id: 10,
            title: "System update",
            message: "New features added to the dashboard",
            time: "1 week ago",
            type: "system"
        },
        {
            id: 11,
            title: "Monthly report ready",
            message: "December performance report is available",
            time: "1 week ago",
            type: "report"
        },
        {
            id: 12,
            title: "Holiday schedule",
            message: "Updated holiday hours for New Year",
            time: "2 weeks ago",
            type: "schedule"
        }
    ])

    const displayedNotifications = showAll ? notifications : notifications.slice(0, 5)

    const handleClearAll = () => {
        setNotifications([])
        setNotificationCount(0)
        setShowAll(false)
    }

    const handleSeeMore = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setShowAll(true)
    }

    const handleShowLess = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setShowAll(false)
    }

    return (
        <div>
            {/* Notification Bell with Dropdown */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <BellIcon className="w-5 h-5 text-gray-600 cursor-pointer" />
                        {notificationCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {notificationCount > 9 ? '9+' : notificationCount}
                            </span>
                        )}
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto">
                    <DropdownMenuLabel className="flex items-center justify-between">
                        <span>Notifications</span>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 font-normal">{notificationCount} total</span>
                            {notificationCount > 0 && (
                                <button
                                    onClick={handleClearAll}
                                    className="text-xs text-red-600 hover:text-red-700 font-medium px-2 py-1 rounded hover:bg-red-50"
                                >
                                    Clear All
                                </button>
                            )}
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    {notifications.length === 0 ? (
                        <div className="p-4 text-center text-gray-500 text-sm">
                            No notifications
                        </div>
                    ) : (
                        <>
                            {displayedNotifications.map((notification) => (
                                <DropdownMenuItem key={notification.id} className="flex flex-col items-start p-3 hover:bg-gray-50">
                                    <div className="font-medium text-sm text-gray-900">{notification.title}</div>
                                    <div className="text-xs text-gray-500 mt-1">{notification.message}</div>
                                    <div className="text-xs text-gray-400 mt-1">{notification.time}</div>
                                </DropdownMenuItem>
                            ))}

                            {!showAll && notifications.length > 5 && (
                                <>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        className="text-center text-blue-600 font-medium hover:bg-blue-50"
                                        onClick={handleSeeMore}
                                    >
                                        See More ({notifications.length - 5} more)
                                    </DropdownMenuItem>
                                </>
                            )}

                            {showAll && notifications.length > 5 && (
                                <>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        className="text-center text-blue-600 font-medium hover:bg-blue-50"
                                        onClick={handleShowLess}
                                    >
                                        Show Less
                                    </DropdownMenuItem>
                                </>
                            )}
                        </>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}
