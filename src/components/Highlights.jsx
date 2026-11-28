
import { BookOpen, Layers, Globe2, Users } from "lucide-react";
import "../styles/highlights.css";

const highlights = [
  {
    icon: BookOpen,
    title: "Since 2008",
    description: "A Trusted Publisher",
  },
  {
    icon: Layers,
    title: "74 Publications",
    description: "Published in the Last 3 Years",
  },
  {
    icon: Globe2,
    title: "Global Network",
    description: "International Presence",
  },
  {
    icon: Users,
    title: "Author Focused",
    description: "Support & Collaboration",
  },
];

const Highlights = () => {
  return (
    <section className="highlights-section">
      <div className="container highlights-container">
        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="highlight-item" key={index}>
              <Icon className="highlight-icon" size={38} strokeWidth={1.5} />

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Highlights;
