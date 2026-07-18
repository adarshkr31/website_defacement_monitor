import {
  FaGlobe,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
} from "react-icons/fa";

export const dashboardStats = [
  {
    id: 1,
    title: "Total Websites",
    value: 120,
    color: "primary",
    icon: FaGlobe,
  },
  {
    id: 2,
    title: "Safe Websites",
    value: 115,
    color: "success",
    icon: FaCheckCircle,
  },
  {
    id: 3,
    title: "Warnings",
    value: 3,
    color: "warning",
    icon: FaExclamationTriangle,
  },
  {
    id: 4,
    title: "Critical",
    value: 2,
    color: "danger",
    icon: FaTimesCircle,
  },
];
export const websites = [
  {
    id: 1,
    name: "example.com",
    status: "Safe",
    lastScan: "2 min ago",
    riskScore: 0,
  },
  {
    id: 2,
    name: "college.edu",
    status: "Warning",
    lastScan: "5 min ago",
    riskScore: 25,
  },
  {
    id: 3,
    name: "bank-demo.com",
    status: "Critical",
    lastScan: "1 min ago",
    riskScore: 85,
  },
  {
    id: 4,
    name: "shop-demo.net",
    status: "Safe",
    lastScan: "10 min ago",
    riskScore: 0,
  },
];