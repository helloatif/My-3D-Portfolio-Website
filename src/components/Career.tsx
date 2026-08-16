import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education &amp; Growth
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BS Computer Science</h4>
                <h5>University of Management &amp; Technology</h5>
              </div>
              <h3>2022–2026</h3>
            </div>
            <p>
              Final-year Computer Science student focused on software engineering,
              backend systems, databases, and cloud computing.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Hands-On Projects</h4>
                <h5>Practical Development</h5>
              </div>
              <h3>BUILDING</h3>
            </div>
            <p>
              Developing TeamFlow and practical backend, DevOps, and cloud
              projects to strengthen real-world engineering skills.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cloud &amp; DevOps</h4>
                <h5>Current Focus</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Expanding hands-on experience in Docker, Kubernetes, CI/CD, AWS,
              monitoring, automation, and deployment workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Core Foundations</h4>
                <h5>Programming &amp; CS fundamentals</h5>
              </div>
              <h3>CS</h3>
            </div>
            <p>
              Strong grounding in Python, JavaScript, TypeScript, Node.js,
              PostgreSQL, backend architecture, and system design.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
