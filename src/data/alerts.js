const alerts = [
  {
    id: "alert-1",
    severity: "CRITICAL", // CRITICAL, HIGH, MEDIUM, LOW
    title: "Unscheduled Stop: Bus 204",
    message: "Engine alert: High temperature detected. Vehicle stationary.",
    timeLabel: "2m ago",
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    acknowledged: false,
  },
  {
    id: "alert-2",
    severity: "HIGH",
    title: "Congestion Spike: North Ave",
    message: "Heavy traffic detected on North Ave corridor. Delays increasing by 5+ mins.",
    timeLabel: "14m ago",
    timestamp: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
    acknowledged: false,
  },
  {
    id: "alert-3",
    severity: "MEDIUM",
    title: "Driver Shift Overlap",
    message: "Overlap detected for RT-104 shift handover. Contacting replacement driver.",
    timeLabel: "28m ago",
    timestamp: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
    acknowledged: false,
  }
];

export default alerts;
