
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import "../styles/navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setSubjectsOpen(false);
  };

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  return (
    <header className="site-header">
      <div className="navbar container">

        <Link to="/" className="brand" onClick={closeMenu}>
          <img
            src="/images/logo.png"
            alt="ABH Logo"
            className="brand-logo"
          />
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>

          <NavLink to="/" end className={navClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass} onClick={closeMenu}>
            About Us
          </NavLink>

          <NavLink
            to="/publications"
            className={navClass}
            onClick={closeMenu}
          >
            Publications
          </NavLink>

          <div className="nav-dropdown">
            <button
              className="nav-link dropdown-trigger"
              onClick={() => setSubjectsOpen(!subjectsOpen)}
              aria-expanded={subjectsOpen}
            >
              Subjects <ChevronDown size={15} />
            </button>

            <div className={`dropdown-menu ${subjectsOpen ? "show" : ""}`}>
              <Link to="/subjects" onClick={closeMenu}>
                All Subjects
              </Link>
              <Link to="/subjects?category=Agriculture" onClick={closeMenu}>
                Agriculture
              </Link>
              <Link to="/subjects?category=Veterinary" onClick={closeMenu}>
                Veterinary Science
              </Link>
              <Link to="/subjects?category=Engineering" onClick={closeMenu}>
                Engineering
              </Link>
              <Link to="/subjects?category=Pharmacy" onClick={closeMenu}>
                Pharmacy
              </Link>
            </div>
          </div>

          <NavLink
            to="/hot-selling"
            className={navClass}
            onClick={closeMenu}
          >
            Hot Selling
          </NavLink>

          <NavLink
            to="/contact"
            className={navClass}
            onClick={closeMenu}
          >
            Contact Us
          </NavLink>

        </nav>
      </div>
    </header>
  );
};

export default Navbar;
