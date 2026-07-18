import "./DashboardPreview.css";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
} from "react-icons/fa";

function DashboardPreview() {
  const websites = [
    {
      name: "example.com",
      status: "SAFE",
      icon: <FaCheckCircle className="text-success" />,
    },
    {
      name: "college.edu",
      status: "WARNING",
      icon: <FaExclamationTriangle className="text-warning" />,
    },
    {
      name: "bank-demo.com",
      status: "CRITICAL",
      icon: <FaTimesCircle className="text-danger" />,
    },
  ];

  return (
    <div className="dashboard-card text-white p-4">

      <div className="d-flex justify-content-between mb-4">
        <h5 className="fw-bold mb-0">
          Website Monitor
        </h5>

        <span className="badge bg-success" >
          ●LIVE
        </span>
      </div>

      

      <table className="table table-dark table-borderless align-middle">

        <tbody>

          {websites.map((site) => (

            <tr key={site.name}>

              <td>{site.name}</td>

              <td>{site.status}</td>

              <td className="text-end">
                {site.icon}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <hr />

      <div className="d-flex justify-content-between">

        <small>
          Last Scan: 2 min ago
        </small>

        <small>
          Risk Score: 25
        </small>

      </div>

    </div>
  );
}

export default DashboardPreview;