import { useEffect, useState } from "react";
import StatCard from "../../components/common/statCard";
import {
  FaGlobe,
  FaCheckCircle,
  FaExclamationTriangle,
  FaSpinner,
} from "react-icons/fa";
import { getDashboardStats } from "../../services/dashboardService";

function SummaryCards() {
  const [stats, setStats] = useState({
    total: 0,
    safe: 0,
    defaced: 0,
    checking: 0,
  });

  useEffect(() => {
  // Load immediately
  loadStats();

  // Refresh every 5 seconds
  const interval = setInterval(() => {
    loadStats();
  }, 5000);

  // Cleanup on unmount
  return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    try {
      const res = await getDashboardStats();

      setStats({
        total: res.total,
        safe: res.safe,
        defaced: res.defaced,
        checking: 0,
      });
    } catch (err) {
      console.error("Dashboard Stats Error:", err);
    }
  };

  const dashboardStats = [
    {
      id: 1,
      title: "Total Websites",
      value: stats.total,
      color: "primary",
      icon: FaGlobe,
    },
    {
      id: 2,
      title: "Safe",
      value: stats.safe,
      color: "success",
      icon: FaCheckCircle,
    },
    {
      id: 3,
      title: "Defaced",
      value: stats.defaced,
      color: "danger",
      icon: FaExclamationTriangle,
    },
    {
      id: 4,
      title: "Checking",
      value: stats.checking,
      color: "warning",
      icon: FaSpinner,
    },
  ];

  return (
    <div className="row g-4 mb-4">
      {dashboardStats.map((stat) => (
        <div className="col-lg-3 col-md-6" key={stat.id}>
          <StatCard
            title={stat.title}
            value={stat.value}
            color={stat.color}
            Icon={stat.icon}
          />
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;