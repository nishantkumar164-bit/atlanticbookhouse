
import { useMemo, useState } from "react";
import publicationsData from "../data/publications.json";
import "../styles/Publications.css";

const DEFAULT_LANGUAGE = "Hindi";

const Publications = () => {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const booksPerPage = 12;

  // Exclude English from the available language options
  const languages = [
    "All Languages",
    ...publicationsData.languages.filter(
      (lang) => lang !== "English"
    ),
  ];

  const filteredBooks = useMemo(() => {
    let books = [...publicationsData.books];

    // Show only books available in the selected language
    if (language !== "All Languages") {
      books = books.filter(
        (book) => book.translations?.[language]
      );
    }

    // Search across available translated titles and authors
    if (search.trim()) {
      const query = search.toLowerCase();

      books = books.filter((book) => {
        const searchableContent = [
          ...Object.entries(book.translations || {})
            .filter(([lang]) => lang !== "English")
            .flatMap(([, translation]) => [
              translation.title,
              translation.author,
            ]),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableContent.includes(query);
      });
    }

    // Sort by the currently selected language title
    books.sort((a, b) => {
      const titleA = (
        a.translations?.[language]?.title ||
        a.title
      ).toLowerCase();

      const titleB = (
        b.translations?.[language]?.title ||
        b.title
      ).toLowerCase();

      return sortOrder === "asc"
        ? titleA.localeCompare(titleB)
        : titleB.localeCompare(titleA);
    });

    return books;
  }, [search, language, sortOrder]);

  const totalPages = Math.ceil(
    filteredBooks.length / booksPerPage
  );

  const startIndex = (currentPage - 1) * booksPerPage;

  const currentBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  );

  const getBookTitle = (book) => {
    return book.translations?.[language]?.title || "";
  };

  const getBookAuthor = (book) => {
    return book.translations?.[language]?.author || "";
  };

  const changePage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="publications-page">

      {/* PAGE HERO */}

      <section className="publications-hero">
        <div className="publications-hero-content">
          <span className="section-eyebrow">
            EXPLORE OUR COLLECTION
          </span>

          <h1>Our Publications</h1>

          <p>
            Explore academic and scientific publications
            across multiple disciplines and languages.
            Discover knowledge that inspires research,
            learning and innovation.
          </p>

          <div className="publications-hero-stats">
            <div>
              <strong>{publicationsData.bookCount}+</strong>
              <span>Book Titles</span>
            </div>

            <div>
              <strong>
                {languages.length - 1}
              </strong>
              <span>Languages</span>
            </div>

            <div>
              <strong>Since 2008</strong>
              <span>Academic Publishing</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATALOGUE SECTION */}

      <section className="catalogue-section">

        <div className="catalogue-heading">
          <div>
            <span className="section-eyebrow">
              ATLANTIC BOOK HOUSE LIBRARY
            </span>

            <h2>Browse Our Books</h2>

            <p>
              Find publications by book title, author or language.
            </p>
          </div>
        </div>

        {/* SEARCH AND FILTERS */}

        <div className="catalogue-toolbar">

          <div className="catalogue-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search by book title or author..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              setCurrentPage(1);
            }}
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="asc">Title A - Z</option>
            <option value="desc">Title Z - A</option>
          </select>

        </div>

        {/* RESULTS COUNT */}

        <div className="catalogue-results">
          <p>
            Showing{" "}
            {filteredBooks.length > 0 ? startIndex + 1 : 0}
            {" - "}
            {Math.min(
              startIndex + booksPerPage,
              filteredBooks.length
            )}
            {" of "}
            {filteredBooks.length} publications
          </p>
        </div>

        {/* BOOK GRID */}

        {currentBooks.length > 0 ? (
          <div className="publications-grid">

            {currentBooks.map((book) => (
              <article className="publication-card" key={book.id}>

                <div className="publication-cover">
                  <div className="cover-logo">
                    Atlantic Book House
                  </div>

                  <div className="cover-decoration">
                    <span>✦</span>
                  </div>

                  <h3>{getBookTitle(book)}</h3>

                  <div className="cover-footer">
                    ACADEMIC & SCIENTIFIC PUBLICATIONS
                  </div>
                </div>

                <div className="publication-info">

                  <h3>{getBookTitle(book)}</h3>

                  <p className="publication-author">
                    {getBookAuthor(book)}
                  </p>

                  <div className="publication-language">
                    {language}
                  </div>

                  <a
                    href="/contact"
                    className="publication-enquiry"
                  >
                    Enquire About This Book →
                  </a>

                </div>

              </article>
            ))}

          </div>
        ) : (
          <div className="no-publications">
            <h3>No publications found</h3>
            <p>
              Try another search term or select a different
              language.
            </p>
          </div>
        )}

        {/* PAGINATION */}

        {totalPages > 1 && (
          <div className="publications-pagination">

            <button
              disabled={currentPage === 1}
              onClick={() => changePage(currentPage - 1)}
            >
              ← Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => changePage(currentPage + 1)}
            >
              Next →
            </button>

          </div>
        )}

      </section>

    </main>
  );
};

export default Publications;
