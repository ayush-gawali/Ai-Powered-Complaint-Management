import { useMemo, useState } from 'react'
import {
    Bell,
    Building2,
    CalendarDays,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    CircleHelp,
    Download,
    FileText,
    Globe2,
    LayoutDashboard,
    LogOut,
    MapPin,
    Menu,
    MessageCircle,
    Plus,
    Search,
    Settings,
    Star,
    UserRound,
    X,
    ArrowDownUp,
    Clock3,
    CircleCheck,
    CircleX,
    LoaderCircle,
    Zap,
    Trash2,
    Droplets,
} from 'lucide-react'

const complaints = [
    {
        id: 'CMP-2024-00123',
        title: 'Large pothole on MG Road near City Mall.',
        category: 'Roads',
        priority: 'High',
        location: 'MG Road, Pimpri-Chinchwad',
        status: 'In Progress',
        detail: 'Assigned to Road Department',
        time: 'Updated 2 hours ago',
        image:
            'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=300&q=80',
        icon: Building2,
    },
    {
        id: 'CMP-2024-00118',
        title: 'Streetlight not working near Sector 20.',
        category: 'Electricity',
        priority: 'Medium',
        location: 'Sector 20, PCMC',
        status: 'Resolved',
        detail: 'Resolved on',
        time: '10 May 2024, 10:30 AM',
        image:
            'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=300&q=80',
        icon: Zap,
    },
    {
        id: 'CMP-2024-00101',
        title: 'Garbage not collected near D-Mart, Ravet.',
        category: 'Sanitation',
        priority: 'Medium',
        location: 'Ravet, Pimpri-Chinchwad',
        status: 'Resolved',
        detail: 'Resolved on',
        time: '08 May 2024, 04:15 PM',
        image:
            'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=300&q=80',
        icon: Trash2,
    },
    {
        id: 'CMP-2024-00095',
        title: 'Water leakage on pipeline near Datta Mandir.',
        category: 'Water Supply',
        priority: 'Low',
        location: 'Akurdi, Pimpri-Chinchwad',
        status: 'Pending',
        detail: 'Submitted on',
        time: '05 May 2024, 11:20 AM',
        image:
            'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=300&q=80',
        icon: Droplets,
    },
    {
        id: 'CMP-2024-00089',
        title: 'Open manhole without cover near old bus stop.',
        category: 'Roads',
        priority: 'High',
        location: 'Nigdi, Pimpri-Chinchwad',
        status: 'Rejected',
        detail: 'Rejected on',
        time: '03 May 2024, 02:40 PM',
        image:
            'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=300&q=80',
        icon: Building2,
    },
]

const statusStyles = {
    'In Progress': 'bg-amber-50 text-amber-700',
    Resolved: 'bg-emerald-50 text-emerald-700',
    Pending: 'bg-blue-50 text-blue-700',
    Rejected: 'bg-red-50 text-red-600',
}

const priorityStyles = {
    High: 'text-red-500',
    Medium: 'text-amber-500',
    Low: 'text-blue-500',
}

function ComplaintRow({
    complaint,
}) {
    const Icon = complaint.icon

    return (
        <article className="grid gap-4 border-b border-border px-4 py-4 last:border-0 md:grid-cols-[140px_minmax(0,1fr)_185px_18px] md:items-center md:px-4">
            <div className="h-[106px] overflow-hidden rounded-lg bg-muted">
                <img
                    src={complaint.image}
                    alt=""
                    className="h-full w-full object-cover"
                />
            </div>

            <div className="min-w-0">
                <h3 className="text-[16px] font-bold">{complaint.id}</h3>

                <p className="mt-1 text-sm font-medium text-foreground">
                    {complaint.title}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-2">
                        <Icon
                            size={16}
                            className={
                                complaint.category === 'Sanitation'
                                    ? 'text-emerald-600'
                                    : 'text-primary'
                            }
                        />
                        {complaint.category}
                    </span>

                    <span
                        className={`flex items-center gap-2 font-medium ${priorityStyles[complaint.priority]}`}
                    >
                        <span className="size-3 rounded-full bg-current ring-2 ring-current/20" />
                        {complaint.priority}
                    </span>

                    <span className="flex items-center gap-2">
                        <MapPin size={16} className="text-primary" />
                        {complaint.location}
                    </span>
                </div>
            </div>

            <div className="text-sm">
                <span
                    className={`inline-flex rounded-lg px-3 py-1.5 text-xs font-medium ${statusStyles[complaint.status]}`}
                >
                    {complaint.status}
                </span>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    {complaint.detail}
                    <br />
                    {complaint.time}
                </p>
            </div>

            <ChevronRight
                className="hidden text-foreground md:block"
                size={21}
            />
        </article>
    )
}

function Filters() {
    const [open, setOpen] = useState('')

    return (
        <section className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <h2 className="text-base font-bold">Filter Complaints</h2>

            <div className="mt-5 space-y-4">
                {['Status', 'Category', 'Priority'].map((label) => (
                    <label key={label} className="block text-xs font-semibold">
                        {label}

                        <button
                            onClick={() => setOpen(open === label ? '' : label)}
                            className="mt-2 flex w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-3 text-sm font-normal"
                        >
                            <span>
                                {open === label
                                    ? `Select ${label}`
                                    : `All ${label === 'Status' ? 'Status' : `${label}s`
                                    }`}
                            </span>

                            <ChevronDown size={17} />
                        </button>
                    </label>
                ))}

                <label className="block text-xs font-semibold">
                    Date Range

                    <button className="mt-2 flex w-full items-center gap-2 rounded-lg border border-input bg-background px-3 py-3 text-sm font-normal">
                        <CalendarDays size={16} />
                        Select Date Range
                    </button>
                </label>

                <div className="flex gap-3 pt-1">
                    <button className="flex-1 rounded-lg border border-primary py-3 text-sm font-semibold text-primary">
                        Reset
                    </button>

                    <button className="flex-1 rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground">
                        Apply Filters
                    </button>
                </div>
            </div>
        </section>
    )
}

function Summary() {
    const items = [
        ['Total Complaints', '12', 'bg-blue-50 text-primary', FileText],
        ['Pending', '3', 'bg-amber-50 text-amber-600', Clock3],
        ['In Progress', '5', 'bg-blue-50 text-primary', LoaderCircle],
        ['Resolved', '4', 'bg-emerald-50 text-emerald-600', CircleCheck],
        ['Rejected', '0', 'bg-red-50 text-red-500', CircleX],
    ]

    return (
        <section className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <h2 className="text-base font-bold">Summary</h2>

            <div className="mt-4">
                {items.map(([label, value, color, Icon]) => (
                    <div
                        key={label}
                        className="flex items-center gap-3 border-b border-border py-2.5 last:border-0"
                    >
                        <span
                            className={`flex size-9 items-center justify-center rounded-full ${color}`}
                        >
                            <Icon size={18} />
                        </span>

                        <span className="flex-1 text-sm">{label}</span>

                        <strong
                            className={
                                label === 'Rejected'
                                    ? 'text-red-500'
                                    : 'text-primary'
                            }
                        >
                            {value}
                        </strong>
                    </div>
                ))}
            </div>

            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-primary py-3 text-sm font-semibold text-primary">
                <Download size={16} />
                Download Report
            </button>
        </section>
    )
}

export default function MyComplaints() {
    const [collapsed, setCollapsed] = useState(false)
    const [tab, setTab] = useState('All')

    const tabs = [
        'All',
        'Pending',
        'In Progress',
        'Resolved',
        'Rejected',
        'Closed',
    ]

    const visible = useMemo(
        () =>
            tab === 'All'
                ? complaints
                : complaints.filter((complaint) => complaint.status === tab),
        [tab]
    )

    return (
        <main className="mx-auto max-w-[1510px] px-4 py-6 lg:px-7">
            <div className="mb-5">
                <h1 className="text-2xl font-bold tracking-tight">
                    My Complaints
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    Track the status of all complaints you have submitted.
                </p>
            </div>

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_335px]">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-2 shadow-sm">
                        <div className="flex min-w-0 flex-1 overflow-x-auto">
                            {tabs.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setTab(item)}
                                    className={`relative whitespace-nowrap px-4 py-2.5 text-sm font-medium ${tab === item
                                        ? 'text-primary after:absolute after:inset-x-2 after:-bottom-2 after:h-0.5 after:bg-primary'
                                        : 'text-muted-foreground'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <button className="flex items-center gap-2 rounded-lg border border-input px-3 py-2.5 text-sm font-medium">
                            <ArrowDownUp size={16} />
                            Sort by: Newest First
                            <ChevronDown size={16} />
                        </button>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                        {visible.length ? (
                            visible.map((complaint) => (
                                <ComplaintRow
                                    key={complaint.id}
                                    complaint={complaint}
                                />
                            ))
                        ) : (
                            <div className="p-12 text-center text-sm text-muted-foreground">
                                No complaints in this category.
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-4 text-sm">
                            <span>
                                Showing 1 to {visible.length} of 12 complaints
                            </span>

                            <div className="flex items-center gap-2">
                                <button className="rounded-lg border border-border p-2 text-muted-foreground">
                                    <ChevronLeft size={18} />
                                </button>

                                {[1, 2, 3].map((n) => (
                                    <button
                                        key={n}
                                        className={`size-10 rounded-lg border ${n === 1
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border'
                                            }`}
                                    >
                                        {n}
                                    </button>
                                ))}

                                <button className="rounded-lg border border-border p-2">
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <aside className="space-y-4">
                    <Filters />
                    <Summary />
                </aside>
            </div>
        </main>
    )
}