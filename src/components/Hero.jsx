
import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay">
        <div className="container hero-container">

          <div className="hero-content">
            <span className="hero-eyebrow">
              STUDIUM PRESS (INDIA) PVT. LTD.
            </span>

            <h1>
              Academic & Scientific
              <span> Publications for a</span>
              <span> Global Audience</span>
            </h1>

            <p>
              Publishing high-quality books in Agriculture,
              Veterinary Science, Engineering, Traditional Medicine,
              Pharmacy and allied disciplines since 2008.
            </p>

            <div className="hero-actions">
              <Link to="/about" className="btn">
                About Us <ArrowRight size={18} />
              </Link>

              <Link to="/publications" className="btn hero-secondary-btn">
                <BookOpen size={18} />
                Our Publications
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-book-stack">
              <img
                src="/images/books/book1.jpg"
                alt="Featured academic publication"
                className="hero-book hero-book-one"
              />
              <img
                src="/images/books/book2.jpg"
                alt="Scientific publication"
                className="hero-book hero-book-two"
              />
              <img
                src="/images/books/book3.jpg"
                alt="Aquaculture publication"
                className="hero-book hero-book-three"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
