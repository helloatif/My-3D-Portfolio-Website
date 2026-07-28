import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Hi — I'm Atif Imran, a DevOps enthusiast focused on building reliable,
          automated deployment pipelines and scalable cloud-native applications.
          I enjoy working across CI/CD, containerization, and Kubernetes to ship
          production-ready systems.
        </p>
        <h4>Education</h4>
        <p className="para">
          BS Computer Science — University of Management & Technology, Lahore
          (2022–2026)
        </p>
        <h4>Technical Skills</h4>
        <p className="para">
          Languages: Python, C++, JavaScript, Dart<br />
          Cloud & DevOps: Docker, Kubernetes, GitHub Actions, Linux, Firebase<br />
          Tools: Git, VS Code, REST APIs, Node.js
        </p>
      </div>
    </div>
  );
};

export default About;
