
import "../styles/About.css";

const services = [
  {
    title: "Political PR",
    description:
      "Strategic communication and digital presence that build public trust and influence.",
  },
  {
    title: "Social Media Management",
    description:
      "Building powerful social identities through strategy, consistency and engagement.",
  },
  {
    title: "Content Creation",
    description:
      "Creating compelling content that captures attention and connects with audiences.",
  },
  {
    title: "Video Production",
    description:
      "Turning ideas into impactful visual stories through professional video production.",
  },
  {
    title: "Influencer Marketing",
    description:
      "Connecting brands with the right creators to build authentic relationships.",
  },
  {
    title: "Brand Campaigns",
    description:
      "Creative campaigns designed to make brands memorable and meaningful.",
  },
  {
    title: "Movie & Event Promotion",
    description:
      "Creating excitement and visibility for movies, launches and special events.",
  },
  {
    title: "Event Coverage",
    description:
      "Capturing important moments and transforming them into engaging digital stories.",
  },
  {
    title: "Digital Growth Strategy",
    description:
      "Data-driven strategies that help businesses expand their digital reach.",
  },
  {
    title: "Design & Branding",
    description:
      "Creating distinctive visual identities that communicate your brand's personality.",
  },
  {
    title: "Paid Ads Management",
    description:
      "Targeted advertising campaigns focused on reach, performance and conversions.",
  },
  {
    title: "Community Building",
    description:
      "Developing active communities that create lasting connections with brands.",
  },
];

function AboutServices() {
  return (
    <section id="about" className="about-services-section">

      {/* ABOUT SECTION */}
      <div className="about-container">

        <div className="about-content">
          <p className="about-eyebrow">
            WHO WE ARE
          </p>

          <h2 className="section-heading">
            We turn ideas into{" "}
            <span className="red-text">impact.</span>
          </h2>

          <p className="about-description">
            Renderoot is a creative digital growth agency built to
            help brands stand out, connect with people and grow.
            We combine creativity, strategy and storytelling to
            transform ideas into meaningful digital experiences.
          </p>
        </div>

        <div className="about-highlights">
          <div className="about-highlight">
            <span>01</span>
            <h3>Creativity</h3>
            <p>
              Fresh ideas and creative thinking that make your
              brand impossible to ignore.
            </p>
          </div>

          <div className="about-highlight">
            <span>02</span>
            <h3>Strategy</h3>
            <p>
              Purpose-driven strategies that connect your brand
              with the right audience.
            </p>
          </div>

          <div className="about-highlight">
            <span>03</span>
            <h3>Impact</h3>
            <p>
              Meaningful digital experiences designed to create
              lasting results.
            </p>
          </div>
        </div>

      </div>

      {/* SERVICES SECTION */}
      <div className="services-container">

        <div className="services-heading">
          <div>
            <p className="about-eyebrow">
              WHAT WE DO
            </p>

            <h2 className="section-heading">
              Our <span className="red-text">Services.</span>
            </h2>
          </div>

          <p className="services-intro">
            Everything your brand needs to stand out,
            connect with people and grow.
          </p>
        </div>

        {/* AUTO-SCROLLING SERVICES */}
        <div className="services-marquee">

          <div className="services-track">

            {[...services, ...services].map((service, index) => (
              <article
                className="service-card"
                key={`${service.title}-${index}`}
              >
                <div className="service-card-top">
                  <span>
                    {String((index % services.length) + 1).padStart(2, "0")}
                  </span>

                  <span className="service-arrow">
                    ↗
                  </span>
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>
                </div>
              </article>
            ))}

          </div>

        </div>

        <div className="services-bottom">
          <span>ONE VISION. MULTIPLE POSSIBILITIES.</span>

          <a href="#contact">
            LET'S WORK TOGETHER ↗
          </a>
        </div>

      </div>

    </section>
  );
}

export default AboutServices;
