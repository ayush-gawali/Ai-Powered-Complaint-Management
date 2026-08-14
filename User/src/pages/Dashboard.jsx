import { useState } from "react";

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



/* =========================================================
   STATISTICS
========================================================= */

const stats = [
    {
        title: "Total Complaints",
        value: "12",
        note: "All time complaints",
        icon: ClipboardList,
        tone: "blue",
    },
    {
        title: "Pending",
        value: "3",
        note: "Awaiting action",
        icon: MoreHorizontal,
        tone: "amber",
    },
    {
        title: "In Progress",
        value: "5",
        note: "Under investigation",
        icon: Zap,
        tone: "blue",
    },
    {
        title: "Resolved",
        value: "4",
        note: "Successfully resolved",
        icon: Check,
        tone: "green",
    },
    {
        title: "Rejected",
        value: "0",
        note: "Not accepted",
        icon: X,
        tone: "red",
    },
];

/* =========================================================
   COMPLAINTS
========================================================= */

const complaints = [
    {
        title: "Large pothole on MG Road",
        category: "Roads",
        id: "CMP-2024-00123",
        location: "MG Road, Near City Mall",
        status: "In Progress",
        time: "2 hours ago",
        image:
            "https://images.unsplash.com/photo-1518306727298-4c17e1bf6942?auto=format&fit=crop&w=180&q=80",
    },
    {
        title: "Streetlight not working",
        category: "Electricity",
        id: "CMP-2024-00122",
        location: "Sector 20, PCMC",
        status: "Resolved",
        time: "1 day ago",
        image:
            "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=180&q=80",
    },
    {
        title: "Garbage not collected",
        category: "Sanitation",
        id: "CMP-2024-00121",
        location: "Ravet, Near D-Mart",
        status: "In Progress",
        time: "2 days ago",
        image:
            "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=180&q=80",
    },
];

/* =========================================================
   NOTIFICATIONS
========================================================= */

const notifications = [
    {
        text: "Your complaint CMP-2024-00122 has been resolved.",
        time: "1 day ago",
    },
    {
        text: "Your complaint CMP-2024-00123 is in progress.",
        time: "2 hours ago",
    },
    {
        text: "Your complaint CMP-2024-00125 has been assigned to Road Department.",
        time: "2 days ago",
    },
    {
        text: "Please provide feedback for complaint CMP-2024-00120.",
        time: "3 days ago",
    },
];

/* =========================================================
   CATEGORY DATA
========================================================= */

const categoryData = [
    ["Roads", "5 (41.7%)", "bg-blue-600"],
    ["Sanitation", "3 (25.0%)", "bg-green-600"],
    ["Electricity", "2 (16.7%)", "bg-amber-400"],
    ["Water Supply", "1 (8.3%)", "bg-purple-500"],
    ["Others", "1 (8.3%)", "bg-slate-400"],
];

const statusData = [
    ["Pending", "3 (25%)", "bg-amber-500"],
    ["In Progress", "5 (41.7%)", "bg-sky-500"],
    ["Resolved", "4 (33.3%)", "bg-green-500"],
    ["Rejected", "0 (0%)", "bg-red-400"],
];

/* =========================================================
   QUICK ACTIONS
========================================================= */

const quickActions = [
    {
        title: "Create New Complaint",
        description: "Report a new issue in your area",
        icon: Plus,
        style: "bg-blue-50 text-blue-600",
    },
    {
        title: "Track Complaint",
        description: "Enter complaint ID to track status",
        icon: MapPin,
        style: "bg-green-50 text-green-600",
    },
    {
        title: "Talk to AI Assistant",
        description: "Ask questions about your complaints",
        icon: MessageSquare,
        style: "bg-purple-50 text-purple-600",
    },
    {
        title: "View Public Dashboard",
        description: "See city-wide complaint statistics",
        icon: Grid2X2,
        style: "bg-amber-50 text-amber-600",
    },
];

/* =========================================================
   CARD COMPONENT
========================================================= */

function Card({ children, className = "" }) {
    return (
        <section
            className={`rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(27,72,135,0.06)] ${className}`}
        >
            {children}
        </section>
    );
}

/* =========================================================
   DONUT CHART
========================================================= */

function Donut({ type }) {
    const category =
        type === "category";

    return (
        <div
            className={`relative h-36 w-36 shrink-0 rounded-full ${category
                ? "bg-[conic-gradient(#1672e8_0_41.7%,#33ad61_41.7%_66.7%,#f9b72a_66.7%_83.4%,#8556c9_83.4%_91.7%,#95a1b5_91.7%_100%)]"
                : "bg-[conic-gradient(#ffb83d_0_25%,#1386dd_25%_66.7%,#41b464_66.7%_100%)]"
                }`}
        >
            <div className="absolute inset-7 flex flex-col items-center justify-center rounded-full bg-white">
                <b className="text-2xl text-slate-900">12</b>
                <span className="text-xs text-slate-500">Total</span>
            </div>
        </div>
    );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
    title,
    value,
    note,
    icon: Icon,
    tone,
}) {
    const styles = {
        blue: "bg-blue-50 text-blue-600",
        amber: "bg-amber-50 text-amber-500",
        green: "bg-green-50 text-green-600",
        red: "bg-red-50 text-red-500",
    };

    return (
        <Card className="flex items-center gap-4 p-5">
            <div
                className={`grid h-[74px] w-[74px] place-items-center rounded-2xl ${styles[tone]}`}
            >
                <Icon size={35} />
            </div>

            <div>
                <div className="text-sm font-medium">
                    {title}
                </div>

                <b className="block text-2xl leading-8">
                    {value}
                </b>

                <span className="text-xs text-slate-600">
                    {note}
                </span>
            </div>
        </Card>
    );
}

/* =========================================================
   DASHBOARD
========================================================= */

export default function Dashboard() {
    return (
        <div className="mx-auto max-w-[1450px] p-5 md:p-7">

            {/* Welcome */}

            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h2 className="text-xl font-bold md:text-2xl">
                        Welcome back, Ayush!
                    </h2>

                    <p className="mt-1 text-sm text-slate-600">
                        Here's what's happening with your
                        complaints.
                    </p>
                </div>

                <div className="flex items-center gap-6">

                    {/* Location */}

                    <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold shadow-sm sm:flex">
                        <MapPin size={18} />

                        <span>
                            Pimpri-Chinchwad, Maharashtra
                        </span>
                    </div>

                    {/* Weather */}

                    <div className="flex items-center gap-3">

                        <CloudSun
                            className="text-amber-500"
                            size={39}
                        />

                        <div>
                            <b className="text-xl">
                                28°C
                            </b>

                            <div className="text-xs text-slate-600">
                                Partly Cloudy
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* =================================================
              STATISTICS
          ================================================= */}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

                {stats.map((stat) => (
                    <StatCard
                        key={stat.title}
                        {...stat}
                    />
                ))}

            </div>

            {/* =================================================
              MAIN DASHBOARD ROW
          ================================================= */}

            <div className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_1fr_.75fr]">

                {/* -----------------------------------------------
                COMPLAINT OVERVIEW
            ------------------------------------------------ */}

                <Card className="p-5">

                    <div className="mb-4 flex items-center justify-between">

                        <h3 className="font-bold">
                            Complaints Overview
                        </h3>

                        <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs">
                            <CalendarDays size={15} />
                            This Month
                            <ChevronDown size={14} />
                        </button>

                    </div>

                    <div className="relative h-56">

                        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_24%,#e7eef8_25%,transparent_26%,transparent_49%,#e7eef8_50%,transparent_51%,transparent_74%,#e7eef8_75%,transparent_76%)]" />

                        <svg
                            viewBox="0 0 520 180"
                            className="relative h-full w-full overflow-visible"
                        >

                            <path
                                d="M20 140 C85 120 78 122 112 95 S153 77 180 52 S250 45 292 62 S340 98 362 87 S410 74 438 80 S480 63 510 40"
                                fill="none"
                                stroke="#1769e8"
                                strokeWidth="3"
                            />

                            <path
                                d="M20 155 C85 146 95 138 112 130 S160 124 180 112 S244 115 292 111 S344 125 362 120 S410 116 438 122 S485 115 510 104"
                                fill="none"
                                stroke="#f5a817"
                                strokeWidth="3"
                            />

                            <path
                                d="M20 157 L510 157"
                                fill="none"
                                stroke="#31a85f"
                                strokeWidth="2"
                            />

                            {[
                                [112, 95],
                                [180, 52],
                                [292, 62],
                                [362, 87],
                                [438, 80],
                                [510, 40],
                            ].map(([x, y]) => (
                                <circle
                                    key={`${x}-${y}`}
                                    cx={x}
                                    cy={y}
                                    r="4.5"
                                    fill="#1769e8"
                                    stroke="white"
                                    strokeWidth="2"
                                />
                            ))}

                        </svg>

                        <div className="absolute -bottom-2 left-7 right-0 flex justify-between text-[11px] text-slate-600">
                            <span>1 May</span>
                            <span>7 May</span>
                            <span>14 May</span>
                            <span>21 May</span>
                            <span>28 May</span>
                            <span>31 May</span>
                        </div>

                    </div>

                    <div className="mt-6 flex justify-center gap-8 text-xs">

                        <span>
                            <i className="mr-2 inline-block h-3 w-3 rounded-full bg-blue-600" />
                            Submitted
                        </span>

                        <span>
                            <i className="mr-2 inline-block h-3 w-3 rounded-full bg-amber-500" />
                            In Progress
                        </span>

                        <span>
                            <i className="mr-2 inline-block h-3 w-3 rounded-full bg-green-600" />
                            Resolved
                        </span>

                    </div>

                </Card>

                {/* -----------------------------------------------
                RECENT COMPLAINTS
            ------------------------------------------------ */}

                <Card className="p-5">

                    <div className="mb-4 flex items-center justify-between">

                        <h3 className="font-bold">
                            Recent Complaints
                        </h3>

                        <button className="text-xs font-semibold text-blue-600">
                            View All
                        </button>

                    </div>

                    {complaints.map((item) => (
                        <div
                            key={item.id}
                            className="flex gap-3 border-b border-slate-100 py-3 last:border-0"
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                                className="h-16 w-20 rounded-lg object-cover"
                            />

                            <div className="min-w-0 flex-1 text-xs">

                                <div className="flex items-start justify-between gap-2">

                                    <b className="truncate text-sm">
                                        {item.title}
                                    </b>

                                    <span
                                        className={`rounded-md px-2 py-1 font-medium ${item.status === "Resolved"
                                            ? "bg-green-50 text-green-700"
                                            : "bg-blue-50 text-blue-700"
                                            }`}
                                    >
                                        {item.status}
                                    </span>

                                </div>

                                <div className="mt-1 text-slate-600">
                                    {item.category}
                                    &nbsp;·&nbsp;
                                    {item.id}
                                </div>

                                <div className="mt-1 flex items-center gap-1 text-slate-600">
                                    <MapPin
                                        size={13}
                                        className="text-blue-600"
                                    />

                                    {item.location}
                                </div>

                            </div>

                        </div>
                    ))}

                </Card>

                {/* -----------------------------------------------
                NOTIFICATIONS
            ------------------------------------------------ */}

                <Card className="p-5">

                    <div className="mb-3 flex items-center justify-between">

                        <h3 className="font-bold">
                            Notifications
                        </h3>

                        <button className="text-xs font-semibold text-blue-600">
                            View All
                        </button>

                    </div>

                    {notifications.map(
                        (notification, index) => (
                            <div
                                key={notification.text}
                                className="flex gap-3 border-b border-slate-100 py-3 text-xs leading-5 last:border-0"
                            >

                                <div
                                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${index === 0
                                        ? "bg-green-100 text-green-600"
                                        : index === 1
                                            ? "bg-blue-100 text-blue-600"
                                            : "bg-purple-100 text-purple-600"
                                        }`}
                                >
                                    <Bell size={15} />
                                </div>

                                <div className="flex-1">

                                    <div>
                                        {notification.text}
                                    </div>

                                    <span className="text-slate-500">
                                        {notification.time}
                                    </span>

                                </div>

                                <span className="mt-2 h-2 w-2 rounded-full bg-blue-600" />

                            </div>
                        )
                    )}

                    <button className="mt-4 w-full rounded-lg border border-blue-500 py-2 text-xs font-semibold text-blue-600">
                        View All Notifications
                    </button>

                </Card>

            </div>

            {/* =================================================
              LOWER DASHBOARD
          ================================================= */}

            <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_1fr_1.1fr]">

                {/* =================================================
                COMPLAINTS BY CATEGORY
            ================================================= */}

                <Card className="p-5">

                    <h3 className="font-bold">
                        Complaints by Category
                    </h3>

                    <div className="mt-7 flex items-center gap-5">

                        <Donut type="category" />

                        <div className="space-y-4 text-xs">

                            {categoryData.map(
                                ([name, value, color]) => (
                                    <div
                                        key={name}
                                        className="flex items-center gap-2"
                                    >

                                        <i
                                            className={`h-2.5 w-2.5 rounded-full ${color}`}
                                        />

                                        <span className="w-20">
                                            {name}
                                        </span>

                                        <span className="text-slate-600">
                                            {value}
                                        </span>

                                    </div>
                                )
                            )}

                        </div>

                    </div>

                    <button className="mt-8 text-xs font-semibold text-blue-600">
                        View All Categories →
                    </button>

                </Card>

                {/* =================================================
                COMPLAINT STATUS
            ================================================= */}

                <Card className="p-5">

                    <h3 className="font-bold">
                        Complaint Status
                    </h3>

                    <div className="mt-7 flex items-center gap-5">

                        <Donut type="status" />

                        <div className="space-y-4 text-xs">

                            {statusData.map(
                                ([name, value, color]) => (
                                    <div
                                        key={name}
                                        className="flex items-center gap-2"
                                    >

                                        <i
                                            className={`h-2.5 w-2.5 rounded-full ${color}`}
                                        />

                                        <span className="w-20">
                                            {name}
                                        </span>

                                        <span className="text-slate-600">
                                            {value}
                                        </span>

                                    </div>
                                )
                            )}

                        </div>

                    </div>

                    <button className="mt-8 text-xs font-semibold text-blue-600">
                        View All Complaints →
                    </button>

                </Card>

                {/* =================================================
                QUICK ACTIONS
            ================================================= */}

                <Card className="p-5">

                    <h3 className="font-bold">
                        Quick Actions
                    </h3>

                    <div className="mt-3 space-y-2">

                        {quickActions.map(
                            ({
                                title,
                                description,
                                icon: Icon,
                                style,
                            }) => (
                                <button
                                    key={title}
                                    className="flex w-full items-center gap-3 rounded-lg border border-slate-200 p-2 text-left transition hover:border-blue-300 hover:bg-blue-50/30"
                                >

                                    <span
                                        className={`grid h-10 w-10 place-items-center rounded-lg ${style}`}
                                    >
                                        <Icon size={23} />
                                    </span>

                                    <span className="flex-1">

                                        <b className="block text-xs">
                                            {title}
                                        </b>

                                        <small className="text-[11px] text-slate-600">
                                            {description}
                                        </small>

                                    </span>

                                    <ChevronRight size={16} />

                                </button>
                            )
                        )}

                    </div>

                </Card>

            </div>

        </div>
    );
}