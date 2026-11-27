import profileImage from "../assets/profile.jpeg";
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h3>Hello, I'm</h3>

        <h1>Hakim Azizi</h1>

        <h2>Frontend Developer</h2>

        <p>
          I build modern, responsive and user-friendly websites using HTML, CSS,
          JavaScript and React.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>
          <a href="#contact" className="secondary-btn">
            Contact Me{" "}
          </a>
        </div>
      </div>
      <div className="hero-image">
        <img src={profileImage} alt="Hakimullah Azizi" />
      </div>
    </section>
  );
}

export default Hero;
