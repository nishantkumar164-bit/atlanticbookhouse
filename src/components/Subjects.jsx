
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import subjects from "../data/subjects";
import SubjectCard from "./SubjectCard";

const Subjects = () => {
  return (
    <section className="section subjects-section">
      <div className="container">

        <div className="subjects-header">
          <div>
            <h2 className="section-heading">
              Browse by Subject
            </h2>

            <div className="accent-line"></div>

            <p className="section-subtitle">
              Explore academic publications across diverse
              scientific and professional disciplines.
            </p>
          </div>

          <Link to="/subjects" className="view-all-link">
            View All Subjects <ArrowRight size={18} />
          </Link>
        </div>

        <div className="subjects-grid">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Subjects;
