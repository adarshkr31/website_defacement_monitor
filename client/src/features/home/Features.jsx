import { features } from "../../data/homeData";
function Features() {
  return (
    <section className="py-5 bg-light">

      <div className="container">

        <div className="text-center mb-5">

          <h2 className="fw-bold">
            Why Choose Website Defacement Monitor?
          </h2>

          <p className="text-muted">
            Powerful monitoring tools designed to protect your websites.
          </p>

        </div>

        <div className="row g-4">

          {features.map((feature, index) => (

            <div className="col-md-6 col-lg-3" key={index}>

              <div className="card h-100 shadow-sm border-0">

                <div className="card-body text-center">

                  <h1>{feature.icon}</h1>

                  <h4 className="mt-3">
                    {feature.title}
                  </h4>

                  <p className="text-muted mt-3">
                    {feature.description}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;