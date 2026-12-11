import React from "react";
import "./Footer.css";
import logo from "./FoodieHub Fresh Food Logo.png";

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer-container">
        <div className="footer-brand">
          <img
            src={logo}
            alt="Foodie Hub"
            className="footer-logo-image"
          />
          <p className="footer-about">
            Fresh food from your favourite restaurants, delivered hot and fast to your doorstep.
          </p>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">About</h4>
          <ul className="footer-links">
            <li><a href="#about">Our Story</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#offers">Offers</a></li>
          </ul>
        </div>

        <div className="footer-column footer-contact">
          <h4 className="footer-heading">Contact</h4>
          <p><span className="contact-icon">📍</span> Hyderabad, India</p>
          <p><span className="contact-icon">📞</span> +91 1234567890</p>
          <p><span className="contact-icon">✉</span> hello@FullStack.com</p>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-socials">
            <a href="#instagram">Instagram</a>
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>© 2026 FullStack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;