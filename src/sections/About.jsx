import cvFile from "../assets/Hakimullah_Azizi_CV.pdf";
import Education from "./Education";
function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2>About Me</h2>

        <h3>I'm Hakim Azizi</h3>

        <h4>Frontend Developer</h4>

        <p>
          I I am a dedicated Frontend Developer and an aspiring Full Stack
          Developer with a strong interest in building modern, responsive, and
          user-friendly web applications. I work with HTML, CSS, JavaScript, and
          React to create clean and functional user interfaces. I am passionate
          about web development, continuously improving my technical skills, and
          exploring new technologies. My goal is to become a skilled Full Stack
          Developer and build innovative digital solutions.
        </p>

        <a
          href={cvFile}
          download="Hakimullah_Azizi_CV.pdf"
          className="download-btn"
        >
          Download CV
        </a>
      </div>
    </section>
  );
}

export default About;
