import { whyChooseUs } from "../../data/homeData";

function WhyChooseUs() {
  return (
    <section className="py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose Us?</h2>
          <p className="text-muted">
            Powerful features designed to keep your website secure.
          </p>
        </div>

        <div className="row g-4">

          {whyChooseUs.map((item) => {
            const Icon = item.icon;

            return (
              <div className="col-lg-3 col-md-6" key={item.id}>
                <div className="card border-0 shadow-sm h-100 text-center p-3">

                  <div className="mb-3">
                    <Icon size={45} className="text-primary" />
                  </div>

                  <h5>{item.title}</h5>

                  <p className="text-muted">
                    {item.description}
                  </p>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;