
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BookCard from "./BookCard";
import featuredBooks from "../data/featuredBooks";

const HotSelling = () => {
  return (
    <section className="section hot-selling-section">
      <div className="container">

        <div className="hot-selling-header">
          <div>
            <h2 className="section-heading">
              Hot Selling Publications
            </h2>
            <div className="accent-line"></div>
          </div>

          <Link to="/publications" className="view-all-link">
            View All Publications <ArrowRight size={18} />
          </Link>
        </div>

        <div className="books-grid">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default HotSelling;
