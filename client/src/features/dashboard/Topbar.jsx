import { useState } from "react";
import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaPlus,
} from "react-icons/fa";
import { addWebsite } from "../../services/websiteService";

function Topbar() {
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    websiteName: "",
    url: "",
  });

  const handleSubmit = async () => {
    try {
      await addWebsite(formData);

      alert("Website Added Successfully");

      setShowModal(false);

      setFormData({
        websiteName: "",
        url: "",
      });

      // Refresh dashboard
      window.location.reload();

    } catch (err) {
      alert(err.response?.data?.message || "Failed to add website");
    }
  };

  return (
    <>
      <nav className="navbar bg-white shadow-sm px-4 py-3">
        <div className="container-fluid">

          {/* Left */}
          <div>
            <h4 className="mb-0 fw-bold">
              Welcome Back 👋
            </h4>

            <small className="text-muted">
              Website Defacement Monitor Dashboard
            </small>
          </div>

          {/* Right */}
          <div className="d-flex align-items-center">

            <div
              className="input-group me-3"
              style={{ width: "250px" }}
            >
              <span className="input-group-text">
                <FaSearch />
              </span>

              <input
                className="form-control"
                placeholder="Search..."
              />
            </div>

            <button
              className="btn btn-success me-3"
              onClick={() => setShowModal(true)}
            >
              <FaPlus className="me-2" />
              Add Website
            </button>

            <button className="btn btn-light me-3">
              <FaBell />
            </button>

            <div className="d-flex align-items-center">
              <FaUserCircle
                size={35}
                className="text-primary me-2"
              />

              <div>
                <div className="fw-semibold">
                  Admin
                </div>

                <small className="text-muted">
                  Administrator
                </small>
              </div>
            </div>

          </div>

        </div>
      </nav>

      {/* Modal */}

      {showModal && (

        <div
          className="modal d-block"
          style={{ background: "rgba(0,0,0,.5)" }}
        >

          <div className="modal-dialog">

            <div className="modal-content">

              <div className="modal-header">

                <h5>Add Website</h5>

                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />

              </div>

              <div className="modal-body">

                <input
                  className="form-control mb-3"
                  placeholder="Website Name"
                  value={formData.websiteName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      websiteName: e.target.value,
                    })
                  }
                />

                <input
                  className="form-control"
                  placeholder="https://example.com"
                  value={formData.url}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      url: e.target.value,
                    })
                  }
                />

              </div>

              <div className="modal-footer">

                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-primary"
                  onClick={handleSubmit}
                >
                  Save
                </button>

              </div>

            </div>

          </div>

        </div>

      )}
    </>
  );
}

export default Topbar;