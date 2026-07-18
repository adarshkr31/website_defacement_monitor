import { NavLink } from "react-router-dom";
import {
  FaShieldAlt,
  FaTachometerAlt,
  FaGlobe,
  FaFileAlt,
  FaBell,
  FaCog,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FaTachometerAlt /> },
    { name: "Websites", path: "/websites", icon: <FaGlobe /> },
    { name: "Reports", path: "/reports", icon: <FaFileAlt /> },
    { name: "Alerts", path: "/alerts", icon: <FaBell /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
    { name: "Profile", path: "/profile", icon: <FaUser /> },
  ];

  return (
    <div
      className="bg-dark text-white d-flex flex-column p-3"
      style={{ width: "260px", minHeight: "100vh" }}
    >
      <h3 className="mb-4">
        <FaShieldAlt className="me-2 text-primary" />
        WDM
      </h3>

      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map((item) => (
          <li className="nav-item mb-2" key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${
                  isActive ? "active bg-primary" : "text-white"
                }`
              }
            >
              <span className="me-2">{item.icon}</span>
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      <hr />

      <button className="btn btn-outline-light w-100">
        <FaSignOutAlt className="me-2" />
        Logout
      </button>
    </div>
  );
}

export default Sidebar;