function AuthLayout({ title, subtitle, children }) {
  return (
    <div
      className="container-fluid"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0F172A,#1E293B)",
      }}
    >
      <div className="row min-vh-100">

        {/* Left Side */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center">

          <div className="text-white px-5">

            <h1 className="display-4 fw-bold">
              Website Defacement Monitor
            </h1>

            <p className="lead mt-4">
              Protect your websites from unauthorized changes with
              real-time monitoring, intelligent alerts and detailed
              security reports.
            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="col-lg-6 d-flex align-items-center justify-content-center">

          <div
            className="card border-0 shadow-lg p-4"
            style={{
              width: "450px",
              borderRadius: "20px",
            }}
          >
            <h2 className="fw-bold">{title}</h2>

            <p className="text-muted">
              {subtitle}
            </p>

            {children}

          </div>

        </div>

      </div>
    </div>
  );
}

export default AuthLayout;