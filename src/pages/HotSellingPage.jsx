
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";

import featuredBooks from "../data/featuredBooks";
import BookCard from "../components/BookCard";

import "../styles/HotSellingPage.css";

const HotSellingPage = () => {
  return (
    <main className="hot-selling-page">

      {/* HERO SECTION */}

      <section className="hot-selling-hero">
        <div className="container">

          <span className="section-eyebrow">
            Atlantic Book HouseCOLLECTION
          </span>

          <h1>Popular Publications</h1>

          <p>
            Explore our featured academic and scientific
            publications across different disciplines
            and languages.
          </p>

          <div className="hot-selling-stats">
            <div>
              <strong>{featuredBooks.length}</strong>
              <span>Featured Publications</span>
            </div>

            <div>
              <strong>Global</strong>
              <span>Academic Collection</span>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURED BOOKS */}

      <section className="hot-selling-page-section">
        <div className="container">

          <div className="hot-selling-page-heading">
            <div>
              <span className="section-eyebrow">
                EDITOR'S SELECTION
              </span>

              <h2>Featured Publications</h2>

              <p>
                Discover selected titles from our academic
                publishing collection.
              </p>
            </div>
          </div>

          <div className="hot-selling-page-grid">
            {featuredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
              />
            ))}
          </div>

          {/* CATALOGUE CTA */}

          <div className="hot-selling-cta">

            <div className="hot-selling-cta-icon">
              <BookOpen size={30} />
            </div>

            <div className="hot-selling-cta-content">
              <h3>Explore Our Complete Catalogue</h3>

              <p>
                Browse our wider collection of academic
                publications across multiple languages.
              </p>
            </div>

            <Link
              to="/publications"
              className="hot-selling-cta-button"
            >
              Browse Publications <ArrowRight size={17} />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
};

export default HotSellingPage;
