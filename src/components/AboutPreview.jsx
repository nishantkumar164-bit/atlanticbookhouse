
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Globe2,
  Award,
  Users,
  CheckCircle2,
} from "lucide-react";

import "../styles/about-preview.css";

const AboutPreview = () => {
  const features = [
    "Quality-focused academic publications",
    "Experienced authors, editors and researchers",
    "International publishing and distribution network",
    "Commitment to education and knowledge sharing",
  ];

  return (
    <section className="section about-preview-section">
      <div className="container about-preview-container">

        <div className="about-preview-visual">
          <div className="about-visual-main">
            <BookOpen size={90} strokeWidth={1} />
            <span>STUDIUM PRESS</span>
            <h3>Knowledge Through Publishing</h3>
            <p>Academic Excellence Since 2008</p>
          </div>

          <div className="about-experience">
            <strong>2008</strong>
            <span>Established</span>
          </div>
        </div>

        <div className="about-preview-content">

          <span className="about-eyebrow">
            ABOUT OUR COMPANY
          </span>

          <h2 className="section-heading">
            Publishing Knowledge,
            <span> Inspiring Excellence</span>
          </h2>

          <div className="accent-line"></div>

          <p className="about-description">
            Studium Press (India) Pvt. Ltd. was founded in 2008
            with a vision to publish quality academic and
            scientific books. We specialize in publications
            across Agriculture, Veterinary Science, Engineering,
            Traditional Medicine and Pharmacy.
          </p>

          <p className="about-description">
            With a strong focus on quality production,
            professional publishing practices and author
            collaboration, we strive to make valuable academic
            knowledge accessible to students, researchers
            and professionals.
          </p>

          <div className="about-feature-list">
            {features.map((feature, index) => (
              <div className="about-feature" key={index}>
                <CheckCircle2 size={18} />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <Link to="/about" className="btn about-read-btn">
            Discover Our Story <ArrowRight size={18} />
          </Link>

        </div>

      </div>

      <div className="container about-stats">
        <div className="about-stat">
          <BookOpen size={30} />
          <div>
            <strong>74+</strong>
            <span>Recent Publications</span>
          </div>
        </div>

        <div className="about-stat">
          <Users size={30} />
          <div>
            <strong>Authors</strong>
            <span>Researchers & Editors</span>
          </div>
        </div>

        <div className="about-stat">
          <Globe2 size={30} />
          <div>
            <strong>Global</strong>
            <span>International Presence</span>
          </div>
        </div>

        <div className="about-stat">
          <Award size={30} />
          <div>
            <strong>Since 2008</strong>
            <span>Publishing Experience</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
