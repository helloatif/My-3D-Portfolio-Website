import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am Atif Imran, a final year Computer Science student passionate about software engineering, backend development, and DevOps. I specialize in building scalable systems and automating workflows using Linux, Docker, Kubernetes, and CI/CD pipelines. My hands on experience spans full stack development along with a growing focus on cloud native infrastructure and AWS.
        </p>
        <h4>Education</h4>
        <p className="para">
          BS Computer Science — University of Management & Technology, Lahore
          (2022–2026)
        </p>
        <h4>Technical Skills</h4>
        <p className="para">
          Python | JavaScript | C++ | Dart | Node.js | APIs 
          | Linux | Docker | Docker Compose | Kubernetes | GitHub Actions | CI/CD | AWS | 
          TCP/IP | DNS | HTTP/HTTPS | SSH | IP Address | Git | GitHub 
          | VS Code | OOP | DSA | SDLC
        </p>
      </div>
    </div>
  );
};

export default About;
