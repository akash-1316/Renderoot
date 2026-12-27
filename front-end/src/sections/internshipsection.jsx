
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Video,
  Palette,
  Camera,
} from "lucide-react";

import "../styles/internship-section.css";

const opportunities = [
  {
    icon: <Palette size={26} />,
    title: "Editing & Designing",
    description:
      "Develop creative skills in visual design, graphic editing, and digital content creation.",
  },
  {
    icon: <Video size={26} />,
    title: "Content Creation",
    description:
      "Learn to plan, create, and produce engaging content for digital platforms.",
  },
  {
    icon: <Camera size={26} />,
    title: "Cinematography & Photography",
    description:
      "Explore visual storytelling, camera techniques, photography, and video production.",
  },
];

export default function InternshipSection() {
  return (
    <section className="internship-section" id="internships">
      <div className="internship-container">
        <div className="internship-heading">
          <span className="internship-eyebrow">
            LEARN. CREATE. GROW.
          </span>

          <h2>
            Turn Your <span>Creativity</span> Into Experience.
          </h2>

          <p>
            Explore practical internship opportunities at Renderoot.
            Work on creative projects, develop industry-relevant skills,
            and take your first step towards professional growth.
          </p>
        </div>

        <div className="internship-cards">
          {opportunities.map((item, index) => (
            <div className="internship-card" key={index}>
              <div className="internship-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <Link
                to={`/apply?type=Internship&program=${encodeURIComponent(
                  item.title
                )}`}
                className="internship-apply-link"
              >
                Apply Now <ArrowUpRight size={17} />
              </Link>
            </div>
          ))}
        </div>

        <div className="internship-bottom">
          <p>
            Want to explore all our internship programs and courses?
          </p>

          <Link to="/internships" className="internship-explore-btn">
            Explore All Programs <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
