import { useEffect, useState } from "react";
import { FaSync } from "react-icons/fa";
import StatusBadge from "../../components/common/StatusBadge";
import {
  getWebsites,
  checkWebsite,
  deleteWebsite,
} from "../../services/websiteService";

function WebsiteTable() {
  const [websites, setWebsites] = useState([]);

  useEffect(() => {
  loadWebsites();

  const interval = setInterval(() => {
    loadWebsites();
  }, 5000); // Refresh every 5 seconds

  return () => clearInterval(interval);
  }, []);

  const loadWebsites = async () => {
    try {
      const res = await getWebsites();
      setWebsites(res.websites);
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

    // Remove the deleted website from state
    setWebsites((prev) => prev.filter((site) => site._id !== id));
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

              {websites.map((site) => (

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

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}

export default WebsiteTable;