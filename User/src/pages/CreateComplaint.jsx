import { useState } from "react";

import {
    Bell,
    Bot,
    Building2,
    Camera,
    ChevronDown,
    CircleHelp,
    ClipboardList,
    FileText,
    Globe2,
    Image as ImageIcon,
    LayoutDashboard,
    Lightbulb,
    LogOut,
    Menu,
    MessageCircle,
    Mic,
    Play,
    Plus,
    Search,
    Send,
    Settings,
    Star,
    UploadCloud,
    UserRound,
    Video,
    X,
} from "lucide-react";

/* =========================================================
   SIDEBAR NAVIGATION
========================================================= */

const navItems = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Create Complaint",
        icon: Plus,
        active: true,
    },
    {
        label: "My Complaints",
        icon: FileText,
    },
    {
        label: "Notifications",
        icon: Bell,
        badge: "7",
    },
    {
        label: "Chatbot",
        icon: MessageCircle,
    },
    {
        label: "Profile",
        icon: UserRound,
    },
    {
        label: "Feedback",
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

/* =========================================================
   TIPS
========================================================= */

const tips = [
    "Provide clear description of the issue.",
    "Add photos or videos for better analysis.",
    "Ensure location is accurate.",
    "Avoid multiple complaints for same issue.",
];

/* =========================================================
   STEPPER
========================================================= */

function Stepper() {
    const steps = [
        "Complaint Details",
        "Add Media",
        "Location",
        "Review & Submit",
    ];

    return (
        <div className="relative flex w-full items-start justify-between px-2 py-7">

            {/* Connecting Line */}

            <div className="absolute left-[10%] right-[10%] top-[43px] hidden h-px bg-border md:block" />

            {steps.map((step, index) => (
                <div
                    key={step}
                    className="relative z-10 flex w-1/4 flex-col items-center gap-2 text-center"
                >
                    <div
                        className={`
              flex size-9 items-center justify-center
              rounded-full border-2 text-sm font-bold

              ${index === 0
                                ? "border-[#075bdf] bg-[#075bdf] text-white"
                                : "border-[#c7d0dc] bg-[#f8fafc] text-foreground"
                            }
            `}
                    >
                        {index + 1}
                    </div>

                    <span
                        className={`
              text-xs font-medium

              ${index === 0
                                ? "text-[#075bdf]"
                                : "text-muted-foreground"
                            }
            `}
                    >
                        {step}
                    </span>
                </div>
            ))}
        </div>
    );
}

/* =========================================================
   MEDIA CARD
========================================================= */

function MediaCard({
    icon: Icon,
    title,
    line,
    sub,
    dashed = false,
    onClick,
}) {
    return (
        <button
            onClick={onClick}
            className={`
        flex min-h-[126px] flex-1
        flex-col items-center justify-center
        gap-1 rounded-lg border bg-card
        px-2 text-center transition

        hover:border-[#075bdf]

        ${dashed
                    ? "border-dashed border-[#6d9fff]"
                    : "border-border"
                }
      `}
        >
            <Icon
                className="mb-1 text-[#075bdf]"
                size={28}
                strokeWidth={1.8}
            />

            <span className="text-sm font-bold">
                {title}
            </span>

            <span className="text-xs text-muted-foreground">
                {line}
            </span>

            <span className="text-xs text-muted-foreground">
                {sub}
            </span>
        </button>
    );
}

/* =========================================================
   AI ANALYSIS
========================================================= */

function AnalysisRail() {
    return (
        <div className="space-y-4">

            {/* AI Analysis */}

            <section className="rounded-xl border border-border bg-card p-5 shadow-sm">

                <div className="flex items-center gap-3">
                    <SparklesIcon />

                    <h2 className="text-base font-bold">
                        AI Analysis Preview
                    </h2>
                </div>

                <p className="mt-2 text-xs text-muted-foreground">
                    Our AI has pre-analyzed your complaint.
                </p>

                <div className="mt-4 space-y-4 rounded-lg bg-[#f4faf7] p-4 text-xs">

                    {/* Category */}

                    <div className="flex items-center gap-3">

                        <span className="text-xl">
                            ▰
                        </span>

                        <div>
                            <p className="text-muted-foreground">
                                Predicted Category
                            </p>

                            <p className="mt-1 font-semibold">
                                Roads
                                <span className="text-muted-foreground">
                                    {" "}
                                    &gt;{" "}
                                </span>
                                Potholes
                            </p>
                        </div>

                    </div>

                    {/* Priority */}

                    <div className="border-t border-[#dfece5] pt-3">

                        <p className="text-muted-foreground">
                            Priority
                        </p>

                        <p className="mt-1 flex items-center gap-2 font-semibold">

                            <span className="size-3 rounded-full bg-[#ed3030] ring-2 ring-red-200" />

                            <span className="rounded bg-[#ffe3e3] px-2 py-0.5 text-[#e83b3b]">
                                High
                            </span>

                        </p>

                    </div>

                    {/* Detected Issue */}

                    <div className="border-t border-[#dfece5] pt-3">

                        <p className="text-muted-foreground">
                            Detected Issue
                        </p>

                        <p className="mt-1 font-semibold">
                            ◉ Pothole / Road Damage
                        </p>

                    </div>

                    {/* Department */}

                    <div className="border-t border-[#dfece5] pt-3">

                        <p className="text-muted-foreground">
                            Likely Department
                        </p>

                        <p className="mt-1 flex items-center gap-2 font-semibold">

                            <span className="rounded bg-[#22a6ef] p-1 text-white">
                                <Building2 size={14} />
                            </span>

                            Roads & Infrastructure Department

                        </p>

                    </div>

                </div>

                <p className="mt-4 text-xs text-muted-foreground">
                    This is AI prediction. You can modify before
                    submitting.
                </p>

            </section>

            {/* Tips */}

            <section className="rounded-xl border border-border bg-card p-5 shadow-sm">

                <div className="flex items-center gap-3">

                    <Lightbulb
                        className="text-[#f6ac19]"
                        size={22}
                    />

                    <h2 className="text-base font-bold">
                        Tips for Better Complaints
                    </h2>

                </div>

                <ul className="mt-4 space-y-3 text-xs">

                    {tips.map((tip) => (
                        <li
                            key={tip}
                            className="flex items-center gap-2"
                        >
                            <span className="flex size-4 items-center justify-center rounded-full bg-[#42b86a] text-[10px] text-white">
                                ✓
                            </span>

                            {tip}
                        </li>
                    ))}

                </ul>

            </section>

            {/* Help */}

            <section className="rounded-xl border border-border bg-card p-5 shadow-sm">

                <div className="flex items-center gap-3">

                    <span className="rounded-lg bg-[#eeeaff] p-2 text-[#7257e8]">
                        <Bot size={20} />
                    </span>

                    <div>

                        <h2 className="text-sm font-bold">
                            Need Help?
                        </h2>

                        <p className="mt-1 text-xs text-muted-foreground">
                            Talk to our AI assistant for help.
                        </p>

                    </div>

                </div>

                <button className="mt-4 flex w-full items-center gap-3 rounded-lg border border-border px-4 py-3 text-sm font-semibold text-[#075bdf]">
                    <MessageCircle size={21} />
                    Open Chatbot
                </button>

            </section>

        </div>
    );
}

/* =========================================================
   SPARKLES ICON
========================================================= */

function SparklesIcon() {
    return (
        <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-[#075bdf]"
        >
            <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" />
            <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </svg>
    );
}

/* =========================================================
   CREATE COMPLAINT PAGE
========================================================= */

export default function CreateComplaint() {

    const [collapsed, setCollapsed] =
        useState(false);

    const [description, setDescription] =
        useState(
            "There is a large pothole on MG Road near City Mall. It is causing problems for vehicles."
        );

    const [media, setMedia] = useState([
        "pothole",
        "street",
        "audio",
    ]);

    /* Remove uploaded media */

    const removeMedia = (item) => {
        setMedia((current) =>
            current.filter(
                (mediaItem) => mediaItem !== item
            )
        );
    };

    return (
        <main className="mx-auto max-w-[1510px] px-5 py-6 lg:px-8">

            {/* Page Header */}

            <div className="mb-5">

                <h1 className="text-2xl font-bold tracking-tight">
                    Create Complaint
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    Provide the details below. Our AI will
                    analyze and route it to the right department.
                </p>

            </div>

            {/* Stepper */}

            <Stepper />

            {/* =================================================
              MAIN GRID
          ================================================= */}

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_375px]">

                {/* =================================================
                LEFT SIDE
            ================================================= */}

                <div className="space-y-4">

                    {/* =================================================
                  COMPLAINT DETAILS
              ================================================= */}

                    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">

                        <div className="flex items-center gap-3">

                            <ClipboardList
                                className="text-[#075bdf]"
                                size={22}
                            />

                            <h2 className="text-base font-bold">
                                1. Describe the Problem
                            </h2>

                        </div>

                        {/* Description */}

                        <label className="mt-4 block text-xs font-semibold">
                            What is the issue?
                        </label>

                        <div className="relative mt-2">

                            <textarea
                                value={description}
                                onChange={(e) =>
                                    setDescription(
                                        e.target.value
                                    )
                                }
                                maxLength={500}
                                className="min-h-[107px] w-full resize-none rounded-lg border border-input bg-background p-3 text-sm leading-6 outline-none focus:border-[#075bdf] focus:ring-2 focus:ring-blue-100"
                            />

                            <span className="absolute bottom-2 right-3 text-[11px] text-muted-foreground">
                                {description.length}/500
                            </span>

                        </div>

                        {/* Category + Impact */}

                        <div className="mt-5 grid gap-4 md:grid-cols-2">

                            {/* Category */}

                            <label className="text-xs font-semibold">

                                Select Category

                                <span className="font-normal text-muted-foreground">
                                    {" "}
                                    (AI will refine this after analysis)
                                </span>

                                <div className="mt-2 flex items-center justify-between rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-normal">

                                    <span className="flex items-center gap-3">

                                        <span className="text-lg text-slate-700">
                                            ▰
                                        </span>

                                        Roads

                                    </span>

                                    <ChevronDown size={17} />

                                </div>

                            </label>

                            {/* Impact */}

                            <label className="text-xs font-semibold">

                                How is this affecting the area?

                                <div className="mt-2 flex items-center justify-between rounded-lg border border-input bg-background px-3 py-2.5 text-sm font-normal">

                                    <span>
                                        ◉ Vehicle Damage / Risk
                                    </span>

                                    <ChevronDown size={17} />

                                </div>

                            </label>

                        </div>

                    </section>

                    {/* =================================================
                  MEDIA
              ================================================= */}

                    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">

                        <div className="flex items-center gap-3">

                            <ImageIcon
                                className="text-[#075bdf]"
                                size={22}
                            />

                            <h2 className="text-base font-bold">

                                2. Add Media

                                <span className="font-normal text-muted-foreground">
                                    {" "}
                                    (Optional)
                                </span>

                            </h2>

                        </div>

                        <p className="mt-2 text-xs text-muted-foreground">
                            Upload photos, videos or audio to help us
                            understand the issue better.
                        </p>

                        {/* Upload Options */}

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row">

                            <MediaCard
                                icon={Camera}
                                title="Photo"
                                line="Upload image"
                                sub="JPG, PNG (Max 5MB)"
                            />

                            <MediaCard
                                icon={Video}
                                title="Video"
                                line="Upload video"
                                sub="MP4 (Max 20MB)"
                            />

                            <MediaCard
                                icon={Mic}
                                title="Voice Note"
                                line="Record audio"
                                sub="Max 30 sec"
                            />

                            <MediaCard
                                icon={UploadCloud}
                                title="Drag & Drop"
                                line="or click to browse"
                                sub="Max 20MB"
                                dashed
                            />

                        </div>

                        {/* Uploaded Media */}

                        {media.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-4 rounded-lg bg-muted/50 p-3">

                                {media.map(
                                    (item, index) => (

                                        <div
                                            key={item}
                                            className={`
                            relative flex h-24 w-40
                            items-center justify-center
                            overflow-hidden rounded-lg

                            ${item === "pothole"
                                                    ? "bg-[radial-gradient(circle_at_center,#6d5b4a_0_18%,#353331_19%_38%,#77736c_39%_65%,#4b4947_66%)]"
                                                    : item === "street"
                                                        ? "bg-[linear-gradient(135deg,#718c70,#bea682_45%,#5d686a)]"
                                                        : "bg-card shadow-sm"
                                                }
                          `}
                                        >

                                            {/* Audio */}

                                            {item === "audio" && (
                                                <>
                                                    <Play
                                                        className="mr-2 rounded-full bg-[#075bdf] p-1 text-white"
                                                        size={27}
                                                        fill="currentColor"
                                                    />

                                                    <span className="text-[10px] tracking-[2px] text-[#6d87ad]">
                                                        ||||||||||||||||||||
                                                    </span>

                                                    <span className="absolute bottom-2 left-12 text-[11px]">
                                                        00:18
                                                    </span>
                                                </>
                                            )}

                                            {/* Photo */}

                                            {item !== "audio" && (
                                                <span className="absolute bottom-2 left-2 rounded bg-black/40 px-1 text-[10px] text-white">
                                                    Photo
                                                </span>
                                            )}

                                            {/* Remove */}

                                            <button
                                                onClick={() =>
                                                    removeMedia(item)
                                                }
                                                aria-label={`Remove ${item}`}
                                                className="absolute right-2 top-2 rounded-full bg-[#061535] p-1 text-white"
                                            >
                                                <X size={13} />
                                            </button>

                                        </div>
                                    )
                                )}

                            </div>
                        )}

                        {/* Buttons */}

                        <div className="mt-5 flex items-center justify-between">

                            <button className="rounded-lg border border-input px-5 py-2.5 text-sm font-semibold hover:bg-muted">
                                Cancel
                            </button>

                            <button className="flex items-center gap-3 rounded-lg bg-[#075bdf] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 hover:bg-[#054dbb]">
                                Next: Location
                                <Send size={17} />
                            </button>

                        </div>

                    </section>

                </div>

                {/* =================================================
                RIGHT AI PANEL
            ================================================= */}

                <AnalysisRail />

            </div>

        </main>
    );
}