import React, { useState } from 'react'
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
import { Link } from 'react-router-dom';

/* =========================================================
   NAVIGATION
========================================================= */

const navItems = [
    {
        label: "Dashboard",
        link:"dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Create Complaint",
        link:"create-complaint",
        icon: Plus,
    },
    {
        label: "My Complaints",
        link:"my-complaints",
        icon: ClipboardList,
    },
    {
        label: "Notifications",
        link:"",
        icon: Bell,
        badge: 8,
    },
    {
        label: "Chatbot",
        link:"",
        icon: MessageSquare,
    },
    {
        label: "Profile",
        link:"profile",
        icon: UserRound,
    },
    {
        label: "Feedback",
        link:"",
        icon: Star,
    },
    {
        label: "Help & Support",
        icon: CircleHelp,
    },
    {
        label: "Settings",
        icon: Settings,
    },
    {
        label: "Logout",
        icon: LogOut,
    },
];

function Sidebar() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [active, setActive] = useState("Dashboard");
    return (
        <aside
            className={`
          fixed inset-y-0 left-0 z-30 flex w-56 flex-col
          bg-[#073b82] text-white
          transition-transform
          lg:translate-x-0
          ${sidebarOpen
                    ? "translate-x-0"
                    : "-translate-x-full"
                }
        `}
        >

            {/* Logo */}

            <div className="flex items-center gap-3 px-5 py-5">

                <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500/30 ring-1 ring-white/40">
                    <Building2 size={25} />
                </div>

                <div>
                    <div className="text-xl font-bold tracking-tight">
                        CivicAI
                    </div>

                    <div className="text-[10px] text-blue-100">
                        Smart City, Better Living.
                    </div>
                </div>

            </div>

            {/* Navigation */}

            <nav className="flex-1 space-y-1 px-3 pt-5">

                {navItems.map(
                    ({ label, icon: Icon, badge, link }) => (
                        <Link
                            to={link}
                            key={label}
                            onClick={() => {
                                setActive(label);
                                setSidebarOpen(false);
                            }}
                            className={`
                  flex w-full items-center gap-4 rounded-xl
                  px-3 py-3 text-left text-sm font-medium
                  transition
                  ${active === label
                                    ? "bg-[#0756d9] shadow-inner"
                                    : "text-blue-50 hover:bg-white/10"
                                }
                `}
                        >

                            <Icon size={21} />

                            <span className="flex-1">
                                {label}
                            </span>

                            {badge && (
                                <span className="grid h-5 w-5 place-items-center rounded-full bg-red-500 text-[11px]">
                                    {badge}
                                </span>
                            )}

                        </Link>
                    )
                )}

            </nav>

            {/* Sidebar CTA */}

            <div className="mx-3 mb-5 rounded-xl bg-[#1262cd] p-4 text-sm">

                <div className="font-semibold">
                    See a problem?
                </div>

                <p className="mt-1 leading-6 text-blue-50">
                    Report it now and make your city better.
                </p>

                <button className="mt-5 w-full rounded-lg bg-white py-3 font-semibold text-[#0756d9]">
                    Report a Complaint
                </button>

            </div>

        </aside>
    )
}

export default Sidebar