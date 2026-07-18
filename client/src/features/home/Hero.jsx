import DashboardPreview from "./DashboardPreview";
function Hero() {
  return (
    <section
      className="text-white d-flex align-items-center"
      style={{
        minHeight: "90vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6">

            <span className="badge bg-primary mb-3">
              Cyber Security
            </span>

            <h1 className="display-3 fw-bold">
              Protect Your Website
            </h1>

            <h2 className="display-6 mb-4">
              Detect Unauthorized Changes Instantly
            </h2>

            <p className="lead text-light">
              Website Defacement Monitor continuously scans your websites,
              compares them with trusted baselines, and alerts you whenever
              suspicious modifications are detected.
            </p>

            <div className="mt-4">

              <button className="btn btn-primary btn-lg me-3">
                Start Monitoring
              </button>

              <button className="btn btn-outline-light btn-lg">
                Learn More
              </button>

            </div>

          </div>

          {/* Right Side */}

          {/* Right Side */}
          <div className="col-lg-6 mt-5 mt-lg-0">
            <DashboardPreview />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;