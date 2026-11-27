function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p className="contact-description">
        Have a project or opportunity? Feel free to contact me.
      </p>

      <div className="contact-container">
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Your message has been submitted!");
          }}
        >
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <input type="text" placeholder="Subject" required />

          <textarea placeholder="Your Message" rows="6" required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
