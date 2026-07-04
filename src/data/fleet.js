import { getBusCoords } from '../utils/mumbaiMapData';

const firstNames = ["Rajesh", "Mukesh", "Amina", "Carlos", "Sarah", "Michael", "John", "Sunita", "David", "Emily", "Wei", "Fatima", "Igor", "Kenji", "Liam"];
const lastNames = ["Kumar", "Patel", "Al-Jamil", "Garcia", "Jenkins", "Smith", "Johnson", "Sharma", "Williams", "Brown", "Zhang", "Ali", "Smirnov", "Sato", "Jones"];
const routesList = ["R-12", "R-5", "R-10", "R-42", "R-18", "R-104"];
const stopsList = ["Gateway Terminal", "Churchgate Hub", "Marine Drive Corner", "Haji Ali Crossing", "Worli Seaface Stop", "Dadar Depot Terminal", "Bandra Station West", "Juhu Beach Terminal", "Andheri West Bus Depot", "Saki Naka Intersection", "Ghatkopar Metro Station", "Lower Parel Station", "Worli Naka", "Powai Lake", "IIT Main Gate", "Kanjurmarg Station East", "Borivali Station East", "Kandivali Depot", "Malad Station East"];
const statusOptions = ["HEALTHY", "DELAYED", "CRITICAL", "OFFLINE"];

// Pre-seeded high-fidelity buses from the designs with Mumbai coordinates:
const preSeededBuses = [
  {
    id: "Bus-143",
    busNumber: "143",
    route: "R-12",
    driver: "Mukesh Kumar",
    currentStop: "Haji Ali Crossing",
    nextStop: "Worli Seaface Stop",
    speed: "24 km/h",
    delay: "+4.8m",
    status: "CRITICAL",
    occupancy: "58/70",
    latitude: 18.9774,
    longitude: 72.8091,
    journeyTimeline: [
      { time: "13:58", event: "Shift Handover completed at Dadar Yard" },
      { time: "14:02", event: "Route entered at Gateway Terminal" },
      { time: "14:08", event: "Traffic delay (+3m) at Haji Ali Crossing" },
      { time: "14:12", event: "Headway spacing warning generated: bunching risk" }
    ]
  },
  {
    id: "Bus-204",
    busNumber: "204",
    route: "R-42",
    driver: "Sarah Jenkins",
    currentStop: "Saki Naka Intersection",
    nextStop: "Ghatkopar Metro Station",
    speed: "0 km/h",
    delay: "+12.4m",
    status: "CRITICAL",
    occupancy: "42/70",
    latitude: 19.1028,
    longitude: 72.8876,
    journeyTimeline: [
      { time: "13:45", event: "Shift Handover completed" },
      { time: "13:52", event: "Route entered at Andheri Depot" },
      { time: "14:05", event: "Unscheduled stationary alert" },
      { time: "14:08", event: "Engine alert: High temperature detected. Vehicle stationary" }
    ]
  },
  {
    id: "Bus-102",
    busNumber: "102",
    route: "R-10",
    driver: "Carlos Garcia",
    currentStop: "Bandra Station West",
    nextStop: "Carter Road Promenade",
    speed: "32 km/h",
    delay: "+5.4m",
    status: "DELAYED",
    occupancy: "65/70",
    latitude: 19.0544,
    longitude: 72.8294,
    journeyTimeline: [
      { time: "14:00", event: "Shift handover completed" },
      { time: "14:05", event: "Minor delay at Bandra Intersection" }
    ]
  },
  {
    id: "Bus-148",
    busNumber: "148",
    route: "R-12",
    driver: "Amina Al-Jamil",
    currentStop: "Gateway Terminal",
    nextStop: "Churchgate Hub",
    speed: "45 km/h",
    delay: "+0.5m",
    status: "HEALTHY",
    occupancy: "18/70",
    latitude: 18.9220,
    longitude: 72.8347,
    journeyTimeline: [
      { time: "13:50", event: "Shift Handover completed" },
      { time: "13:55", event: "Route entered" }
    ]
  }
];

const generateFleet = () => {
  const list = [...preSeededBuses];
  const busNumsSet = new Set(preSeededBuses.map(b => b.busNumber));
  
  // Fill up to 150
  for (let i = 1; i <= 150; i++) {
    if (list.length >= 150) break;
    
    // Choose a unique bus number
    let busNum = String(100 + i);
    while (busNumsSet.has(busNum)) {
      busNum = String(100 + Math.floor(Math.random() * 899));
    }
    busNumsSet.add(busNum);
    
    const route = routesList[i % routesList.length];
    const first = firstNames[i % firstNames.length];
    const last = lastNames[(i + 3) % lastNames.length];
    const currentStop = stopsList[i % stopsList.length];
    const nextStop = stopsList[(i + 1) % stopsList.length];
    const status = statusOptions[i % statusOptions.length];
    
    let speed = "0 km/h";
    let delay = "On Time";
    if (status !== "OFFLINE") {
      speed = `${15 + (i * 3) % 45} km/h`;
      if (status === "DELAYED") {
        delay = `+${2 + (i % 7)}m`;
      } else if (status === "CRITICAL") {
        delay = `+${8 + (i % 12)}m`;
      }
    }
    
    const passengers = 5 + (i * 7) % 60;
    const occupancy = `${passengers}/70`;

    // Coordinates generated along the real Mumbai routes paths using interpolation helper
    const [latitude, longitude] = getBusCoords(route, i);
    
    list.push({
      id: `Bus-${busNum}`,
      busNumber: busNum,
      route,
      driver: `${first} ${last}`,
      currentStop,
      nextStop,
      speed,
      delay,
      status,
      occupancy,
      latitude,
      longitude,
      journeyTimeline: [
        { time: "13:00", event: "Shift check-in Mumbai Depot" },
        { time: "13:15", event: "Entered route corridor" }
      ]
    });
  }
  
  return list;
};

const fleet = generateFleet();
export default fleet;
