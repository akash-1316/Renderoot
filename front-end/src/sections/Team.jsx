
import "../styles/Team.css";

const teamMembers = [
  {
    name: "Sasi Kumar",
    role: "CEO & Founder",
    image: "/assets/images/team/member 1.png",
    rotation: "-3deg",
  },
  {
    name: "Harsha Vardhan",
    role: "Creative Director",
    image: "/assets/images/team/member 2.png",
    rotation: "2deg",
  },
  {
    name: "Beswanth Sai Vardhan",
    role: "Marketing Lead",
    image: "/assets/images/team/member 3.png",
    rotation: "-2deg",
  },
   {
    name: "Bhanoji Rao",
    role: "Video Editing Lead",
    image: "/assets/images/team/member 5.png",
    rotation: "3deg",
  },
  {
    name: "Vinshitha Daniel ",
    role: "Design Lead",
    image: "/assets/images/team/member 4.png",
    rotation: "-2deg",
  },
  {
    name: "Bhavana Karmisetti",
    role: "Creative lead",
    image: "/assets/images/team/member 6.png",
    rotation: "3deg",
  },
  {
    name: "Bhavana Reddy",
    role: "Social media manager",
    image: "/assets/images/team/member 7.png",
    rotation: "-2deg",
  },
  {
    name: "Vinshitha Daniel ",
    role: "Design Lead",
    image: "/assets/images/team/member 8.png",
    rotation: "3deg",
  },
];

function Team() {
  return (
    <section id="team" className="team-section">
      <div className="team-container">

        <div className="team-heading">
          <p className="team-eyebrow">THE PEOPLE BEHIND THE IDEAS</p>

          <h2 className="section-heading">
            Meet the <span className="red-text">Minds.</span>
          </h2>

          <p className="team-description">
            A team of creative thinkers, storytellers, and digital
            strategists turning bold ideas into meaningful impact.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div
              className="team-card"
              key={index}
              style={{ "--rotation": member.rotation }}
            >
              <div className="polaroid">
                <div className="team-image-wrapper">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-image"
                  />
                </div>

                <div className="polaroid-caption">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="team-bottom">
          <span>CREATIVITY IS A TEAM SPORT.</span>
          <span className="team-star">✳</span>
        </div>

      </div>
    </section>
  );
}

export default Team;
