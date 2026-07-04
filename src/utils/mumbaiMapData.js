// Mumbai Transit System Mock GIS Data

export const MUMBAI_CENTER = [19.0178, 72.8478]; // Dadar West

export const routesData = {
  "R-12": {
    name: "Route R-12",
    color: "#2563eb", // blue
    path: [
      [18.9220, 72.8347], // Gateway of India
      [18.9269, 72.8244], // Colaba Causeway
      [18.9322, 72.8264], // Churchgate
      [18.9438, 72.8227], // Marine Drive
      [18.9620, 72.8140], // Chowpatty
      [18.9774, 72.8091], // Haji Ali
      [18.9950, 72.8150], // Worli Seaface
      [19.0178, 72.8478], // Dadar West
    ],
    stops: [
      { name: "Gateway Terminal", coords: [18.9220, 72.8347] },
      { name: "Churchgate Hub", coords: [18.9322, 72.8264] },
      { name: "Marine Drive Corner", coords: [18.9438, 72.8227] },
      { name: "Haji Ali Crossing", coords: [18.9774, 72.8091] },
      { name: "Worli Seaface Stop", coords: [18.9950, 72.8150] },
      { name: "Dadar Depot Terminal", coords: [19.0178, 72.8478] },
    ]
  },
  "R-10": {
    name: "Route R-10",
    color: "#dc2626", // red
    path: [
      [19.0544, 72.8294], // Bandra West
      [19.0682, 72.8225], // Carter Road
      [19.0768, 72.8282], // Khar West
      [19.0880, 72.8315], // Santacruz West
      [19.0988, 72.8264], // Juhu Beach
    ],
    stops: [
      { name: "Bandra Station West", coords: [19.0544, 72.8294] },
      { name: "Carter Road Promenade", coords: [19.0682, 72.8225] },
      { name: "Juhu Beach Terminal", coords: [19.0988, 72.8264] },
    ]
  },
  "R-42": {
    name: "Route R-42",
    color: "#16a34a", // green
    path: [
      [19.1197, 72.8468], // Andheri West
      [19.1158, 72.8564], // Andheri Station East
      [19.1100, 72.8750], // JVLR Link
      [19.1028, 72.8876], // Saki Naka
      [19.0860, 72.9080], // Ghatkopar West
    ],
    stops: [
      { name: "Andheri West Bus Depot", coords: [19.1197, 72.8468] },
      { name: "Saki Naka Intersection", coords: [19.1028, 72.8876] },
      { name: "Ghatkopar Metro Station", coords: [19.0860, 72.9080] },
    ]
  },
  "R-5": {
    name: "Route R-5",
    color: "#d97706", // amber
    path: [
      [19.0178, 72.8478], // Dadar West
      [19.0142, 72.8385], // Prabhadevi
      [19.0060, 72.8320], // Lower Parel
      [18.9985, 72.8272], // Worli Naka
    ],
    stops: [
      { name: "Dadar Depot Terminal", coords: [19.0178, 72.8478] },
      { name: "Lower Parel Station", coords: [19.0060, 72.8320] },
      { name: "Worli Naka", coords: [18.9985, 72.8272] },
    ]
  },
  "R-18": {
    name: "Route R-18",
    color: "#0891b2", // cyan
    path: [
      [19.1294, 72.9080], // Powai Lake
      [19.1334, 72.9152], // IIT Bombay Main Gate
      [19.1191, 72.9125], // Hiranandani Gardens
      [19.1160, 72.9230], // Powai Vihar
      [19.1250, 72.9300], // Kanjurmarg Station
    ],
    stops: [
      { name: "Powai Lake", coords: [19.1294, 72.9080] },
      { name: "IIT Main Gate", coords: [19.1334, 72.9152] },
      { name: "Kanjurmarg Station East", coords: [19.1250, 72.9300] },
    ]
  },
  "R-104": {
    name: "Route R-104",
    color: "#7c3aed", // violet
    path: [
      [19.2294, 72.8600], // Borivali East
      [19.2150, 72.8550], // National Park Crossing
      [19.2064, 72.8520], // Kandivali East
      [19.1864, 72.8480], // Malad East
    ],
    stops: [
      { name: "Borivali Station East", coords: [19.2294, 72.8600] },
      { name: "Kandivali Depot", coords: [19.2064, 72.8520] },
      { name: "Malad Station East", coords: [19.1864, 72.8480] },
    ]
  }
};

export const congestionZones = [
  { name: "Dadar Circle Traffic Congestion", coords: [19.0178, 72.8478], radius: 250, severity: "critical" },
  { name: "Saki Naka Metro Intersection Congestion", coords: [19.1028, 72.8876], radius: 200, severity: "warning" },
  { name: "Worli Naka Junction Congestion", coords: [18.9985, 72.8272], radius: 150, severity: "warning" }
];

export const riskZones = [
  { name: "Marine Drive Headway Gap Area", coords: [18.9438, 72.8227], radius: 300, severity: "critical" },
  { name: "Hiranandani Bunching Risk Area", coords: [19.1191, 72.9125], radius: 200, severity: "warning" }
];

export const getBusCoords = (routeId, index) => {
  const cleanRouteId = String(routeId).replace('Route ', '');
  const route = routesData[cleanRouteId];
  if (!route) return MUMBAI_CENTER;
  
  const path = route.path;
  const numPoints = path.length;
  if (numPoints === 0) return MUMBAI_CENTER;
  if (numPoints === 1) return path[0];

  // Distribute the index evenly along segments of the route path
  const segmentCount = numPoints - 1;
  const rawSegmentIndex = index % segmentCount;
  const start = path[rawSegmentIndex];
  const end = path[rawSegmentIndex + 1];

  // Add interpolation offset based on bus number to space them out
  const factor = ((index * 3) % 10) / 10;
  
  // Calculate intermediate coordinates with minor jitter so buses don't overlap exactly
  const lat = start[0] + (end[0] - start[0]) * factor + (Math.sin(index) * 0.0002);
  const lng = start[1] + (end[1] - start[1]) * factor + (Math.cos(index) * 0.0002);

  return [lat, lng];
};
