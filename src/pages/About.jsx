
import { Link } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  Layers,
  Globe2,
  Users,
  Sprout,
  PawPrint,
  Settings,
  Leaf,
  Pill,
  CheckCircle2,
  ArrowRight,
  MapPin,
} from "lucide-react";

import "../styles/about.css";

const expertise = [
  { name: "Agriculture", icon: Sprout, color: "green" },
  { name: "Veterinary Science", icon: PawPrint, color: "orange" },
  { name: "Engineering", icon: Settings, color: "blue" },
  { name: "Traditional Medicine", icon: Leaf, color: "orange" },
  { name: "Pharmacy", icon: Pill, color: "teal" },
];

const processItems = [
  "Identification of potential authors and researchers",
  "Screening and evaluation of book proposals",
  "Content modification and professional editing",
  "Language editing and proofreading",
  "Quality-focused book design and production",
  "Author collaboration and continuous improvement",
];

const About = () => {
  return (
    <main className="about-page">

      {/* PAGE HERO */}

      <section className="about-page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>

          <div className="about-hero-content">
            <div className="accent-line"></div>

            <h1>About Us</h1>

            <p>
              A trusted academic and scientific publisher
              dedicated to advancing knowledge, research
              and education worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}

      <section className="section about-intro-section">
        <div className="container about-intro-grid">

          <div className="about-intro-image">
            <img
              src="/images/company-building.jpg"
              alt="Atlantic Book Housecompany"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="about-image-fallback">
              <BookOpen size={80} />
              <span>Atlantic Book House</span>
              <h3>Knowledge Through Publishing</h3>
            </div>
          </div>

          <div className="about-intro-content">
            <span className="about-eyebrow">
              ABOUT ATLANTIC BOOK HOUSE
            </span>

            <h2 className="section-heading">
              Publishing Knowledge,
              <span> Inspiring Excellence</span>
            </h2>

            <div className="accent-line"></div>

            <p>
              Atlantic Book House. was founded
              in 2008 for the publication of quality books
              in the fields of Agriculture, Veterinary Science,
              Engineering, Traditional Medicine and other
              academic disciplines.
            </p>

            <p>
              The company has developed a strong presence
              in scientific publishing, focusing on quality
              production, professional publishing practices
              and reader satisfaction.
            </p>

            <p>
              Our publications serve students, professors,
              researchers and professionals seeking reliable
              academic knowledge and learning resources.
            </p>
          </div>

        </div>
      </section>

      {/* COMPANY MILESTONES */}

      <section className="about-milestones">
        <div className="container milestones-grid">

          <div className="milestone-item">
            <CalendarDays />
            <div>
              <strong>2008</strong>
              <span>Established</span>
            </div>
          </div>

          <div className="milestone-item">
            <Layers />
            <div>
              <strong>74+</strong>
              <span>Publications in the Last 3 Years</span>
            </div>
          </div>

          <div className="milestone-item">
            <Globe2 />
            <div>
              <strong>3 Countries</strong>
              <span>India, USA & Ethiopia</span>
            </div>
          </div>

          <div className="milestone-item">
            <Users />
            <div>
              <strong>Author Focused</strong>
              <span>Researchers & Academics</span>
            </div>
          </div>

        </div>
      </section>

      {/* HISTORY AND EXPERTISE */}

      <section className="section about-history-section">
        <div className="container history-expertise-grid">

          <div className="history-content">
            <span className="about-eyebrow">
              OUR JOURNEY
            </span>

            <h2 className="section-heading">
              Our History
            </h2>

            <div className="accent-line"></div>

            <p>
              Since its establishment in 2008, Atlantic Book House
              has focused on publishing quality academic and
              scientific books. The company has built a strong
              network of authors, editors and researchers
              through its publishing activities.
            </p>

            <p>
              Its publishing journey reflects a commitment
              to academic development, quality production
              and making scholarly resources accessible
              to a wider readership.
            </p>
          </div>

          <div className="expertise-content">
            <span className="about-eyebrow">
              OUR SPECIALIZATIONS
            </span>

            <h2 className="section-heading">
              Publishing Expertise
            </h2>

            <div className="accent-line"></div>

            <p className="expertise-description">
              Our publications cover a diverse range of
              academic and scientific disciplines.
            </p>

            <div className="expertise-grid">
              {expertise.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="expertise-card"
                    key={item.name}
                  >
                    <div className={`expertise-icon ${item.color}`}>
                      <Icon size={31} strokeWidth={1.7} />
                    </div>

                    <h3>{item.name}</h3>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* QUALITY PROCESS */}

      <section className="section quality-section">
        <div className="container quality-grid">

          <div className="quality-image">
            <img
              src="/images/publishing-books.jpg"
              alt="Academic books and publishing"
            />
            <div className="quality-image-overlay">
              <BookOpen size={40} />
              <span>Quality in Every Publication</span>
            </div>
          </div>

          <div className="quality-content">
            <span className="about-eyebrow">
              QUALITY & PUBLISHING PROCESS
            </span>

            <h2 className="section-heading">
              Quality-Driven Publishing
            </h2>

            <div className="accent-line"></div>

            <p>
              Atlantic Book Housefollows a rigorous procedure
              at every stage of publishing to deliver
              quality academic resources.
            </p>

            <p>
              The process begins with identifying potential
              writers from national and international
              institutions of learning, research and
              development. Proposals are screened and
              content undergoes modification, language
              editing and other quality checks.
            </p>

            <div className="quality-list">
              {processItems.map((item) => (
                <div className="quality-list-item" key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* INTERNATIONAL PRESENCE */}

      <section className="section about-global-section">
        <div className="container about-global-grid">

          <div>
            <span className="about-eyebrow">
              BEYOND BOUNDARIES
            </span>

            <h2 className="section-heading">
              International Presence
            </h2>

            <div className="accent-line"></div>

            <p>
              Atlantic Book House has developed an international
              network for publicity and distribution of
              its publications, with offices located in
              India, the USA and Ethiopia.
            </p>

            <p>
              Its publications have received positive
              responses from readers across different
              countries.
            </p>
          </div>

          <div className="about-global-locations">
            <div className="location-item">
              <MapPin />
              <span>India</span>
            </div>

            <div className="location-item">
              <MapPin />
              <span>United States</span>
            </div>

            <div className="location-item">
              <MapPin />
              <span>Ethiopia</span>
            </div>

            <div className="global-globe">
              <Globe2 size={120} strokeWidth={0.8} />
            </div>
          </div>

        </div>
      </section>

      {/* COMMITMENT */}

      <section className="about-commitment-section">
        <div className="container commitment-content">
          <div>
            <span className="about-eyebrow">
              OUR COMMITMENT
            </span>

            <h2>
              Supporting Knowledge,
              Authors & Research
            </h2>

            <p>
              We value creative partnerships with authors,
              editors and researchers by providing helpful
              information, comprehensive support and
              efficient publishing services.
            </p>
          </div>

          <BookOpen size={85} strokeWidth={1} />
        </div>
      </section>

      {/* CONTACT CTA */}

      <section className="about-cta-section">
        <div className="container about-cta">
          <div>
            <h2>Partner With Us</h2>

            <p>
              Are you an author or researcher?
              Connect with Atlantic Book House and share
              your academic work with a wider audience.
            </p>
          </div>

          <Link to="/contact" className="btn">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default About;
