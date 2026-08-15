import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Final-year Computer Science student passionate about Software Engineering, Backend Development, Cloud, and DevOps. Experienced with Node.js, TypeScript, PostgreSQL, Docker, Kubernetes, CI/CD, AWS, and Terraform. Currently building TeamFlow, a production-style backend project focused on scalable architecture, security, caching, and monitoring.
        </p>
        <h4>Education</h4>
        <p className="para">
          BS Computer Science — University of Management & Technology, Lahore
          (2022–2026)
        </p>
        <h4>Technical Skills</h4>
        <p className="para">
          Python • JavaScript • TypeScript • C++ • Node.js • Express.js • PostgreSQL • Docker • Kubernetes • GitHub Actions • AWS • Terraform • Redis • Prometheus • Grafana • Linux • Git • CI/CD
        </p>
      </div>
    </div>
  );
};

export default About;
