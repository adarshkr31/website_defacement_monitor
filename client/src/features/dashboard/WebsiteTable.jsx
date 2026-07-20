import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import { FaSync } from "react-icons/fa";
import StatusBadge from "../../components/common/StatusBadge";
import {
  getWebsites,
  checkWebsite,
  deleteWebsite,
} from "../../services/websiteService";

function WebsiteTable() {
  const [websites, setWebsites] = useState([]);

  // Store previous status of each website
  const previousStatus = useRef({});

  useEffect(() => {
    loadWebsites();

    // Auto refresh every 5 seconds
    const interval = setInterval(() => {
      loadWebsites();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const loadWebsites = async () => {
    try {
      const res = await getWebsites();

      const latestWebsites = res.websites;

      latestWebsites.forEach((site) => {
        const oldStatus = previousStatus.current[site._id];

        // Show popup only when Safe -> Defaced
        if (oldStatus === "Safe" && site.status === "Defaced") {
          Swal.fire({
            icon: "error",
            title: "🚨 WEBSITE DEFACEMENT DETECTED",
            html: `
              <div style="text-align:left">
                <p><strong>Website :</strong> ${site.websiteName}</p>
                <p><strong>URL :</strong> ${site.url}</p>
                <p><strong>Status :</strong> Defaced</p>
                <p><strong>Detected At :</strong> ${new Date().toLocaleString()}</p>
                <br>
                <p>Please investigate immediately.</p>
              </div>
            `,
            confirmButtonText: "Close",
            allowOutsideClick: false,
          });
        }

        // Save latest status
        previousStatus.current[site._id] = site.status;
      });

      setWebsites(latestWebsites);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheck = async (id) => {
    try {
      await checkWebsite(id);
      loadWebsites();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this website?"
    );

    if (!confirmDelete) return;

    try {
      await deleteWebsite(id);

      setWebsites((prev) => prev.filter((site) => site._id !== id));

      delete previousStatus.current[id];
    } catch (err) {
      console.error(err);
      alert("Failed to delete website.");
    }
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h4 className="mb-4">Monitored Websites</h4>

        <div className="table-responsive">
          <table className="table">
            <thead className="table-light">
              <tr>
                <th>Website</th>
                <th>URL</th>
                <th>Status</th>
                <th>Last Checked</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {websites.length > 0 ? (
                websites.map((site) => (
                  <tr key={site._id}>
                    <td>{site.websiteName}</td>

                    <td>{site.url}</td>

                    <td>
                      <StatusBadge status={site.status} />
                    </td>

                    <td>
                      {site.lastChecked
                        ? new Date(site.lastChecked).toLocaleString()
                        : "Never"}
                    </td>

                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleCheck(site._id)}
                        >
                          <FaSync className="me-2" />
                          Check
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(site._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No websites added.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default WebsiteTable;