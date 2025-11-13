import React from 'react'
import { HiMenuAlt3 } from "react-icons/hi";
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input.jsx'
import NavbarUserDropdown from '@/components/Dashboard/Navbar/NavbarUserDropdown'
import NotificationSection from '@/components/Dashboard/Navbar/NotificationSection'

export default function Navbar({ onMobileMenuToggle }) {
    return (
        <header className="bg-white z-10 border-b border-gray-200">
            <div className="flex items-center justify-between py-4 px-2 md:px-5 gap-8">
                {/* Left side - Mobile menu button and Search */}
                <div className="flex items-center gap-4 flex-1">
                    <button
                        className="p-2 cursor-pointer rounded-lg hover:bg-gray-100 md:hidden"
                        onClick={onMobileMenuToggle}
                    >
                        <HiMenuAlt3 className="w-6 h-6" />
                    </button>

                    {/* Search Input */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                            type="text"
                            placeholder="Search by name, phone or email.."
                            className="pl-10 pr-4 py-4 w-5/6 rounded-2xl bg-gray-100"
                        />
                    </div>
                </div>
                {/* Right side - User dropdown */}
                <div className="flex items-center gap-4">
                    <NotificationSection />
                    <NavbarUserDropdown />
                </div>
            </div>
        </header>
    )
}
