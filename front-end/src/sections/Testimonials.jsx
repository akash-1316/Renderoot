
import "../styles/Testimonials.css";

const testimonials = [
  {
    quote:
      "Renderoot helped us turn our ideas into a strong digital presence. Their creativity and execution made a real difference.",
    name: "Client Name",
    role: "Brand / Business Owner",
    initials: "CN",
  },
  {
    quote:
      "The team understood our vision and transformed it into content that connected with our audience.",
    name: "Client Name",
    role: "Marketing Manager",
    initials: "CN",
  },
  {
    quote:
      "From strategy to execution, the entire experience was creative, professional, and result-oriented.",
    name: "Client Name",
    role: "Project Partner",
    initials: "CN",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">

        <div className="testimonials-top">
          <div>
            <p className="testimonials-eyebrow">WORDS THAT MATTER</p>

            <h2 className="section-heading">
              Don't Just Take <span className="red-text">Our Word.</span>
            </h2>
          </div>

          <p className="testimonials-intro">
            Real connections. Shared visions. Meaningful results.
            Here's what our partners have to say.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={index}>
              <div className="quote-symbol">“</div>

              <p className="testimonial-quote">{item.quote}</p>

              <div className="testimonial-author">
                <div className="author-avatar">{item.initials}</div>

                <div>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                </div>
              </div>

              <span className="testimonial-number">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>

        <div className="testimonials-footer">
          <span>GOOD WORK. GOOD PEOPLE. GOOD WORDS.</span>
          <span className="testimonial-star">✳</span>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
