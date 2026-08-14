import { useState } from 'react'
import {
    Bell,
    Building2,
    Camera,
    Check,
    ChevronDown,
    ChevronRight,
    CircleHelp,
    ClipboardList,
    Download,
    Globe2,
    Home,
    LogOut,
    Menu,
    MessageSquare,
    PenLine,
    Settings,
    ShieldCheck,
    Star,
    UserRound,
    UsersRound,
    X,
} from 'lucide-react'

/* ---------------- Avatar ---------------- */

function Avatar({ small = false }) {
    return (
        <div
            className={`
        flex items-center justify-center
        rounded-full
        bg-gradient-to-br from-blue-500 to-indigo-600
        font-semibold text-white
        shadow-sm
        ${small ? 'h-10 w-10 text-sm' : 'h-20 w-20 text-xl'}
      `}
            aria-label="Ayush Gawali profile photo"
        >
            AG
        </div>
    )
}

/* ---------------- Field ---------------- */

function Field({
    label,
    value,
    verified = false,
    wide = false,
}) {
    return (
        <div
            className={`
        ${wide ? 'md:col-span-2' : ''}
      `}
        >
            <label className="mb-2 block text-sm font-medium text-slate-700">
                {label}
            </label>

            <div className="flex min-h-[46px] items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4">

                <span className="text-sm text-slate-700">
                    {value}
                </span>

                {verified && (
                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                        <Check size={14} />
                        Verified
                    </span>
                )}
            </div>
        </div>
    )
}

/* ---------------- Quick Link ---------------- */

function QuickLink({
    icon: Icon,
    label,
    description,
    color,
}) {
    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600',
        orange: 'bg-orange-50 text-orange-600',
        purple: 'bg-purple-50 text-purple-600',
        green: 'bg-emerald-50 text-emerald-600',
    }

    return (
        <button className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50">

            <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colorClasses[color]
                    }`}
            >
                <Icon size={18} />
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-800">
                    {label}
                </p>

                <p className="mt-0.5 truncate text-xs text-slate-500">
                    {description}
                </p>
            </div>

            <ChevronRight
                size={17}
                className="text-slate-400"
            />
        </button>
    )
}

/* ---------------- Profile Page ---------------- */

export default function Profile() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [saved, setSaved] = useState(false)

    return (

        <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">

            {/* Page Heading */}
            <div className="mb-6">

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    My Profile
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage your personal information and preferences.
                </p>

            </div>

            {/* Tabs */}
            <div className="mb-6 flex gap-1 overflow-x-auto border-b border-slate-200">

                <button className="whitespace-nowrap border-b-2 border-blue-600 px-4 py-3 text-sm font-semibold text-blue-600">
                    Personal Information
                </button>

                <button className="whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-sm font-medium text-slate-500 hover:text-slate-800">
                    Security
                </button>

                <button className="whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-sm font-medium text-slate-500 hover:text-slate-800">
                    Preferences
                </button>

                <button className="whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-sm font-medium text-slate-500 hover:text-slate-800">
                    Activity Log
                </button>

            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Personal Information */}
                <section className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">

                    {/* Card Header */}
                    <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Personal Information
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Update your personal details.
                            </p>
                        </div>

                        <button
                            onClick={() => setSaved(true)}
                            className={`
                    flex items-center justify-center gap-2
                    rounded-xl px-5 py-2.5
                    text-sm font-semibold
                    transition
                    ${saved
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-blue-600 text-white hover:bg-blue-700'
                                }
                  `}
                        >
                            {saved && <Check size={17} />}
                            {saved ? 'Saved' : 'Save Changes'}
                        </button>

                    </div>

                    <div className="p-5 sm:p-6">

                        {/* Profile Picture */}
                        <div className="mb-7 flex items-center gap-4">

                            <Avatar />

                            <div>
                                <h3 className="text-sm font-semibold text-slate-800">
                                    Profile Picture
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    JPG, PNG or GIF. Max size 2MB
                                </p>

                                <button className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                                    <Camera size={15} />
                                    Change Photo
                                </button>
                            </div>

                        </div>

                        {/* Fields */}
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            <Field
                                label="Full Name"
                                value="Ayush Gawali"
                            />

                            <Field
                                label="Email Address"
                                value="ayush@example.com"
                                verified
                            />

                            <Field
                                label="Phone Number"
                                value="+91 98765 43210"
                                verified
                            />

                            <Field
                                label="Citizen ID"
                                value="CIV-2026-001245"
                            />

                            <Field
                                label="City"
                                value="Pune"
                            />

                            <Field
                                label="State"
                                value="Maharashtra"
                            />

                            <Field
                                label="Address"
                                value="Pimpri-Chinchwad, Pune"
                                wide
                            />

                        </div>

                    </div>
                </section>

                {/* Account Security */}
                <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex items-start justify-between border-b border-slate-100 p-5 sm:p-6">

                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Account Security
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Keep your account secure.
                            </p>
                        </div>

                        <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                            <ShieldCheck size={20} />
                        </div>

                    </div>

                    <div className="divide-y divide-slate-100">

                        {/* Password */}
                        <div className="p-5">

                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    <ShieldCheck size={17} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-semibold text-slate-800">
                                        Password
                                    </p>

                                    <p className="mt-1 text-sm text-slate-500">
                                        ••••••••••••
                                    </p>
                                </div>

                            </div>

                            <button className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-700">
                                Change Password
                            </button>

                        </div>

                        {/* 2FA */}
                        <div className="p-5">

                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                    <ShieldCheck size={17} />
                                </div>

                                <div className="min-w-0 flex-1">

                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="text-sm font-semibold text-slate-800">
                                            Two-Factor Authentication
                                        </p>

                                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                                            Active
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs leading-5 text-slate-500">
                                        Add an extra layer of security to your account.
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Active Sessions */}
                        <div className="p-5">

                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                                    <UsersRound size={17} />
                                </div>

                                <div className="min-w-0 flex-1">

                                    <p className="text-sm font-semibold text-slate-800">
                                        Active Sessions
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-slate-500">
                                        Manage your active login sessions.
                                    </p>

                                </div>

                            </div>

                            <button className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-700">
                                Manage Sessions
                            </button>

                        </div>

                    </div>
                </section>

                {/* Profile Summary */}
                <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="p-5 sm:p-6">

                        {/* User */}
                        <div className="flex items-center gap-4">

                            <Avatar />

                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Ayush Gawali
                                </h2>

                                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                    <UserRound size={13} />
                                    Citizen
                                </p>

                                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
                                    <Check size={12} />
                                    Active Member
                                </span>
                            </div>

                        </div>

                        {/* Quick Links */}
                        <div className="mt-7">

                            <h3 className="mb-3 text-sm font-bold text-slate-900">
                                Quick Links
                            </h3>

                            <div className="space-y-1">

                                <QuickLink
                                    icon={ClipboardList}
                                    label="My Complaints"
                                    description="View and track complaints"
                                    color="blue"
                                />

                                <QuickLink
                                    icon={Bell}
                                    label="Notifications"
                                    description="View your latest updates"
                                    color="orange"
                                />

                                <QuickLink
                                    icon={Settings}
                                    label="Settings"
                                    description="Manage account preferences"
                                    color="purple"
                                />

                                <QuickLink
                                    icon={CircleHelp}
                                    label="Help & Support"
                                    description="Get assistance"
                                    color="green"
                                />

                            </div>

                        </div>

                    </div>
                </section>

                {/* Account Summary */}
                <section className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">

                    <div className="border-b border-slate-100 p-5 sm:p-6">

                        <h2 className="text-lg font-bold text-slate-900">
                            Account Summary
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Your complaint activity.
                        </p>

                    </div>

                    <div className="p-5 sm:p-6">

                        {/* Stats */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                            <div className="rounded-xl bg-blue-50 p-5">
                                <p className="text-sm text-blue-600">
                                    Total Complaints
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    12
                                </p>
                            </div>

                            <div className="rounded-xl bg-emerald-50 p-5">
                                <p className="text-sm text-emerald-600">
                                    Resolved
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    4
                                </p>
                            </div>

                            <div className="rounded-xl bg-orange-50 p-5">
                                <p className="text-sm text-orange-600">
                                    In Progress
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    3
                                </p>
                            </div>

                        </div>

                        {/* Download */}
                        <button className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                            <Download size={17} />
                            Download My Data
                        </button>

                    </div>
                </section>

            </div>
        </div>
    )
}