
import "../styles/Testimonials.css";

const testimonials = [
  {
    quote:
      "We are impressed by RENDEROOT’s in-depth research, dedication, and exceptionally talented team. Their creativity, professionalism, and attention to detail truly set them apart.",
    name: "Brand Visakha Dairy",
    role: "Chairman",
    initials: "CN",
  },
  {
    quote:
      "I appreciate RENDEROOT’s dedication, creative expertise, and research-driven approach to political video production, campaign communication, digital support, and public awareness. Their talented team demonstrates remarkable professionalism and commitment.",
    name: "Shri adari anand kumar garu",
    role: "BJP Andhra Pradesh Vice President",
    initials: "CN",
  },
  {
    quote:
      "I truly appreciated RENDEROOT’s approach, communication, and quality of work. Their passion and creativity gave me the confidence to entrust them with complete creative freedom. I believe in their team and vision.",
    name: "Kanchipura Pure Veg",
    role: "resshi kishan",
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
