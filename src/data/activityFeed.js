const activityFeed = [
  {
    id: "act-1",
    type: "INCIDENT", // INCIDENT, MESSAGE, SYSTEM
    text: "Incident Logged: Heavy traffic reported on 5th Ave. Routes R42, R10 affected.",
    timeLabel: "14:15",
    source: "System AI",
    critical: true,
  },
  {
    id: "act-2",
    type: "MESSAGE",
    text: "Driver Message: Bus #143 requesting route deviation due to parade blockage.",
    timeLabel: "14:12",
    source: "Driver Jensen",
    critical: false,
  },
  {
    id: "act-3",
    type: "SYSTEM",
    text: "Prediction Generated: High risk of headway deviation on Route R-12.",
    timeLabel: "14:05",
    source: "Active AI Assist",
    critical: false,
  },
  {
    id: "act-4",
    type: "SYSTEM",
    text: "Shift Started: Driver Mukesh Kumar checked in at Yard 4 for Bus 01.",
    timeLabel: "13:58",
    source: "Yard Manager",
    critical: false,
  }
];

export default activityFeed;
