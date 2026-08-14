import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const complaints = [
  {
    id: "CMP-001",
    title: "Large Pothole",
    category: "Road",
    severity: "Critical",
    status: "In Progress",
    description: "Large pothole causing traffic problems.",
    location: "Ravet Main Road",
    coordinates: [73.7542, 18.6508],
    aiConfidence: 94,
  },
  {
    id: "CMP-002",
    title: "Garbage Dump",
    category: "Garbage",
    severity: "High",
    status: "Pending",
    description: "Uncollected garbage near residential area.",
    location: "Ravet",
    coordinates: [73.7568, 18.6521],
    aiConfidence: 91,
  },
  {
    id: "CMP-003",
    title: "Broken Street Light",
    category: "Street Light",
    severity: "Medium",
    status: "Pending",
    description: "Street light not working at night.",
    location: "Ravet-Kiwale Road",
    coordinates: [73.7512, 18.6489],
    aiConfidence: 97,
  },
  {
    id: "CMP-004",
    title: "Water Leakage",
    category: "Water",
    severity: "High",
    status: "In Progress",
    description: "Water leakage reported near the road.",
    location: "Ravet",
    coordinates: [73.7591, 18.6542],
    aiConfidence: 89,
  },
  {
    id: "CMP-005",
    title: "Blocked Drainage",
    category: "Drainage",
    severity: "Medium",
    status: "Resolved",
    description: "Drainage blocked due to waste accumulation.",
    location: "Ravet",
    coordinates: [73.7535, 18.6468],
    aiConfidence: 93,
  },
];

const severityColors = {
  Critical: "#ef4444",
  High: "#f97316",
  Medium: "#eab308",
  Low: "#22c55e",
};

const categoryIcons = {
  Road: "🚧",
  Garbage: "🗑️",
  Water: "💧",
  "Street Light": "💡",
  Drainage: "🌊",
};

function Map() {
  const mapContainer = useRef(null);
  const map = useRef(null);

  const [selectedComplaint, setSelectedComplaint] =
    useState(null);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [mapMode, setMapMode] = useState("3D");

  useEffect(() => {
    if (!mapContainer.current) return;

    if (map.current) return;

    const ravetCenter = [73.7548, 18.6505];

    map.current = new mapboxgl.Map({
      container: mapContainer.current,

      style: "mapbox://styles/mapbox/standard",

      center: ravetCenter,

      zoom: 14.8,

      pitch: 60,

      bearing: -20,

      antialias: true,
    });

    map.current.addControl(
      new mapboxgl.NavigationControl(),
      "bottom-right"
    );

    map.current.on("load", () => {
      addComplaintLayer();
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  const addComplaintLayer = () => {
    if (!map.current) return;

    map.current.addSource("complaints", {
      type: "geojson",

      data: {
        type: "FeatureCollection",

        features: complaints.map((complaint) => ({
          type: "Feature",

          geometry: {
            type: "Point",
            coordinates: complaint.coordinates,
          },

          properties: {
            id: complaint.id,
            title: complaint.title,
            category: complaint.category,
            severity: complaint.severity,
            status: complaint.status,
          },
        })),
      },
    });

    /*
     * Complaint circles
     */
    map.current.addLayer({
      id: "complaint-points",

      type: "circle",

      source: "complaints",

      paint: {
        "circle-radius": [
          "match",

          ["get", "severity"],

          "Critical",
          14,

          "High",
          12,

          "Medium",
          10,

          8,
        ],

        "circle-color": [
          "match",

          ["get", "severity"],

          "Critical",
          "#ef4444",

          "High",
          "#f97316",

          "Medium",
          "#eab308",

          "#22c55e",
        ],

        "circle-stroke-width": 3,

        "circle-stroke-color": "#ffffff",

        "circle-opacity": 0.95,
      },
    });

    /*
     * Complaint labels
     */
    map.current.addLayer({
      id: "complaint-labels",

      type: "symbol",

      source: "complaints",

      layout: {
        "text-field": ["get", "category"],

        "text-size": 11,

        "text-offset": [0, 1.7],

        "text-anchor": "top",
      },

      paint: {
        "text-color": "#ffffff",

        "text-halo-color": "#111827",

        "text-halo-width": 2,
      },
    });

    /*
     * Click complaint
     */
    map.current.on(
      "click",
      "complaint-points",
      (event) => {
        const feature = event.features?.[0];

        if (!feature) return;

        const complaintId =
          feature.properties.id;

        const complaint =
          complaints.find(
            (item) => item.id === complaintId
          );

        if (!complaint) return;

        setSelectedComplaint(complaint);

        map.current.flyTo({
          center: complaint.coordinates,

          zoom: 16.5,

          pitch: 65,

          duration: 1200,
        });
      }
    );

    /*
     * Pointer
     */
    map.current.on(
      "mouseenter",
      "complaint-points",
      () => {
        map.current.getCanvas().style.cursor =
          "pointer";
      }
    );

    map.current.on(
      "mouseleave",
      "complaint-points",
      () => {
        map.current.getCanvas().style.cursor =
          "";
      }
    );
  };

  /*
   * Change 2D / 3D
   */
  useEffect(() => {
    if (!map.current) return;

    map.current.easeTo({
      pitch: mapMode === "3D" ? 60 : 0,

      bearing: mapMode === "3D" ? -20 : 0,

      duration: 800,
    });
  }, [mapMode]);

  /*
   * Category filtering
   */
  useEffect(() => {
    if (!map.current) return;

    if (!map.current.getLayer("complaint-points")) {
      return;
    }

    if (selectedCategory === "All") {
      map.current.setFilter(
        "complaint-points",
        null
      );

      map.current.setFilter(
        "complaint-labels",
        null
      );

      return;
    }

    const filter = [
      "==",
      ["get", "category"],
      selectedCategory,
    ];

    map.current.setFilter(
      "complaint-points",
      filter
    );

    map.current.setFilter(
      "complaint-labels",
      filter
    );
  }, [selectedCategory]);

  const totalComplaints = complaints.length;

  const criticalComplaints =
    complaints.filter(
      (item) => item.severity === "Critical"
    ).length;

  const pendingComplaints =
    complaints.filter(
      (item) => item.status === "Pending"
    ).length;

  const resolvedComplaints =
    complaints.filter(
      (item) => item.status === "Resolved"
    ).length;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-950 text-white">

      {/* MAP */}
      <div
        ref={mapContainer}
        className="absolute inset-0"
      />

      {/* HEADER */}
      <div className="absolute left-5 top-5 z-10">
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
                Civic Digital Twin
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* LOCATION */}
      <div className="absolute left-1/2 top-5 z-10 -translate-x-1/2">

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
              Civic Map
            </span>

          </div>

        </div>

      </div>

      {/* STATISTICS */}
      <div className="absolute right-5 top-5 z-10">

        <div className="grid grid-cols-2 gap-2">

          <StatCard
            label="Complaints"
            value={totalComplaints}
          />

          <StatCard
            label="Critical"
            value={criticalComplaints}
            danger
          />

          <StatCard
            label="Pending"
            value={pendingComplaints}
          />

          <StatCard
            label="Resolved"
            value={resolvedComplaints}
            success
          />

        </div>

      </div>

      {/* FILTER PANEL */}
      <div className="absolute bottom-5 left-5 z-10 w-64">

        <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 shadow-2xl backdrop-blur-xl">

          <div className="mb-4 flex items-center justify-between">

            <h2 className="font-semibold">
              Problem Layers
            </h2>

            <span className="text-xs text-slate-500">
              {totalComplaints}
            </span>

          </div>

          <div className="space-y-2">

            <CategoryButton
              active={
                selectedCategory === "All"
              }
              onClick={() =>
                setSelectedCategory("All")
              }
              icon="◉"
              label="All Problems"
            />

            {Object.keys(categoryIcons).map(
              (category) => (
                <CategoryButton
                  key={category}
                  active={
                    selectedCategory ===
                    category
                  }
                  onClick={() =>
                    setSelectedCategory(
                      category
                    )
                  }
                  icon={
                    categoryIcons[category]
                  }
                  label={category}
                />
              )
            )}

          </div>

        </div>

      </div>

      {/* 2D / 3D */}
      <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2">

        <div className="flex rounded-xl border border-white/10 bg-slate-950/90 p-1 shadow-2xl backdrop-blur-xl">

          <button
            onClick={() => setMapMode("2D")}
            className={`rounded-lg px-5 py-2 text-sm ${
              mapMode === "2D"
                ? "bg-white text-slate-950"
                : "text-slate-400"
            }`}
          >
            2D
          </button>

          <button
            onClick={() => setMapMode("3D")}
            className={`rounded-lg px-5 py-2 text-sm ${
              mapMode === "3D"
                ? "bg-blue-600 text-white"
                : "text-slate-400"
            }`}
          >
            3D
          </button>

        </div>

      </div>

      {/* COMPLAINT DETAILS */}
      {selectedComplaint && (
        <ComplaintPanel
          complaint={selectedComplaint}
          onClose={() =>
            setSelectedComplaint(null)
          }
        />
      )}

      {/* LEGEND */}
      <div className="absolute bottom-5 right-5 z-10">

        <div className="rounded-xl border border-white/10 bg-slate-950/90 p-3 shadow-xl backdrop-blur-xl">

          <p className="mb-2 text-xs font-semibold text-slate-400">
            SEVERITY
          </p>

          <LegendItem
            color="#ef4444"
            label="Critical"
          />

          <LegendItem
            color="#f97316"
            label="High"
          />

          <LegendItem
            color="#eab308"
            label="Medium"
          />

          <LegendItem
            color="#22c55e"
            label="Low"
          />

        </div>

      </div>

      {/* AI STATUS */}
      <div className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2">

        <div className="rounded-full border border-blue-400/20 bg-slate-950/90 px-4 py-2 text-xs text-slate-300 shadow-xl backdrop-blur-xl">

          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-blue-500" />

          AI Civic Analysis Active

        </div>

      </div>

    </div>
  );
}


/* ----------------------------- */
/* STAT CARD */
/* ----------------------------- */

function StatCard({
  label,
  value,
  danger,
  success,
}) {
  return (
    <div className="min-w-28 rounded-xl border border-white/10 bg-slate-950/90 px-4 py-3 shadow-xl backdrop-blur-xl">

      <p className="text-[10px] uppercase tracking-wider text-slate-500">
        {label}
      </p>

      <p
        className={`mt-1 text-xl font-bold ${
          danger
            ? "text-red-400"
            : success
            ? "text-green-400"
            : "text-white"
        }`}
      >
        {value}
      </p>

    </div>
  );
}


/* ----------------------------- */
/* CATEGORY BUTTON */
/* ----------------------------- */

function CategoryButton({
  active,
  icon,
  label,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
        active
          ? "bg-blue-600 text-white"
          : "text-slate-400 hover:bg-white/5 hover:text-white"
      }`}
    >

      <span>{icon}</span>

      <span>{label}</span>

    </button>
  );
}


/* ----------------------------- */
/* COMPLAINT PANEL */
/* ----------------------------- */

function ComplaintPanel({
  complaint,
  onClose,
}) {
  return (
    <div className="absolute bottom-5 right-5 z-20 w-80">

      <div className="rounded-2xl border border-white/10 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-xl">

        <div className="mb-4 flex items-start justify-between">

          <div className="flex items-center gap-3">

            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
              style={{
                backgroundColor:
                  severityColors[
                    complaint.severity
                  ] + "22",
              }}
            >
              {categoryIcons[
                complaint.category
              ]}
            </div>

            <div>

              <p className="text-xs text-slate-500">
                {complaint.id}
              </p>

              <h3 className="font-bold">
                {complaint.title}
              </h3>

            </div>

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


/* ----------------------------- */
/* INFO ROW */
/* ----------------------------- */

function InfoRow({ label, value }) {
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


/* ----------------------------- */
/* LEGEND */
/* ----------------------------- */

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-2 py-1 text-xs text-slate-300">

      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{
          backgroundColor: color,
        }}
      />

      {label}

    </div>
  );
}

export default Map;