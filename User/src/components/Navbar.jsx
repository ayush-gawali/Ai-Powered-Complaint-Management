import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Bell,
    Building2,
    CalendarDays,
    Check,
    ChevronDown,
    ChevronRight,
    CircleHelp,
    ClipboardList,
    CloudSun,
    Grid2X2,
    Languages,
    LayoutDashboard,
    LogOut,
    MapPin,
    Menu,
    MessageSquare,
    MoreHorizontal,
    PanelLeft,
    Plus,
    Search,
    Settings,
    Star,
    UserRound,
    X,
    Zap,
} from "lucide-react";
import { useAuth } from '../context/AuthContext';

function Navbar({ sidebarOpen, setSidebarOpen }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
    };

    const getUserInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <header className="sticky top-0 z-20 flex h-[78px] items-center gap-5 border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">

            {/* Mobile menu */}

            <button
                onClick={() =>
                    setSidebarOpen(!sidebarOpen)
                }
                className="lg:hidden"
            >
                <Menu size={24} />
            </button>

            <PanelLeft
                className="hidden text-[#183253] lg:block"
                size={22}
            />

            <h1 className="text-2xl font-bold">
                Dashboard
            </h1>

            {/* Search */}

            <div className="ml-auto hidden h-10 w-[320px] items-center gap-3 rounded-lg border border-slate-200 px-4 text-sm text-slate-500 md:flex">
                <Search size={19} />
                <span>Search anything...</span>
            </div>

            {/* Notifications */}

            <div className="relative hidden md:block">
                <Bell size={23} />

                <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-red-500 text-[11px] text-white">
                    8
                </span>
            </div>

            {/* Language */}

            <div className="hidden items-center gap-2 border-l border-slate-200 pl-5 md:flex">
                <Languages size={21} />

                <span className="text-sm">
                    English
                </span>

                <ChevronDown size={15} />
            </div>

            {/* User */}

            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">

                <div className="grid h-9 w-9 place-items-center rounded-full bg-[#e8f0fa] text-sm font-bold">
                    {getUserInitials(user?.name)}
                </div>

                <div className="hidden text-xs sm:block">
                    <b className="block text-sm">
                        {user?.name || 'User'}
                    </b>

                    <span>Citizen</span>
                </div>

                <button 
                    onClick={handleLogout}
                    className="ml-2 p-2 hover:bg-slate-100 rounded-full transition-colors"
                    title="Logout"
                >
                    <LogOut size={18} className="text-slate-600" />
                </button>

                <ChevronDown size={15} />

            </div>

        </header>
    )
}

export default Navbar