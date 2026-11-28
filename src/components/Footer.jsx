
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  ArrowRight
} from "lucide-react";

import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">

      <div className="container footer-container">

        {/* BRAND INFORMATION */}

        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/images/logo.png" alt="Studium Press Logo" />
            <h3>Studium Press (India) Pvt. Ltd.</h3>
          </div>

          <p>
            A publisher of academic and scientific books
            across diverse disciplines, dedicated to
            supporting education, research and knowledge
            sharing.
          </p>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-links">
          <h4>Quick Links</h4>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/publications">Publications</Link>
          <Link to="/subjects">Subjects</Link>
          <Link to="/hot-selling">Hot Selling</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* SUBJECTS */}

        <div className="footer-links">
          <h4>Our Subjects</h4>

          <Link to="/subjects?category=Agriculture">Agriculture</Link>
          <Link to="/subjects?category=Veterinary%20Science">Veterinary Science</Link>
          <Link to="/subjects?category=Engineering">Engineering</Link>
          <Link to="/subjects?category=Traditional%20Medicine">Traditional Medicine</Link>
          <Link to="/subjects?category=Pharmacy">Pharmacy</Link>
        </div>

        {/* CONTACT INFORMATION */}

        <div className="footer-contact">
          <h4>Contact Information</h4>

          <div className="footer-contact-item">
            <MapPin size={18} />
            <span>
              4578, 15/15 A, Ground Floor,
              Aggarwal Road, Darya Ganj,
              Near Happy School, Delhi, India.
            </span>
          </div>

          <div className="footer-contact-item">
            <Mail size={18} />
            <span>Email: atlanticbooks136@gmail.com</span>
          </div>

          

          <Link to="/contact" className="footer-contact-link">
            Get in Touch <ArrowRight size={15} />
          </Link>
        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>
            © {new Date().getFullYear()} Studium Press (India) Pvt. Ltd.
            All rights reserved.
          </p>

          <div>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms">Terms of Use</Link>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
