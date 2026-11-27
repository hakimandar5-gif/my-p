function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>
      <p className="skills-description">
        Technologies and tools I use to build modern websites.
      </p>

      <div className="skills-container">
        <div className="skill-card">
          <h3>HTML</h3>
          <p>Structure of Web Pages</p>
        </div>

        <div className="skill-card">
          <h3>CSS</h3>
          <p>Web Design and Styling</p>
        </div>

        <div className="skill-card">
          <h3>JavaScript</h3>
          <p>Interactive Web Development</p>
        </div>

        <div className="skill-card">
          <h3>React</h3>
          <p>Building User Interfaces</p>
        </div>

        <div className="skill-card">
          <h3>Tailwind CSS</h3>
          <p>Modern CSS Framework</p>
        </div>

        <div className="skill-card">
          <h3>Git & GitHub</h3>
          <p>Version Control</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
