import { useEffect, useRef, useState } from "react";
import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Marker,
    Popup,
    Polyline,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",

    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",

    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});


// ======================================================
// MOCK COMPLAINTS
// ======================================================

const complaints = [
    {
        id: "CMP-001",
        title: "Large Pothole",
        category: "Road",
        severity: "Critical",
        status: "In Progress",
        location: "Ravet Main Road",
        description:
            "Large pothole causing traffic problems.",
        coordinates: [18.6508, 73.7542],
        aiConfidence: 94,
    },

    {
        id: "CMP-002",
        title: "Garbage Dump",
        category: "Garbage",
        severity: "High",
        status: "Pending",
        location: "Ravet",
        description:
            "Uncollected garbage near residential area.",
        coordinates: [18.6521, 73.7568],
        aiConfidence: 91,
    },

    {
        id: "CMP-003",
        title: "Broken Street Light",
        category: "Street Light",
        severity: "Medium",
        status: "Pending",
        location: "Ravet-Kiwale Road",
        description:
            "Street light is not working at night.",
        coordinates: [18.6489, 73.7512],
        aiConfidence: 97,
    },

    {
        id: "CMP-004",
        title: "Water Leakage",
        category: "Water",
        severity: "High",
        status: "In Progress",
        location: "Ravet",
        description:
            "Water leakage reported near the road.",
        coordinates: [18.6542, 73.7591],
        aiConfidence: 89,
    },

    {
        id: "CMP-005",
        title: "Blocked Drainage",
        category: "Drainage",
        severity: "Medium",
        status: "Resolved",
        location: "Ravet",
        description:
            "Drainage blocked due to waste accumulation.",
        coordinates: [18.6468, 73.7535],
        aiConfidence: 93,
    },
];

const roadImprovements = [
    {
        id: "ROAD-001",

        roadName: "Ravet Main Road",

        location: [18.6508, 73.7542],

        before: {
            complaints: 18,
            potholes: 14,
            garbage: 4,
            waterLeakage: 2,

            risk: "HIGH",

            healthScore: 38,

            resolutionRate: 32,
        },

        after: {
            complaints: 4,
            potholes: 2,
            garbage: 1,
            waterLeakage: 1,

            risk: "LOW",

            healthScore: 91,

            resolutionRate: 88,
        },

        improvement: 78,

        department: "Road Maintenance",

        action: "Road resurfacing and pothole repair",
    },

    {
        id: "ROAD-002",

        roadName: "Ravet-Kiwale Road",

        location: [18.6489, 73.7512],

        before: {
            complaints: 12,
            potholes: 8,
            garbage: 2,
            waterLeakage: 2,

            risk: "MEDIUM",

            healthScore: 52,

            resolutionRate: 45,
        },

        after: {
            complaints: 5,
            potholes: 2,
            garbage: 1,
            waterLeakage: 1,

            risk: "LOW",

            healthScore: 84,

            resolutionRate: 81,
        },

        improvement: 63,

        department: "Road Maintenance",

        action: "Pothole repair and drainage maintenance",
    },
];


// ======================================================
// COLORS
// ======================================================

const severityColors = {
    Critical: "#ef4444",
    High: "#f97316",
    Medium: "#eab308",
    Low: "#22c55e",
};


// ======================================================
// MAP COMPONENT
// ======================================================

function Map() {

    const mapRef = useRef(null);

    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const [selectedComplaint, setSelectedComplaint] =
        useState(null);

    // NEW
    const [liveComplaints, setLiveComplaints] =
        useState([]);

    // NEW
    const [newComplaint, setNewComplaint] =
        useState(null);

    const [selectedRoad, setSelectedRoad] =
        useState(null);

    const [comparisonMode, setComparisonMode] =
        useState("after");


    // ====================================================
    // RECEIVE LIVE COMPLAINT
    // ====================================================

    const receiveLiveComplaint = (complaint) => {

        console.log(
            "New complaint received:",
            complaint
        );


        // Add new complaint to live complaints
        setLiveComplaints((previous) => [
            ...previous,
            complaint,
        ]);


        // Show notification
        setNewComplaint(complaint);


        // Open complaint panel
        setSelectedComplaint(complaint);


        // Move map to new complaint
        if (mapRef.current) {

            mapRef.current.flyTo(
                complaint.coordinates,
                17,
                {
                    duration: 1.5,
                }
            );

        }


        // Remove notification after 5 seconds
        setTimeout(() => {

            setNewComplaint(null);

        }, 5000);

    };


    // ====================================================
    // TEST LIVE COMPLAINT
    // ====================================================

    useEffect(() => {

        const timer = setTimeout(() => {

            const complaint = {

                id: `LIVE-${Date.now()}`,

                title: "New Pothole Detected",

                category: "Road",

                severity: "Critical",

                status: "Pending",

                location: "Ravet Main Road",

                description:
                    "AI detected a new pothole from a citizen uploaded image.",

                coordinates: [
                    18.6518,
                    73.7572,
                ],

                aiConfidence: 96,

                isLive: true,

            };


            receiveLiveComplaint(
                complaint
            );

        }, 5000);


        return () => {

            clearTimeout(timer);

        };

    }, []);


    // ====================================================
    // FILTER COMPLAINTS
    // ====================================================

    const filteredComplaints =
        selectedCategory === "All"
            ? complaints
            : complaints.filter(
                (complaint) =>
                    complaint.category ===
                    selectedCategory
            );


    // ====================================================
    // STATISTICS
    // ====================================================

    const total =
        complaints.length +
        liveComplaints.length;


    const critical =
        complaints.filter(
            (item) =>
                item.severity === "Critical"
        ).length +
        liveComplaints.filter(
            (item) =>
                item.severity === "Critical"
        ).length;


    const pending =
        complaints.filter(
            (item) =>
                item.status === "Pending"
        ).length +
        liveComplaints.filter(
            (item) =>
                item.status === "Pending"
        ).length;


    const resolved =
        complaints.filter(
            (item) =>
                item.status === "Resolved"
        ).length +
        liveComplaints.filter(
            (item) =>
                item.status === "Resolved"
        ).length;


    return (

        <div className="relative h-screen w-full overflow-hidden bg-slate-950 text-white">


            {/* ================================================= */}
            {/* MAP */}
            {/* ================================================= */}

            <MapContainer

                center={[
                    18.6505,
                    73.7548,
                ]}

                zoom={15}

                scrollWheelZoom={true}

                className="h-full w-full"

                whenCreated={(map) => {

                    mapRef.current = map;

                }}



            >

                <TileLayer

                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

                />


                {/* ================================================= */}
                {/* NORMAL COMPLAINTS */}
                {/* ================================================= */}

                {filteredComplaints.map(
                    (complaint) => (

                        <CircleMarker

                            key={complaint.id}

                            center={
                                complaint.coordinates
                            }

                            radius={
                                complaint.severity ===
                                    "Critical"
                                    ? 13
                                    : complaint.severity ===
                                        "High"
                                        ? 11
                                        : 9
                            }

                            pathOptions={{

                                color: "#ffffff",

                                weight: 2,

                                fillColor:
                                    severityColors[
                                    complaint.severity
                                    ],

                                fillOpacity: 0.9,

                            }}

                            eventHandlers={{

                                click: () => {

                                    setSelectedComplaint(
                                        complaint
                                    );

                                },

                            }}

                        >

                            <Popup>

                                <div className="min-w-[220px] text-slate-900">

                                    <h3 className="text-base font-bold">

                                        {complaint.title}

                                    </h3>

                                    <p className="mt-1 text-sm text-gray-600">

                                        {complaint.description}

                                    </p>

                                    <div className="mt-3 space-y-1 text-sm">

                                        <p>
                                            <b>Category:</b>{" "}
                                            {complaint.category}
                                        </p>

                                        <p>
                                            <b>Severity:</b>{" "}
                                            {complaint.severity}
                                        </p>

                                        <p>
                                            <b>Status:</b>{" "}
                                            {complaint.status}
                                        </p>

                                        <p>
                                            <b>AI Confidence:</b>{" "}
                                            {complaint.aiConfidence}%
                                        </p>

                                    </div>

                                </div>

                            </Popup>

                        </CircleMarker>

                    )
                )}


                {/* ================================================= */}
                {/* LIVE COMPLAINTS */}
                {/* ================================================= */}

                {liveComplaints.map(
                    (complaint) => (

                        <Marker

                            key={complaint.id}

                            position={
                                complaint.coordinates
                            }

                            icon={L.divIcon({

                                className:
                                    "live-marker-container",

                                html: `
                  <div class="live-complaint-marker">
                  </div>
                `,

                                iconSize: [
                                    22,
                                    22,
                                ],

                                iconAnchor: [
                                    11,
                                    11,
                                ],

                            })}

                        >

                            <Popup>

                                <div className="min-w-[230px] text-slate-900">

                                    <div className="mb-2 flex items-center gap-2">

                                        <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-600">

                                            LIVE

                                        </span>

                                        <span className="text-xs text-gray-500">

                                            {complaint.id}

                                        </span>

                                    </div>


                                    <h3 className="text-base font-bold">

                                        {complaint.title}

                                    </h3>


                                    <p className="mt-1 text-sm text-gray-600">

                                        {complaint.description}

                                    </p>


                                    <div className="mt-3 space-y-1 text-sm">

                                        <p>
                                            <b>Category:</b>{" "}
                                            {complaint.category}
                                        </p>

                                        <p>
                                            <b>Severity:</b>{" "}
                                            {complaint.severity}
                                        </p>

                                        <p>
                                            <b>Status:</b>{" "}
                                            {complaint.status}
                                        </p>

                                        <p>
                                            <b>AI Confidence:</b>{" "}
                                            {complaint.aiConfidence}%
                                        </p>

                                    </div>

                                </div>

                            </Popup>

                        </Marker>

                    )
                )}

                {roadImprovements.map((road) => (

                    <Polyline
                        key={road.id}
                        positions={getRoadCoordinates(road)}
                        pathOptions={{
                            color:
                                selectedRoad?.id === road.id
                                    ? "#3b82f6"
                                    : "#64748b",

                            weight:
                                selectedRoad?.id === road.id
                                    ? 8
                                    : 5,

                            opacity:
                                selectedRoad?.id === road.id
                                    ? 1
                                    : 0.7,
                        }}

                        eventHandlers={{
                            click: () => {

                                setSelectedRoad(road);

                                setSelectedComplaint(null);

                            },
                        }}
                    >

                        <Popup>

                            <div className="min-w-[220px] text-slate-900">

                                <p className="text-xs text-gray-500">
                                    ROAD
                                </p>

                                <h3 className="text-lg font-bold">
                                    {road.roadName}
                                </h3>

                                <p className="mt-2 text-sm">
                                    Click the road to view its
                                    improvement history.
                                </p>

                            </div>

                        </Popup>

                    </Polyline>

                ))}

            </MapContainer>


            {/* ================================================= */}
            {/* NEW COMPLAINT NOTIFICATION */}
            {/* ================================================= */}

            {newComplaint && (

                <div className="live-complaint-notification absolute left-1/2 top-24 z-[2000] -translate-x-1/2">

                    <div className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-slate-950/95 px-5 py-4 shadow-2xl backdrop-blur-xl">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20">

                            <span className="h-3 w-3 animate-pulse rounded-full bg-red-500" />

                        </div>


                        <div>

                            <p className="text-xs font-semibold uppercase tracking-wider text-red-400">

                                New Complaint

                            </p>

                            <p className="font-semibold text-white">

                                {newComplaint.title}

                            </p>

                            <p className="text-xs text-slate-400">

                                {newComplaint.location}

                            </p>

                        </div>

                    </div>

                </div>

            )}


            {/* ================================================= */}
            {/* TOP LEFT */}
            {/* ================================================= */}

            <div className="absolute left-5 top-5 z-[1000]">

                <div className="rounded-2xl border border-white/10 bg-slate-950/90 px-5 py-4 shadow-2xl backdrop-blur-xl">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold">

                            C

                        </div>

                        <div>

                            <h1 className="text-lg font-bold">

                                CivicAI

                            </h1>

                            <p className="text-xs text-slate-400">

                                Civic Complaint Map

                            </p>

                        </div>

                    </div>

                </div>

            </div>


            {/* ================================================= */}
            {/* LOCATION */}
            {/* ================================================= */}

            <div className="absolute left-1/2 top-5 z-[1000] -translate-x-1/2">

                <div className="rounded-full border border-white/10 bg-slate-950/90 px-5 py-3 shadow-xl backdrop-blur-xl">

                    <div className="flex items-center gap-2 text-sm">

                        <span>📍</span>

                        <span className="font-semibold">

                            Ravet, Pune

                        </span>

                        <span className="text-slate-500">

                            •

                        </span>

                        <span className="text-slate-400">

                            Live Civic Map

                        </span>

                    </div>

                </div>

            </div>


            {/* ================================================= */}
            {/* STATISTICS */}
            {/* ================================================= */}

            <div className="absolute right-5 top-5 z-[1000]">

                <div className="grid grid-cols-2 gap-2">

                    <Stat
                        label="Complaints"
                        value={total}
                    />

                    <Stat
                        label="Critical"
                        value={critical}
                        color="text-red-400"
                    />

                    <Stat
                        label="Pending"
                        value={pending}
                    />

                    <Stat
                        label="Resolved"
                        value={resolved}
                        color="text-green-400"
                    />

                </div>

            </div>


            {/* ================================================= */}
            {/* FILTER PANEL */}
            {/* ================================================= */}

            <div className="absolute bottom-5 left-5 z-[1000] w-64">

                <div className="rounded-2xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl">

                    <h2 className="mb-4 font-semibold">

                        Problem Layers

                    </h2>


                    <div className="space-y-2">

                        <FilterButton
                            active={
                                selectedCategory === "All"
                            }
                            onClick={() =>
                                setSelectedCategory(
                                    "All"
                                )
                            }
                            label="All Problems"
                        />

                        <FilterButton
                            active={
                                selectedCategory ===
                                "Road"
                            }
                            onClick={() =>
                                setSelectedCategory(
                                    "Road"
                                )
                            }
                            label="Road"
                            icon="🚧"
                        />

                        <FilterButton
                            active={
                                selectedCategory ===
                                "Garbage"
                            }
                            onClick={() =>
                                setSelectedCategory(
                                    "Garbage"
                                )
                            }
                            label="Garbage"
                            icon="🗑️"
                        />

                        <FilterButton
                            active={
                                selectedCategory ===
                                "Water"
                            }
                            onClick={() =>
                                setSelectedCategory(
                                    "Water"
                                )
                            }
                            label="Water"
                            icon="💧"
                        />

                        <FilterButton
                            active={
                                selectedCategory ===
                                "Street Light"
                            }
                            onClick={() =>
                                setSelectedCategory(
                                    "Street Light"
                                )
                            }
                            label="Street Light"
                            icon="💡"
                        />

                        <FilterButton
                            active={
                                selectedCategory ===
                                "Drainage"
                            }
                            onClick={() =>
                                setSelectedCategory(
                                    "Drainage"
                                )
                            }
                            label="Drainage"
                            icon="🌊"
                        />

                    </div>

                </div>

            </div>


            {/* ================================================= */}
            {/* SELECTED COMPLAINT */}
            {/* ================================================= */}

            {selectedComplaint && (

                <ComplaintPanel

                    complaint={
                        selectedComplaint
                    }

                    onClose={() =>
                        setSelectedComplaint(
                            null
                        )
                    }

                />

            )}

            {selectedRoad && (

                <RoadImprovementPanel
                    road={selectedRoad}
                    comparisonMode={comparisonMode}
                    setComparisonMode={setComparisonMode}
                    onClose={() => {
                        setSelectedRoad(null);
                    }}
                />

            )}


            {/* ================================================= */}
            {/* AI STATUS */}
            {/* ================================================= */}

            <div className="absolute bottom-24 left-1/2 z-[1000] -translate-x-1/2">

                <div className="rounded-full border border-blue-400/20 bg-slate-950/90 px-4 py-2 text-xs text-slate-300 shadow-xl backdrop-blur-xl">

                    <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-blue-500" />

                    Live AI Civic Analysis

                </div>

            </div>

        </div>
    );
}


// ======================================================
// STAT
// ======================================================

function Stat({
    label,
    value,
    color = "text-white",
}) {

    return (

        <div className="min-w-[110px] rounded-xl border border-white/10 bg-slate-950/95 px-4 py-3 shadow-xl backdrop-blur-xl">

            <p className="text-[10px] uppercase tracking-wider text-slate-500">

                {label}

            </p>

            <p
                className={`mt-1 text-xl font-bold ${color}`}
            >

                {value}

            </p>

        </div>

    );
}


// ======================================================
// FILTER BUTTON
// ======================================================

function FilterButton({
    active,
    onClick,
    label,
    icon,
}) {

    return (

        <button

            onClick={onClick}

            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${active
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}

        >

            <span>
                {icon || "◉"}
            </span>

            {label}

        </button>

    );
}


// ======================================================
// COMPLAINT PANEL
// ======================================================

function ComplaintPanel({
    complaint,
    onClose,
}) {

    return (

        <div className="absolute bottom-5 right-5 z-[1100] w-80">

            <div className="rounded-2xl border border-white/10 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-xl">

                <div className="mb-4 flex items-start justify-between">

                    <div>

                        <p className="text-xs text-slate-500">

                            {complaint.id}

                        </p>

                        <h3 className="text-lg font-bold">

                            {complaint.title}

                        </h3>

                    </div>

                    <button
                        onClick={onClose}
                        className="text-slate-500 hover:text-white"
                    >
                        ✕
                    </button>

                </div>


                <p className="mb-4 text-sm leading-6 text-slate-400">

                    {complaint.description}

                </p>


                <div className="space-y-3">

                    <InfoRow
                        label="Category"
                        value={complaint.category}
                    />

                    <InfoRow
                        label="Severity"
                        value={complaint.severity}
                    />

                    <InfoRow
                        label="Status"
                        value={complaint.status}
                    />

                    <InfoRow
                        label="AI Confidence"
                        value={`${complaint.aiConfidence}%`}
                    />

                    <InfoRow
                        label="Location"
                        value={complaint.location}
                    />

                </div>


                <button className="mt-5 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold hover:bg-blue-500">

                    View Complaint

                </button>

            </div>

        </div>

    );
}


// ======================================================
// INFO ROW
// ======================================================

function InfoRow({
    label,
    value,
}) {

    return (

        <div className="flex items-center justify-between gap-4 text-sm">

            <span className="text-slate-500">

                {label}

            </span>

            <span className="text-right font-medium text-slate-200">

                {value}

            </span>

        </div>

    );
}


function getRoadCoordinates(road) {

    if (road.id === "ROAD-001") {

        return [
            [18.6488, 73.7508],
            [18.6495, 73.7520],
            [18.6502, 73.7532],
            [18.6508, 73.7542],
            [18.6515, 73.7555],
            [18.6522, 73.7568],
        ];

    }

    if (road.id === "ROAD-002") {

        return [
            [18.6475, 73.7498],
            [18.6482, 73.7506],
            [18.6489, 73.7512],
            [18.6498, 73.7521],
            [18.6507, 73.7530],
        ];

    }

    return [];
}

function ScoreCard({
  label,
  value,
}) {

  return (

    <div className="rounded-xl border border-white/10 bg-white/5 p-3">

      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-xl font-bold">
        {value}
      </p>

    </div>

  );

}

function RiskBadge({ risk }) {

  const styles = {

    HIGH:
      "bg-red-500/15 text-red-400 border-red-500/20",

    MEDIUM:
      "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",

    LOW:
      "bg-green-500/15 text-green-400 border-green-500/20",

  };


  return (

    <span
      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
        styles[risk]
      }`}
    >
      {risk}
    </span>

  );

}

function ComparisonRow({
  label,
  value,
  max,
}) {

  const percentage =
    max > 0
      ? Math.min(
          (value / max) * 100,
          100
        )
      : 0;


  return (

    <div>

      <div className="mb-1 flex justify-between text-xs">

        <span className="text-slate-400">
          {label}
        </span>

        <span className="font-medium">
          {value}
        </span>

      </div>


      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">

        <div
          className="h-full rounded-full bg-blue-500 transition-all duration-700"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>

  );

}


function RoadImprovementPanel({
  road,
  comparisonMode,
  setComparisonMode,
  onClose,
}) {

  const data =
    comparisonMode === "before"
      ? road.before
      : road.after;


  return (

    <div className="absolute bottom-5 right-5 z-[1200] w-[390px]">

      <div className="rounded-2xl border border-white/10 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-xl">

        {/* HEADER */}

        <div className="mb-5 flex items-start justify-between">

          <div>

            <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
              Road Improvement
            </p>

            <h2 className="mt-1 text-lg font-bold">
              {road.roadName}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {road.department}
            </p>

          </div>


          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white"
          >
            ✕
          </button>

        </div>


        {/* BEFORE / AFTER SWITCH */}

        <div className="mb-5 flex rounded-xl bg-white/5 p-1">

          <button
            onClick={() =>
              setComparisonMode("before")
            }
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
              comparisonMode === "before"
                ? "bg-red-500 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Before
          </button>


          <button
            onClick={() =>
              setComparisonMode("after")
            }
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
              comparisonMode === "after"
                ? "bg-green-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            After
          </button>

        </div>


        {/* MAIN SCORE */}

        <div className="mb-5 grid grid-cols-2 gap-3">

          <ScoreCard
            label="Complaints"
            value={data.complaints}
          />

          <ScoreCard
            label="Road Health"
            value={`${data.healthScore}/100`}
          />

          <ScoreCard
            label="Potholes"
            value={data.potholes}
          />

          <ScoreCard
            label="Resolution"
            value={`${data.resolutionRate}%`}
          />

        </div>


        {/* RISK */}

        <div className="mb-5 rounded-xl border border-white/10 bg-white/5 p-4">

          <div className="flex items-center justify-between">

            <span className="text-sm text-slate-400">
              Civic Risk
            </span>

            <RiskBadge risk={data.risk} />

          </div>


          {/* HEALTH BAR */}

          <div className="mt-4">

            <div className="mb-2 flex justify-between text-xs">

              <span className="text-slate-500">
                Road Health
              </span>

              <span className="font-semibold">
                {data.healthScore}%
              </span>

            </div>


            <div className="h-2 overflow-hidden rounded-full bg-white/10">

              <div
                className="h-full rounded-full bg-blue-500 transition-all duration-700"
                style={{
                  width: `${data.healthScore}%`,
                }}
              />

            </div>

          </div>

        </div>


        {/* COMPLAINT BREAKDOWN */}

        <div className="mb-5">

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Problem Breakdown
          </p>


          <div className="space-y-3">

            <ComparisonRow
              label="Potholes"
              value={data.potholes}
              max={road.before.potholes}
            />

            <ComparisonRow
              label="Garbage"
              value={data.garbage}
              max={road.before.garbage}
            />

            <ComparisonRow
              label="Water Leakage"
              value={data.waterLeakage}
              max={road.before.waterLeakage}
            />

          </div>

        </div>


        {/* IMPROVEMENT */}

        <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-xs text-slate-400">
                Overall Improvement
              </p>

              <p className="mt-1 text-2xl font-bold text-green-400">
                +{road.improvement}%
              </p>

            </div>


            <div className="text-3xl">
              ↗
            </div>

          </div>


          <p className="mt-3 text-xs leading-5 text-slate-400">
            {road.action}
          </p>

        </div>

      </div>

    </div>

  );
}

export default Map;