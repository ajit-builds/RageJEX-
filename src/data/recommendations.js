const recommendations = [
  {
    id: "V143-R12",
    title: "Hold Bus 143 at State/Lake",
    description: "Predicted bunching with Bus 148 in 4 mins. Holding 90s restores 6-min headway.",
    confidence: 92,
    status: "QUEUED", // QUEUED, APPROVED, REJECTED
    recovery: "2m",
    priority: "HIGH PRIORITY",
    details: "Significant headway gap detected after stop #12. Holding Bus 143 for 90s will prevent bunching at Waterfront."
  },
  {
    id: "V92-R5",
    title: "Express Route Shift",
    description: "Dispatch backup vehicle to R-5 Express to clear passenger build-up at Terminal A.",
    confidence: 84,
    status: "QUEUED",
    recovery: "4m",
    priority: "MEDIUM PRIORITY",
    details: "Terminal queue length exceeds 45 passengers. Dispatching backup vehicle RT-110 reduces wait times by 8 mins."
  }
];

export default recommendations;
