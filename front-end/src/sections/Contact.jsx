
import { useState } from "react";
import "../styles/Contact.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Clear old feedback when the user edits the form.
    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send your message. Please try again."
        );
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Thank you! Your message has been sent successfully.",
      });

      setFormData({
        name: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        <div className="contact-heading">
          <p className="contact-eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's Make
            <br />
            Something <span>Remarkable.</span>
          </h2>

          <p className="contact-description">
            Have an idea, a brand, or a vision waiting to grow?
            Let's talk about how we can make it happen.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's start a conversation.</h3>

            <p>
              Tell us what you're building. We'll bring the creativity,
              strategy, and execution.
            </p>

            <div className="contact-detail">
              <span>EMAIL US</span>
              <a href="mailto:hello@renderoot.com">
                hr.renderoot@gmail.com
              </a>
            </div>

            <div className="contact-detail">
              <span>FOLLOW OUR JOURNEY</span>

              <div className="contact-socials">
                <a href="https://www.instagram.com/official_renderoot?lqvp=MTI5OGcwNW5yZ2duNg==" target="_blank" rel="noreferrer">Instagram ↗</a>
                <a href="https://www.linkedin.com/company/renderoot/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href="https://www.facebook.com/share/1FogguL9iR/?mibextid=wwXIfr" target="_blank" rel="noreferrer">Facebook ↗</a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">YOUR NAME</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">EMAIL ADDRESS</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="service">WHAT DO YOU NEED?</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="Social Media Management">Social Media Management</option>
                <option value="Content Creation">Content Creation</option>
                <option value="Video Production">Video Production</option>
                <option value="Influencer Marketing">Influencer Marketing</option>
                <option value="Political PR">Political PR</option>
                <option value="Brand Campaigns">Brand Campaigns</option>
                <option value="Digital Growth Strategy">Digital Growth Strategy</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">TELL US ABOUT YOUR PROJECT</label>
              <textarea
                id="message"
                name="message"
                placeholder="Share your idea with us..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                maxLength={5000}
                required
              />
            </div>

            {status.message && (
              <div
                className={`contact-feedback ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? "SENDING..." : "SEND YOUR MESSAGE"}
              {!loading && <span>↗</span>}
            </button>

          </form>

        </div>

        <div className="contact-bottom">
          <span>BIG IDEAS START WITH A CONVERSATION.</span>
          <span className="contact-star">✳</span>
        </div>

      </div>
    </section>
  );
}

export default Contact;
