import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education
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
              <h3>2022–26</h3>
            </div>
            <p>
              Final-year undergraduate study focused on software engineering,
              backend development, cloud computing, and practical system design.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Academic Projects</h4>
                <h5>Hands-on learning</h5>
              </div>
              <h3>ONGOING</h3>
            </div>
            <p>
              Academic and personal projects that strengthen full stack
              development, APIs, automation, and cloud-native problem solving.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Current Learning</h4>
                <h5>AWS, networking, automation</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Expanding knowledge in AWS cloud, networking, and infrastructure
              automation to support scalable software and deployment workflows.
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
              Strong grounding in Python, JavaScript, C++, data structures,
              object-oriented programming, and software development principles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
