import React from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaBehance } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <h4>Email</h4>
              <p>farzanbithi217@gmail.com</p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <h4>Call</h4>
              <p>+8801317916319</p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <h4>Address</h4>
              <p>Savar, Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.8547820254246!2d90.28207!3d23.863212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7215c18a5ef%3A0x2eae07dd1f8a3fb!2sSavar%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1234567890"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
            ></iframe>
          </div>
        </div>

        <div className="social-links">
          <a href="#" className="social-btn" aria-label="Facebook">
            <FaFacebook />
          </a>
          <a href="#" className="social-btn" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="#" className="social-btn" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="#" className="social-btn" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="#" className="social-btn" aria-label="Behance">
            <FaBehance />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
