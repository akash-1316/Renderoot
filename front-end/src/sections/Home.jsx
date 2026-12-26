import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "../styles/home.css";

export default function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" />

      <div className="hero-content container">
        <motion.div
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="live-dot" />
          CREATIVE DIGITAL GROWTH AGENCY
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          Our Projects.
          <br />
          <span>Your Growth.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          We turn creative ideas into powerful digital experiences.
          From social media management to content production,
          we help brands get noticed, build connections and grow.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
        >
          <a href="#about" className="primary-btn">
            Explore What We Do <ArrowUpRight size={18} />
          </a>

          <a href="#team" className="secondary-btn">
            Meet Our Team
          </a>
        </motion.div>

        <div className="hero-bottom">
          <span>WE CREATE</span>
          <i />
          <span>WE MANAGE</span>
          <i />
          <span>WE GROW</span>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>

      <div className="hero-side-text">RENDEROOT — YOUR GROWTH PARTNER</div>
    </section>
  );
}