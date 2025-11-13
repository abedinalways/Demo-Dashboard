import React from 'react'
import UserManagementIconAC from '@/components/CustomIcon/Sidebar/ActiveIcon/UserManagementIconAC'
import BookingManagementIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/BookingManagementIconAc'
import PaymentsIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/PaymentsIconAc'
import ReviewIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/ReviewIconAc'
import ShopManagementIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/ShopManagementIconAc'
import SettingsIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/SettingsIconAc'
import DocumentsIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/DocumentsIconAc'
import RepoportIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/RepoportIconAc'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import DashboardIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/DashboardIcon'
import UserManagementIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/UserManagementIcon'
import BookingManagementIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/BookingManagementIcon'
import PaymentsIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/PaymentsIcon'
import ReviewIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/ReviewIcon'
import ShopManagementIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/ShopManagementIcon'
import SettingsIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/SettingsIcon'
import DocumentsIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/DocumentsIcon'
import ReportIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/ReportIcon'
import DashboardIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/DashboardIconAc'
import NotificationIcon from '@/components/CustomIcon/Sidebar/DeactiveIcon/NotificationIcon'
import NotificationIconAc from '@/components/CustomIcon/Sidebar/ActiveIcon/NotificationIconAc'

const sidebarMenu = [
    {
        title: 'Dashboard',
        icon: DashboardIcon, activeIcon: DashboardIconAc,
        href: '/dashboard'
    },
    {
        title: 'User Management',
        icon: UserManagementIcon, activeIcon: UserManagementIconAC,
        href: '/user-management'
    },
    {
        title: 'Booking Management',
        icon: BookingManagementIcon, activeIcon: BookingManagementIconAc,
        href: '/booking-management'
    },
    {
        title: 'Payments & Withdrawals',
        icon: PaymentsIcon, activeIcon: PaymentsIconAc,
        href: '/payments-withdrawals'
    },
    {
        title: 'Reviews & Ratings',
        icon: ReviewIcon, activeIcon: ReviewIconAc,
        href: '/reviews-ratings'
    },
    {
        title: 'Shops Management',
        icon: ShopManagementIcon, activeIcon: ShopManagementIconAc,
        href: '/shops-management'
    },
    {
        title: 'Notifications & Broadcasts',
        icon: NotificationIcon, activeIcon: NotificationIconAc,
        href: '/notification'
    },
    {
        title: 'Settings',
        icon: SettingsIcon, activeIcon: SettingsIconAc,
        href: '/settings'
    },
    {
        title: 'Document Status',
        icon: DocumentsIcon, activeIcon: DocumentsIconAc,
        href: '/document-status'
    },
    {
        title: 'Reports & Export Tools',
        icon: ReportIcon, activeIcon: RepoportIconAc,
        href: '/reports-export-tools'
    }
]


function NavLink({ item, isCollapsed, onMobileMenuClose }) {
    const pathname = usePathname()
    // More precise active state detection
    const isActive = 'href' in item ? pathname === item.href || pathname.startsWith(item.href + '/') : false
    const IconComponent = isActive && item.activeIcon ? item.activeIcon : item.icon

    const handleLinkClick = () => {
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            onMobileMenuClose()
        }
    }

    if ('onClick' in item) {
        return (
            <button
                onClick={(e) => {
                    if (item.onClick) item.onClick(e)
                    handleLinkClick()
                }}
                className={`
					w-full flex items-center text-[15px] cursor-pointer font-[600]
					${isCollapsed ? 'justify-center px-0' : 'px-3 gap-3'}
					p-3 rounded-lg text-[#4A4C56] hover:bg-gray-100
					${isActive ? 'bg-[#1141CB1A] text-[#1E90FF] border border-[#F1C27D]/30' : ''}
				`}
                title={isCollapsed ? item.title : ''}
            >
                <IconComponent className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#1E90FF]' : 'text-gray-500'}`} />
                <span
                    className={`
						transition-all duration-300 ease-in-out
						${isCollapsed ? 'opacity-0 max-w-0 ml-0' : 'opacity-100 max-w-[160px] ml-2'}
						${isActive ? 'font-medium' : ''}
						overflow-hidden whitespace-nowrap align-middle inline-block
					`}
                >
                    {item.title}
                </span>
            </button>
        )
    }

    return (
        <Link
            href={item.href}
            onClick={handleLinkClick}
            className={`
				flex items-center text-sm font-medium 
				${isCollapsed ? 'justify-center px-0' : 'px-3 gap-3'}
				p-3 rounded-lg
				${isActive ? 'bg-[#070a131a] text-[#1E90FF] ' : 'text-[#444950] hover:bg-[#1141CB1A]/40 transition-all duration-300 ease-in-out'}
			`}
            title={isCollapsed ? item.title : ''}
        >
            <IconComponent className={`
				text-xl shrink-0
				${isActive ? 'text-[#1E90FF]' : 'text-gray-500'}
			`} />
            <span
                className={`
					transition-all duration-300 ease-in-out
					${isCollapsed ? 'opacity-0 max-w-0 ml-0' : 'opacity-100 max-w-[160px] ml-2'}
					${isActive ? 'font-medium' : ''}
					overflow-hidden whitespace-nowrap align-middle inline-block
				`}
            >
                {item.title}
            </span>
        </Link>
    )
}



export default function SideBarMenu({ isCollapsed, onMobileMenuClose }) {
    const menuItems = sidebarMenu || []

    return (
        <nav className={`px-4 space-y-3 ${isCollapsed ? 'px-2' : ''}`}>
            <div className="space-y-5 text-sm">
                {menuItems.map((item, iIdx) => (
                    <NavLink key={iIdx} item={item} isCollapsed={isCollapsed} onMobileMenuClose={onMobileMenuClose} />
                ))}
            </div>
        </nav>
    )
}
