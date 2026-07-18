import { faqs } from "../../data/homeData";

function FAQ() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Frequently Asked Questions</h2>
          <p className="text-muted">
            Everything you need to know about Website Defacement Monitoring.
          </p>
        </div>

        <div className="accordion" id="faqAccordion">

          {faqs.map((faq) => (
            <div className="accordion-item" key={faq.id}>

              <h2 className="accordion-header">

                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq${faq.id}`}
                >
                  {faq.question}
                </button>

              </h2>

              <div
                id={`faq${faq.id}`}
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >

                <div className="accordion-body">
                  {faq.answer}
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQ;