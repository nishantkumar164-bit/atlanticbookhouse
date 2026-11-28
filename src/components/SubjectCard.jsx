
import {
  Sprout,
  PawPrint,
  Settings,
  Leaf,
  Pill,
  Grid2X2,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import "../styles/subjects.css";

const iconMap = {
  Sprout,
  PawPrint,
  Settings,
  Leaf,
  Pill,
  Grid2X2,
};

const SubjectCard = ({ subject }) => {
  const Icon = iconMap[subject.icon];

  const target =
    subject.name === "More Subjects"
      ? "/subjects"
      : `/subjects?category=${encodeURIComponent(subject.name)}`;

  return (
    <Link to={target} className="subject-card">

      <div className={`subject-icon ${subject.color}`}>
        <Icon size={32} strokeWidth={1.7} />
      </div>

      <h3>{subject.name}</h3>

      <p>{subject.description}</p>

      <span className="subject-arrow">
        Explore <ArrowRight size={16} />
      </span>

    </Link>
  );
};

export default SubjectCard;
