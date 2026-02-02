import "./Footer.css";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand */}
        <div>
          <h3>OSB Gold Loans</h3>
          <p>
            Your trusted partner for safe, transparent, and instant gold loans.
            Serving the community with integrity and care.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#why">Why Choose Us</a></li>
            <li><a href="#calculator">Loan Calculator</a></li>
            <li><a href="#contact">Apply Now</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4>Contact Us</h4>
          <p><FaPhoneAlt /> +91 95559 21890</p>
          <p><FaEnvelope /> support@osbgoldloans.com</p>
          <p>
            <FaMapMarkerAlt /> 24, Anna Salai, T. Nagar,<br />
            Chennai, Tamil Nadu – 600017
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 OSB Gold Loans. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
