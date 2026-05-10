import "./contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>

      <div className="contact-card">
        <p><strong>Email:</strong> support@shadowbank.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Address:</strong> ShadowBank HQ, Chennai, India</p>
      </div>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button>Send Message</button>
      </form>
    </div>
  );
}
  