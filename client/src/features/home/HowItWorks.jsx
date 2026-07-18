import { workingSteps } from "../../data/homeData";

function HowItWorks() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">How It Works</h2>
          <p className="text-muted">
            Monitor your website in four simple steps.
          </p>
        </div>

        <div className="row g-4">

          {workingSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div className="col-lg-3 col-md-6" key={step.id}>
                <div className="card border-0 shadow-sm h-100 text-center">

                  <div className="card-body">

                    <div
                      className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center mb-3"
                      style={{
                        width: "70px",
                        height: "70px",
                        fontSize: "28px",
                      }}
                    >
                      <Icon />
                    </div>

                    <h5 className="fw-bold">
                      {step.title}
                    </h5>

                    <p className="text-muted">
                      {step.description}
                    </p>

                  </div>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;