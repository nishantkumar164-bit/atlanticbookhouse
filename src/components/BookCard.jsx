
import { ArrowRight } from "lucide-react";
import "../styles/book-card.css";

const BookCard = ({ book }) => {
  return (
    <article className="book-card">

      <div className="book-image-wrapper">
        <img
          src={book.image}
          alt={book.title}
          className="book-image"
          loading="lazy"
        />
      </div>

      <div className="book-details">
        <span className="book-category">{book.category}</span>

        <h3>{book.title}</h3>

        <p className="book-language">
          Language: {book.language}
        </p>

        <button className="book-view-btn">
          View Details <ArrowRight size={15} />
        </button>
      </div>

    </article>
  );
};

export default BookCard;
