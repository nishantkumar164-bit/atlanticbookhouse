
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";

import subjects from "../data/subjects";
import SubjectCard from "../components/SubjectCard";

import "../styles/SubjectsPage.css";

const SubjectsPage = () => {
  const [searchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category");

  const selectedSubject = subjects.find(
    (subject) =>
      subject.name.toLowerCase() ===
      selectedCategory?.toLowerCase()
  );

  // Display selected category or all subjects
  const displayedSubjects = selectedSubject
    ? [selectedSubject]
    : subjects;

  return (
    <main className="subjects-page">

      {/* HERO SECTION */}

      <section className="subjects-page-hero">
        <div className="container">

          <span className="section-eyebrow">
            EXPLORE OUR ACADEMIC COLLECTION
          </span>

          <h1>Explore Subjects</h1>

          <p>
            Discover academic and scientific publications
            across diverse disciplines. Explore knowledge,
            research and ideas that contribute to education
            and innovation.
          </p>

          <div className="subjects-hero-stats">

            <div>
              <strong>{subjects.length - 1}</strong>
              <span>Featured Categories</span>
            </div>

            <div>
              <strong>Academic</strong>
              <span>Publishing Focus</span>
            </div>

          </div>
        </div>
      </section>

      {/* SUBJECT COLLECTION */}

      <section className="subjects-page-section">
        <div className="container">

          <div className="subjects-page-heading">

            <div>
              <span className="section-eyebrow">
                ATLANTIC BOOK HOUSE DISCIPLINES
              </span>

              <h2>
                {selectedSubject
                  ? selectedSubject.name
                  : "Browse All Subjects"}
              </h2>

              <p>
                {selectedSubject
                  ? selectedSubject.description
                  : "Explore our academic publishing areas and discover the disciplines covered by Atlantic Book House."}
              </p>
            </div>

            {selectedSubject && (
              <Link
                to="/subjects"
                className="all-subjects-link"
              >
                View All Subjects <ArrowRight size={17} />
              </Link>
            )}

          </div>

          {/* FILTERED SUBJECT GRID */}

          <div className="subjects-page-grid">

            {displayedSubjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
              />
            ))}

          </div>

          {/* PUBLICATIONS CTA */}

          <div className="subjects-publications-cta">

            <div className="subjects-cta-icon">
              <BookOpen size={30} />
            </div>

            <div className="subjects-cta-content">
              <h3>Discover Our Publications</h3>

              <p>
                Browse our catalogue of academic and scientific
                book titles across multiple languages.
              </p>
            </div>

            <Link
              to="/publications"
              className="subjects-cta-button"
            >
              Explore Publications <ArrowRight size={17} />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
};

export default SubjectsPage;
