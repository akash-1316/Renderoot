
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Palette,
  PenTool,
  Camera,
  Megaphone,
  Film,
  Code2,
  Layers3,
  BrainCircuit,
  Rocket,
  Sparkles,
  Clapperboard,
} from "lucide-react";

import "../styles/internships.css";

// Internship programmes
const internshipPrograms = [
  {
    number: "01",
    title: "Editing and Designing",
    category: "CREATIVE",
    description:
      "Explore visual design and editing. Develop your creative skills and learn to turn ideas into engaging visual content.",
    icon: <Palette />,
  },
  {
    number: "02",
    title: "Content Creation",
    category: "DIGITAL MEDIA",
    description:
      "Discover content planning, creative storytelling, and the process of creating engaging digital content.",
    icon: <PenTool />,
  },
  {
    number: "03",
    title: "Cinematography & Photography",
    category: "VISUAL STORYTELLING",
    description:
      "Explore camera techniques, photography, lighting, and the art of visual storytelling.",
    icon: <Camera />,
  },
];

// Courses
const courses = [
  {
    number: "01",
    title: "Editing and Designing",
    description:
      "Explore creative editing techniques and visual design.",
    icon: <Palette />,
  },
  {
    number: "02",
    title: "Content Creation",
    description:
      "Learn content planning, storytelling, and digital content creation.",
    icon: <PenTool />,
  },
  {
    number: "03",
    title: "Cinematography & Photography",
    description:
      "Discover camera operations, lighting, framing, and photography.",
    icon: <Camera />,
  },
  {
    number: "04",
    title: "Digital Marketing",
    description:
      "Explore digital marketing, social media, and online brand growth.",
    icon: <Megaphone />,
  },
  {
    number: "05",
    title: "Film Production",
    description:
      "Understand the creative process behind planning and producing films.",
    icon: <Film />,
  },
  {
    number: "06",
    title: "Web Design & Development",
    description:
      "Explore modern website design, development, and digital experiences.",
    icon: <Code2 />,
  },
  {
    number: "07",
    title: "Branding & Creative Strategy",
    description:
      "Learn about brand identity, creative direction, and brand strategy.",
    icon: <Layers3 />,
  },
  {
    number: "08",
    title: "AI & Creative Technology",
    description:
      "Explore artificial intelligence and emerging creative technologies.",
    icon: <BrainCircuit />,
  },
  {
    number: "09",
    title: "Startup Guide",
    description:
      "Discover startup fundamentals, idea development, and entrepreneurship.",
    icon: <Rocket />,
  },
];

// Generate a common application URL
const getApplicationLink = (type, program) => {
  const params = new URLSearchParams({
    type,
    program,
  });

  return `/apply?${params.toString()}`;
};

function Internships() {
  return (
    <div className="internships-page">

      {/* HERO SECTION */}
      <section className="internship-hero">
        <div className="internship-hero-content">
          <span className="internship-eyebrow">
            EXPLORE. CREATE. GROW.
          </span>

          <h1>
            Turn Your Passion
            <br />
            Into <span>Possibilities.</span>
          </h1>

          <p>
            Discover creative internship opportunities and
            professional courses designed to help you develop
            skills, explore your potential, and build your future
            with Renderoot.
          </p>

          <div className="internship-hero-actions">
            <a
              href="#internship-programs"
              className="internship-hero-btn"
            >
              Explore Internships
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#professional-courses"
              className="internship-hero-secondary"
            >
              Explore Courses
            </a>
          </div>
        </div>

        <div className="internship-hero-decoration">
          <div className="hero-circle hero-circle-one"></div>
          <div className="hero-circle hero-circle-two"></div>
          <div className="hero-circle hero-circle-three"></div>

          <span className="hero-decoration-text">R</span>

          <div className="hero-floating-card">
            <Sparkles size={18} />
            <span>CREATE YOUR FUTURE</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="internship-intro">
        <div className="internship-intro-label">
          <span>01 / ABOUT RENDEROOT</span>
        </div>

        <div className="internship-intro-content">
          <h2>
            Ideas Into Reality.
            <br />
            <span>Skills Into Success.</span>
          </h2>

          <p>
            At Renderoot, we believe creativity and technology
            can shape the future. Explore our internship
            opportunities and courses across creative fields,
            media, and technology. Discover your interests
            and take the next step in your journey.
          </p>
        </div>
      </section>

      {/* INTERNSHIP PROGRAMMES */}
      <section
        className="internship-opportunities"
        id="internship-programs"
      >
        <div className="internship-section-heading">
          <span>02 / GAIN EXPERIENCE</span>

          <h2>
            Internship <span>Programmes</span>
          </h2>

          <p>
            Explore our internship opportunities and develop
            practical skills in creative and digital fields.
          </p>
        </div>

        <div className="internship-grid">
          {internshipPrograms.map((item) => (
            <article
              className="internship-card"
              key={item.number}
            >
              <div className="internship-card-top">
                <div className="internship-icon">
                  {item.icon}
                </div>

                <span className="internship-number">
                  {item.number}
                </span>
              </div>

              <span className="internship-category">
                {item.category}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <Link
                to={getApplicationLink("Internship", item.title)}
                className="internship-card-link"
              >
                Apply Now
                <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* PROFESSIONAL COURSES */}
      <section
        className="professional-courses"
        id="professional-courses"
      >
        <div className="internship-section-heading">
          <span>03 / LEARN SOMETHING NEW</span>

          <h2>
            Explore Our <span>Courses</span>
          </h2>

          <p>
            Discover learning opportunities across creative
            industries, technology, media, and entrepreneurship.
          </p>
        </div>

        <div className="courses-grid">
          {courses.map((course) => (
            <article
              className="course-card"
              key={course.number}
            >
              <div className="course-card-top">
                <div className="course-icon">
                  {course.icon}
                </div>

                <span className="course-number">
                  {course.number}
                </span>
              </div>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <Link
                to={getApplicationLink("Course", course.title)}
                className="course-card-link"
              >
                Enroll Now
                <ArrowUpRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* WHY RENDEROOT */}
      <section className="internship-learning">
        <div className="internship-learning-content">
          <span className="internship-eyebrow">
            04 / YOUR NEXT CHAPTER
          </span>

          <h2>
            Learn. Create.
            <br />
            <span>Make an Impact.</span>
          </h2>

          <p>
            Every great journey starts with curiosity.
            Explore your interests, develop your abilities,
            and take a step towards turning your passion
            into a profession.
          </p>
        </div>

        <div className="internship-learning-points">
          <div className="learning-point">
            <span>01</span>
            <div>
              <h3>Explore Your Interests</h3>
              <p>
                Discover creative and professional fields
                that match your passion.
              </p>
            </div>
          </div>

          <div className="learning-point">
            <span>02</span>
            <div>
              <h3>Develop Your Skills</h3>
              <p>
                Strengthen your knowledge through learning
                and practical exploration.
              </p>
            </div>
          </div>

          <div className="learning-point">
            <span>03</span>
            <div>
              <h3>Build Your Future</h3>
              <p>
                Take your first steps towards professional
                growth and new opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="internship-apply">
        <div className="internship-apply-content">
          <span className="internship-eyebrow">
            05 / START YOUR JOURNEY
          </span>

          <h2>
            Your Next Big Thing
            <br />
            <span>Starts Here.</span>
          </h2>

          <p>
            Have a passion for creativity, technology, or
            storytelling? Explore our programmes and take
            your first step with Renderoot.
          </p>

          <a
            href="#internship-programs"
            className="internship-apply-btn"
          >
            Explore Programmes
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="internship-apply-decoration">
          <Clapperboard size={100} strokeWidth={1} />
        </div>
      </section>

    </div>
  );
}

export default Internships;
