function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <p className="projects-description">
        Here are some of my recent projects and work.
      </p>

      <div className="projects-container">
        <div className="project-card">
          <h3>Personal Portfolio</h3>
          <p>
            A responsive personal portfolio website built with React and CSS.
          </p>
          <a href="#contact" className="project-btn">
            Contact Me
          </a>
        </div>

        <div className="project-card">
          <h3>Landing Page</h3>
          <p>A modern and responsive landing page using HTML and CSS.</p>
          <a href="#contact" className="project-btn">
            Contact Me
          </a>
        </div>

        <div className="project-card">
          <h3>Business Website</h3>
          <p>A clean business website with a modern user interface.</p>
          <a href="#contact" className="project-btn">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
