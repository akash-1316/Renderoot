
import "../styles/Footer.css";

import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

const services = [
  "Political PR",
  "Social Media Management",
  "Content Creation",
  "Video Production",
  "Influencer Marketing",
  "Brand Campaigns",
];

const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/yourusername/",
    icon: <FaInstagram />,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    icon: <FaLinkedinIn />,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
    icon: <FaFacebookF />,
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/",
    icon: <FaYoutube />,
  },
];

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        {/* Footer Main */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
              aria-label="Renderoot Home"
            >
              <img
                src="/assets/Logo.png"
                alt="Renderoot"
              />
            </a>

            <p>
              We turn ideas into impact through creativity,
              strategy, and digital storytelling.
            </p>

            {/* Social Media Icons */}
            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

          </div>

          {/* Explore Links */}
          <div className="footer-links">
            <h3>EXPLORE</h3>

            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#team">Our Team</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Services */}
          <div className="footer-links">
            <h3>OUR SERVICES</h3>

            {services.map((service) => (
              <a href="#about" key={service}>
                {service}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>GET IN TOUCH</h3>

            <a href="mailto:hello@renderoot.com">
              hello@renderoot.com
            </a>

            <p>
              Have a project? We'd love to hear about it.
            </p>

            <a href="#contact" className="footer-contact-link">
              START A PROJECT ↗
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} RENDEROOT.
            ALL RIGHTS RESERVED.
          </p>

          <a href="#home" className="back-to-top">
            BACK TO TOP ↑
          </a>

          <p>
            MADE WITH CREATIVITY. <span>✳</span>
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
