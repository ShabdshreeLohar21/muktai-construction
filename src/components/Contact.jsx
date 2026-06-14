import { FaInstagram } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="contact"
    >

      <div className="contact-header">

        <span>CONTACT US</span>

        <h2>
          Let's Build Something Great
        </h2>

      </div>

      <div className="contact-grid">

        <div className="contact-card">
          <FaPhoneAlt />
          <h3>Call Us</h3>
          <p>+91 88068 68747</p>
        </div>

        <div className="contact-card">
          <FaEnvelope />
          <h3>Email</h3>
          <p>sumitlohar2018@gmail.com</p>
        </div>

        <div className="contact-card">
          <FaInstagram />
          <h3>Instagram</h3>

          <a
            href="https://www.instagram.com/muktai_construction735/"
            target="_blank"
            rel="noreferrer"
          >
            @muktai_construction735
          </a>

        </div>

        <div className="contact-card">
          <FaMapMarkerAlt />
          <h3>Location</h3>

          <a
            href="https://www.google.com/maps?q=16.46846846846847,74.19701973689672"
            target="_blank"
            rel="noreferrer"
          >
            Open in Maps
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;