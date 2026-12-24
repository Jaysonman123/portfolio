import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { CatHead, Paw, PeekingCat } from "../Cat/Cat.jsx";
import Button from "../ui/Button.jsx";
import "./navbar.css";

const NAV_ITEMS = [
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Certificates", id: "certificates" },
  { name: "Contact", id: "contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [pastFirstScreen, setPastFirstScreen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const jumpUntil = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    let last = window.scrollY;
    let pageHeight = document.documentElement.scrollHeight;
    const handleScroll = () => {
      const y = window.scrollY;
      const now = performance.now();
      const height = document.documentElement.scrollHeight;
      const resized = height !== pageHeight;
      pageHeight = height;
      setScrolled(y > 8);
      setPastFirstScreen(y > window.innerHeight * 0.8);
      if (y < 80) {
        setHidden(false);
      } else if (resized) {
        // A tab changed the page height and the browser adjusted the position: nobody scrolled
      } else if (now < jumpUntil.current) {
        // Travelling to a clicked link: stay away so the section heading arrives uncovered
        jumpUntil.current = Math.max(jumpUntil.current, now + 200);
        setHidden(true);
      } else if (Math.abs(y - last) < 8) {
        return; // Ignore tiny movements
      } else {
        setHidden(y > last);
      }
      last = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The active link is the section that crosses the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) =>
          setActive((id) => (isIntersecting ? target.id : id === target.id ? "" : id))
        ),
      { rootMargin: "-45% 0px -55% 0px" }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => e.key === "Escape" && setMenuOpen(false);
    const desktop = window.matchMedia("(min-width: 961px)");
    const closeOnDesktop = () => setMenuOpen(false);
    document.documentElement.classList.add("no-scroll");
    window.addEventListener("keydown", close);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.documentElement.classList.remove("no-scroll");
      window.removeEventListener("keydown", close);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  const jump = () => {
    jumpUntil.current = performance.now() + 600;
    setMenuOpen(false);
  };

  const links = (className) =>
    NAV_ITEMS.map((item, i) => (
      <li key={item.id} style={{ "--i": i }}>
        <a
          href={`#${item.id}`}
          className={className}
          aria-current={active === item.id || undefined}
          onClick={jump}
        >
          {item.name}
          <Paw className="nav-paw" />
        </a>
      </li>
    ));

  return (
    <header
      className={`navbar theme-light ${scrolled ? "scrolled" : ""} ${hidden && !menuOpen ? "hidden" : ""} ${menuOpen ? "menu-open" : ""}`}
    >
      <div className="navbar-bar">
        <div className="container navbar-row">
          <a href="#hero" className="navbar-brand" onClick={() => setMenuOpen(false)}>
            <CatHead className="brand-cat" />
            <span>Jayson Alicman</span>
          </a>

          <nav className="desktop-nav" aria-label="Main">
            <ul>{links("nav-link")}</ul>
          </nav>

          <Button variant="primary" small href="#contact" className="navbar-cta" onClick={jump}>Let's Talk</Button>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
        <ul>{links("mobile-link")}</ul>
        <Button variant="primary" href="#contact" icon="right" onClick={jump}>Let's Talk</Button>
        <PeekingCat className="mobile-menu-cat" />
      </nav>

      {/* Shares the menu's timing: away while reading down, back when scrolling up */}
      <a href="#hero" className={`icon-btn to-top ${pastFirstScreen && !hidden && !menuOpen ? "visible" : ""}`} aria-label="Back to top">
        <CatHead />
      </a>
    </header>
  );
}

export default Navbar;
