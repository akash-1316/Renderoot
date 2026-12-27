
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../styles/navbar.css";

const links = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Our Team", id: "team" },
  { name: "Testimonials", id: "testimonials" },
  { name: "Internships", path: "/internships" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <img src="/assets/Renderoot Jpg.png" alt="Renderoot" />
        </Link>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {links.map((link) =>
            link.path ? (
              <Link
                key={link.name}
                to={link.path}
                className={
                  location.pathname === link.path ? "active-link" : ""
                }
                onClick={closeMenu}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.id}
                href={
                  location.pathname === "/"
                    ? `#${link.id}`
                    : `/#${link.id}`
                }
                onClick={closeMenu}
              >
                {link.name}
              </a>
            )
          )}

          <a
            href={location.pathname === "/" ? "#contact" : "/#contact"}
            className="nav-cta"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
