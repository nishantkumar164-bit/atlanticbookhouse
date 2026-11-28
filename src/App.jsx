
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Publications from "./pages/Publications";
import SubjectsPage from "./pages/SubjectsPage";
import HotSellingPage from "./pages/HotSellingPage";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";

import "./styles/global.css";

const Placeholder = ({ title }) => (
  <main className="container section">
    <h1 className="section-heading">{title}</h1>
    <div className="accent-line"></div>
    <p className="section-subtitle">
      This page is under development.
    </p>
  </main>
);

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/hot-selling" element={<HotSellingPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
