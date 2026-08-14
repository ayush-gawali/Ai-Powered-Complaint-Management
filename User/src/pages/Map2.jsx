import { useEffect, useRef, useState } from "react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "leaflet.heat";

import HeatmapLayer from "../components/HeatmapLayer";

// ======================================================
// FIX LEAFLET MARKER ICONS
// ======================================================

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

    coordinates: [
      18.6508,
      73.7542,
    ],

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

    coordinates: [
      18.6521,
      73.7568,
    ],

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

    coordinates: [
      18.6489,
      73.7512,
    ],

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

    coordinates: [
      18.6542,
      73.7591,
    ],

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

    coordinates: [
      18.6468,
      73.7535,
    ],

    aiConfidence: 93,
  },
];


// ======================================================
// SEVERITY COLORS
// ======================================================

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

const createComplaintIcon = (complaint) => {

  const color =
    severityColors[complaint.severity];

  const icon =
    categoryIcons[complaint.category] ||
    "⚠️";

  return L.divIcon({

    className: "complaint-icon-container",

    html: `
      <div
        class="complaint-icon"
        style="
          background: ${color};
          border-color: white;
        "
      >
        <span>
          ${icon}
        </span>
      </div>
    `,

    iconSize: [42, 42],

    iconAnchor: [21, 21],

    popupAnchor: [0, -22],

  });
};


// ======================================================
// MAP COMPONENT
// ======================================================

function Map() {

  const mapRef = useRef(null);


  // ----------------------------------------------------
  // SELECTED CATEGORY
  // ----------------------------------------------------

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("All");


  // ----------------------------------------------------
  // SELECTED COMPLAINT
  // ----------------------------------------------------

  const [
    selectedComplaint,
    setSelectedComplaint,
  ] = useState(null);


  // ----------------------------------------------------
  // LIVE COMPLAINTS
  // ----------------------------------------------------

  const [
    liveComplaints,
    setLiveComplaints,
  ] = useState([]);


  // ----------------------------------------------------
  // NEW COMPLAINT NOTIFICATION
  // ----------------------------------------------------

  const [
    newComplaint,
    setNewComplaint,
  ] = useState(null);

  const [showHeatmap, setShowHeatmap] =
    useState(false);


  // ====================================================
  // RECEIVE LIVE COMPLAINT
  // ====================================================

  const receiveLiveComplaint = (
    complaint
  ) => {

    console.log(
      "New complaint received:",
      complaint
    );


    // Add complaint
    setLiveComplaints(
      (previous) => [
        ...previous,
        complaint,
      ]
    );


    // Show notification
    setNewComplaint(
      complaint
    );


    // Open complaint panel
    setSelectedComplaint(
      complaint
    );


    // Move map to complaint
    if (mapRef.current) {

      mapRef.current.flyTo(
        complaint.coordinates,

        17,

        {
          duration: 1.5,
        }
      );

    }


    // Remove notification
    setTimeout(() => {

      setNewComplaint(null);

    }, 5000);

  };

  const createHeatmap = () => {

    if (!mapRef.current) return;

    // Remove existing heatmap
    if (mapRef.current._heatLayer) {

      mapRef.current.removeLayer(
        mapRef.current._heatLayer
      );

      mapRef.current._heatLayer = null;
    }


    if (!showHeatmap) return;


    // Combine normal + live complaints
    const allComplaints = [
      ...complaints,
      ...liveComplaints,
    ];


    // Apply category filter
    const filtered =
      selectedCategory === "All"
        ? allComplaints
        : allComplaints.filter(
          (complaint) =>
            complaint.category ===
            selectedCategory
        );


    // Create heat points
    const heatPoints =
      filtered.map((complaint) => {

        let intensity = 0.5;


        // Severity affects heat intensity
        if (
          complaint.severity ===
          "Critical"
        ) {
          intensity = 1.0;
        }

        else if (
          complaint.severity ===
          "High"
        ) {
          intensity = 0.8;
        }

        else if (
          complaint.severity ===
          "Medium"
        ) {
          intensity = 0.6;
        }

        else {
          intensity = 0.4;
        }


        return [
          complaint.coordinates[0],
          complaint.coordinates[1],
          intensity,
        ];

      });


    // Create heat layer
    const heatLayer =
      L.heatLayer(
        heatPoints,
        {
          radius: 45,

          blur: 30,

          maxZoom: 17,

          max: 1.0,

          gradient: {
            0.2: "#22c55e",

            0.4: "#eab308",

            0.6: "#f97316",

            0.8: "#ef4444",

            1.0: "#991b1b",
          },
        }
      );


    heatLayer.addTo(
      mapRef.current
    );


    mapRef.current._heatLayer =
      heatLayer;

  };


  // ====================================================
  // TEST LIVE COMPLAINT
  // ====================================================

  // useEffect(() => {

  //   const timer = setTimeout(() => {

  //     const complaint = {

  //       id:
  //         `LIVE-${Date.now()}`,

  //       title:
  //         "New Pothole Detected",

  //       category:
  //         "Road",

  //       severity:
  //         "Critical",

  //       status:
  //         "Pending",

  //       location:
  //         "Ravet Main Road",

  //       description:
  //         "AI detected a new pothole from a citizen uploaded image.",

  //       coordinates: [
  //         18.6518,
  //         73.7572,
  //       ],

  //       aiConfidence:
  //         96,

  //       isLive:
  //         true,

  //     };


  //     receiveLiveComplaint(
  //       complaint
  //     );

  //   }, 5000);


  //   return () => {

  //     clearTimeout(timer);

  //   };

  // }, []);


  useEffect(() => { createHeatmap(); }, [
    showHeatmap,
    selectedCategory,
    liveComplaints,
  ]);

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
        item.severity ===
        "Critical"
    ).length +

    liveComplaints.filter(
      (item) =>
        item.severity ===
        "Critical"
    ).length;


  const pending =
    complaints.filter(
      (item) =>
        item.status ===
        "Pending"
    ).length +

    liveComplaints.filter(
      (item) =>
        item.status ===
        "Pending"
    ).length;


  const resolved =
    complaints.filter(
      (item) =>
        item.status ===
        "Resolved"
    ).length +

    liveComplaints.filter(
      (item) =>
        item.status ===
        "Resolved"
    ).length;


  // ====================================================
  // RETURN
  // ====================================================

  return (

    <div
      className="
        relative
        h-screen
        w-full
        overflow-hidden
        bg-slate-950
        text-white
      "
    >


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

          mapRef.current =
            map;

        }}

      >



        {/* --------------------------------------------- */}
        {/* OPEN STREET MAP */}
        {/* --------------------------------------------- */}

        <TileLayer

          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

        />

        <HeatmapLayer
          visible={showHeatmap}
        />


        {/* ================================================= */}
        {/* NORMAL COMPLAINTS */}
        {/* ================================================= */}

        {filteredComplaints.map(
          (complaint) => (

            <CircleMarker

              key={
                complaint.id
              }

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

                    : complaint.severity ===
                      "Medium"

                      ? 10

                      : 9

              }

              pathOptions={{

                color:
                  "#ffffff",

                weight:
                  2,

                fillColor:
                  severityColors[
                  complaint.severity
                  ],

                fillOpacity:
                  0.9,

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

                <div
                  className="
                    min-w-[220px]
                    text-slate-900
                  "
                >

                  <h3
                    className="
                      text-base
                      font-bold
                    "
                  >

                    {
                      complaint.title
                    }

                  </h3>


                  <p
                    className="
                      mt-1
                      text-sm
                      text-gray-600
                    "
                  >

                    {
                      complaint.description
                    }

                  </p>


                  <div
                    className="
                      mt-3
                      space-y-1
                      text-sm
                    "
                  >

                    <p>

                      <b>
                        Category:
                      </b>{" "}

                      {
                        complaint.category
                      }

                    </p>


                    <p>

                      <b>
                        Severity:
                      </b>{" "}

                      {
                        complaint.severity
                      }

                    </p>


                    <p>

                      <b>
                        Status:
                      </b>{" "}

                      {
                        complaint.status
                      }

                    </p>


                    <p>

                      <b>
                        AI Confidence:
                      </b>{" "}

                      {
                        complaint.aiConfidence
                      }%

                    </p>

                  </div>

                </div>

              </Popup>

            </CircleMarker>

          )
        )}

        {/* {filteredComplaints.map(
          (complaint) => (

            <Marker

              key={complaint.id}

              position={
                complaint.coordinates
              }

              icon={
                createComplaintIcon(
                  complaint
                )
              }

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

                  <div className="mb-2 flex items-center gap-2">

                    <span className="text-2xl">
                      {
                        categoryIcons[
                        complaint.category
                        ]
                      }
                    </span>

                    <div>

                      <h3 className="text-base font-bold">
                        {
                          complaint.title
                        }
                      </h3>

                      <p className="text-xs text-gray-500">
                        {
                          complaint.id
                        }
                      </p>

                    </div>

                  </div>


                  <p className="mt-2 text-sm text-gray-600">

                    {
                      complaint.description
                    }

                  </p>


                  <div className="mt-3 space-y-1 text-sm">

                    <p>
                      <b>Category:</b>{" "}
                      {
                        complaint.category
                      }
                    </p>

                    <p>
                      <b>Severity:</b>{" "}
                      {
                        complaint.severity
                      }
                    </p>

                    <p>
                      <b>Status:</b>{" "}
                      {
                        complaint.status
                      }
                    </p>

                    <p>
                      <b>AI Confidence:</b>{" "}
                      {
                        complaint.aiConfidence
                      }%
                    </p>

                  </div>

                </div>

              </Popup>

            </Marker>

          )
        )} */}


        {/* ================================================= */}
        {/* LIVE COMPLAINTS */}
        {/* ================================================= */}

        {liveComplaints.map(
          (complaint) => (

            <Marker

              key={
                complaint.id
              }

              position={
                complaint.coordinates
              }

              icon={L.divIcon({

                className:
                  "live-marker-container",

                html: `
                  <div class="live-complaint-marker"></div>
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

                <div
                  className="
                    min-w-[230px]
                    text-slate-900
                  "
                >

                  <div
                    className="
                      mb-2
                      flex
                      items-center
                      gap-2
                    "
                  >

                    <span
                      className="
                        rounded-full
                        bg-red-100
                        px-2
                        py-1
                        text-xs
                        font-bold
                        text-red-600
                      "
                    >

                      LIVE

                    </span>


                    <span
                      className="
                        text-xs
                        text-gray-500
                      "
                    >

                      {
                        complaint.id
                      }

                    </span>

                  </div>


                  <h3
                    className="
                      text-base
                      font-bold
                    "
                  >

                    {
                      complaint.title
                    }

                  </h3>


                  <p
                    className="
                      mt-1
                      text-sm
                      text-gray-600
                    "
                  >

                    {
                      complaint.description
                    }

                  </p>


                  <div
                    className="
                      mt-3
                      space-y-1
                      text-sm
                    "
                  >

                    <p>

                      <b>
                        Category:
                      </b>{" "}

                      {
                        complaint.category
                      }

                    </p>


                    <p>

                      <b>
                        Severity:
                      </b>{" "}

                      {
                        complaint.severity
                      }

                    </p>


                    <p>

                      <b>
                        Status:
                      </b>{" "}

                      {
                        complaint.status
                      }

                    </p>


                    <p>

                      <b>
                        AI Confidence:
                      </b>{" "}

                      {
                        complaint.aiConfidence
                      }%

                    </p>

                  </div>

                </div>

              </Popup>

            </Marker>

          )
        )}

      </MapContainer>


      {/* ================================================= */}
      {/* NEW COMPLAINT NOTIFICATION */}
      {/* ================================================= */}

      {newComplaint && (

        <div
          className="
            live-complaint-notification
            absolute
            left-1/2
            top-24
            z-[2000]
            -translate-x-1/2
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-red-400/30
              bg-slate-950/95
              px-5
              py-4
              shadow-2xl
              backdrop-blur-xl
            "
          >

            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-red-500/20
              "
            >

              <span
                className="
                  h-3
                  w-3
                  animate-pulse
                  rounded-full
                  bg-red-500
                "
              />

            </div>


            <div>

              <p
                className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-red-400
                "
              >

                New Complaint

              </p>


              <p
                className="
                  font-semibold
                  text-white
                "
              >

                {
                  newComplaint.title
                }

              </p>


              <p
                className="
                  text-xs
                  text-slate-400
                "
              >

                {
                  newComplaint.location
                }

              </p>

            </div>

          </div>

        </div>

      )}


      {/* ================================================= */}
      {/* TOP LEFT - LOGO */}
      {/* ================================================= */}

      <div
        className="
          absolute
          left-5
          top-5
          z-[1000]
        "
      >

        <div
          className="
            rounded-2xl
            border
            border-white/10
            bg-slate-950/90
            px-5
            py-4
            shadow-2xl
            backdrop-blur-xl
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-blue-600
                font-bold
              "
            >

              C

            </div>


            <div>

              <h1
                className="
                  text-lg
                  font-bold
                "
              >

                CivicAI

              </h1>


              <p
                className="
                  text-xs
                  text-slate-400
                "
              >

                Civic Complaint Map

              </p>

            </div>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* LOCATION */}
      {/* ================================================= */}

      <div
        className="
          absolute
          left-1/2
          top-5
          z-[1000]
          -translate-x-1/2
        "
      >

        <div
          className="
            rounded-full
            border
            border-white/10
            bg-slate-950/90
            px-5
            py-3
            shadow-xl
            backdrop-blur-xl
          "
        >

          <div
            className="
              flex
              items-center
              gap-2
              text-sm
            "
          >

            <span>
              📍
            </span>


            <span
              className="
                font-semibold
              "
            >

              Ravet, Pune

            </span>


            <span
              className="
                text-slate-500
              "
            >

              •

            </span>


            <span
              className="
                text-slate-400
              "
            >

              Live Civic Map

            </span>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* STATISTICS */}
      {/* ================================================= */}

      <div
        className="
          absolute
          right-5
          top-5
          z-[1000]
        "
      >

        <div
          className="
            grid
            grid-cols-2
            gap-2
          "
        >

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

      <div
        className="
          absolute
          bottom-5
          left-5
          z-[1000]
          w-64
        "
      >

        <div
          className="
            rounded-2xl
            border
            border-white/10
            bg-slate-950/95
            p-4
            shadow-2xl
            backdrop-blur-xl
          "
        >

          <h2
            className="
              mb-4
              font-semibold
            "
          >

            Problem Layers

          </h2>


          <div
            className="
              space-y-2
            "
          >

            <FilterButton
              active={
                selectedCategory ===
                "All"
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

          <div className="my-4 h-px bg-white/10" />

          <button
            onClick={() =>
              setShowHeatmap(
                (previous) => !previous
              )
            }

            className={`
    flex
    w-full
    items-center
    justify-between
    rounded-xl
    px-3
    py-3
    text-sm
    transition

    ${showHeatmap
                ? "bg-orange-500 text-white"
                : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }
  `}
          >

            <div className="flex items-center gap-3">

              <span className="text-lg">
                ♨
              </span>

              <span>
                Problem Heatmap
              </span>

            </div>


            <span
              className={`
      text-xs
      ${showHeatmap
                  ? "text-white"
                  : "text-slate-500"
                }
    `}
            >

              {showHeatmap
                ? "ON"
                : "OFF"}

            </span>

          </button>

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


      {/* ================================================= */}
      {/* SEVERITY LEGEND */}
      {/* ================================================= */}

      <div
        className="
          absolute
          bottom-5
          right-5
          z-[1000]
        "
      >

        <div
          className="
            rounded-xl
            border
            border-white/10
            bg-slate-950/95
            p-4
            shadow-xl
            backdrop-blur-xl
          "
        >

          <p
            className="
              mb-3
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-slate-400
            "
          >

            Severity

          </p>


          <div
            className="
              space-y-2
            "
          >

            {/* CRITICAL */}

            <SeverityItem
              color="bg-red-500"
              label="Critical"
            />


            {/* HIGH */}

            <SeverityItem
              color="bg-orange-500"
              label="High"
            />


            {/* MEDIUM */}

            <SeverityItem
              color="bg-yellow-500"
              label="Medium"
            />


            {/* LOW */}

            <SeverityItem
              color="bg-green-500"
              label="Low"
            />

          </div>

        </div>

      </div>
      {showHeatmap && (

        <div
          className="
      absolute
      bottom-44
      right-5
      z-[1000]
    "
        >

          <div
            className="
        rounded-xl
        border
        border-white/10
        bg-slate-950/95
        p-4
        shadow-xl
        backdrop-blur-xl
      "
          >

            <p
              className="
          mb-3
          text-xs
          font-semibold
          uppercase
          tracking-wider
          text-slate-400
        "
            >
              Problem Density
            </p>


            <div
              className="
          h-3
          w-40
          rounded-full
          bg-gradient-to-r
          from-green-500
          via-yellow-500
          via-orange-500
          to-red-600
        "
            />


            <div
              className="
          mt-2
          flex
          justify-between
          text-[10px]
          text-slate-500
        "
            >

              <span>
                Low
              </span>

              <span>
                Medium
              </span>

              <span>
                High
              </span>

            </div>

          </div>

        </div>

      )}


      {/* ================================================= */}
      {/* AI STATUS */}
      {/* ================================================= */}

      <div
        className="
          absolute
          bottom-24
          left-1/2
          z-[1000]
          -translate-x-1/2
        "
      >

        <div
          className="
            rounded-full
            border
            border-blue-400/20
            bg-slate-950/90
            px-4
            py-2
            text-xs
            text-slate-300
            shadow-xl
            backdrop-blur-xl
          "
        >

          <span
            className="
              mr-2
              inline-block
              h-2
              w-2
              animate-pulse
              rounded-full
              bg-blue-500
            "
          />

          Live AI Civic Analysis

        </div>

      </div>


    </div>

  );

}


// ======================================================
// STAT COMPONENT
// ======================================================

function Stat({
  label,
  value,
  color = "text-white",
}) {

  return (

    <div
      className="
        min-w-[110px]
        rounded-xl
        border
        border-white/10
        bg-slate-950/95
        px-4
        py-3
        shadow-xl
        backdrop-blur-xl
      "
    >

      <p
        className="
          text-[10px]
          uppercase
          tracking-wider
          text-slate-500
        "
      >

        {label}

      </p>


      <p
        className={`
          mt-1
          text-xl
          font-bold
          ${color}
        `}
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

      className={`
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        px-3
        py-2.5
        text-left
        text-sm
        transition

        ${active

          ? "bg-blue-600 text-white"

          : "text-slate-400 hover:bg-white/5 hover:text-white"
        }
      `}
    >

      <span>

        {
          icon ||
          "◉"
        }

      </span>


      {label}

    </button>

  );

}


// ======================================================
// SEVERITY ITEM
// ======================================================

function SeverityItem({
  color,
  label,
}) {

  return (

    <div
      className="
        flex
        items-center
        gap-3
      "
    >

      <span
        className={`
          h-3
          w-3
          rounded-full
          ${color}
        `}
      />


      <span
        className="
          text-sm
          text-slate-300
        "
      >

        {label}

      </span>

    </div>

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

    <div
      className="
        absolute
        bottom-5
        right-5
        z-[1100]
        w-80
      "
    >

      <div
        className="
          rounded-2xl
          border
          border-white/10
          bg-slate-950/95
          p-5
          shadow-2xl
          backdrop-blur-xl
        "
      >


        {/* HEADER */}

        <div
          className="
            mb-4
            flex
            items-start
            justify-between
          "
        >

          <div>

            <p
              className="
                text-xs
                text-slate-500
              "
            >

              {
                complaint.id
              }

            </p>


            <h3
              className="
                text-lg
                font-bold
              "
            >

              {
                complaint.title
              }

            </h3>

          </div>


          <button
            onClick={onClose}
            className="
              text-slate-500
              hover:text-white
            "
          >

            ✕

          </button>

        </div>


        {/* DESCRIPTION */}

        <p
          className="
            mb-4
            text-sm
            leading-6
            text-slate-400
          "
        >

          {
            complaint.description
          }

        </p>


        {/* INFORMATION */}

        <div
          className="
            space-y-3
          "
        >

          <InfoRow
            label="Category"
            value={
              complaint.category
            }
          />


          <InfoRow
            label="Severity"
            value={
              complaint.severity
            }
          />


          <InfoRow
            label="Status"
            value={
              complaint.status
            }
          />


          <InfoRow
            label="AI Confidence"
            value={`${complaint.aiConfidence}%`}
          />


          <InfoRow
            label="Location"
            value={
              complaint.location
            }
          />

        </div>


        {/* BUTTON */}

        <button
          className="
            mt-5
            w-full
            rounded-xl
            bg-blue-600
            py-3
            text-sm
            font-semibold
            hover:bg-blue-500
          "
        >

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

    <div
      className="
        flex
        items-center
        justify-between
        gap-4
        text-sm
      "
    >

      <span
        className="
          text-slate-500
        "
      >

        {label}

      </span>


      <span
        className="
          text-right
          font-medium
          text-slate-200
        "
      >

        {value}

      </span>

    </div>

  );

}


export default Map;