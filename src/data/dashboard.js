const dashboardMetrics = {
  kpis: [
    {
      id: "active-fleet",
      title: "Active Fleet",
      value: "138 /142",
      status: "info",
      label: "97.2% Service",
      trend: [130, 132, 135, 136, 138, 138]
    },
    {
      id: "healthy-headways",
      title: "Healthy Headways",
      value: "88%",
      status: "success",
      label: "-2.1% Deviation",
      trend: [85, 86, 87, 87, 88, 88]
    },
    {
      id: "buses-at-risk",
      title: "Buses at Risk",
      value: "12",
      status: "critical",
      label: "Bunching/Gap Risk",
      trend: [8, 9, 10, 11, 12, 12]
    },
    {
      id: "avg-delay",
      title: "Average Delay",
      value: "+1.4m",
      status: "warning",
      label: "Traffic Impacting",
      trend: [0.8, 1.0, 1.2, 1.3, 1.4, 1.4]
    },
    {
      id: "active-interventions",
      title: "Active Interventions",
      value: "04",
      status: "info",
      label: "3 Pending AI Recs",
      trend: [2, 3, 3, 4, 4, 4]
    },
    {
      id: "network-stability",
      title: "Network Stability",
      value: "94.8",
      status: "success",
      label: "Stable",
      trend: [93.5, 94.0, 94.2, 94.5, 94.8, 94.8]
    }
  ]
};

export default dashboardMetrics;
