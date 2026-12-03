
import "./Navbar.scss";

import logo from "../assets/logohikariblanc.webp";
import logocouleur from "../assets/LogoHikari.webp";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [footerVisible, setFooterVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = ["accueil", "apropos", "produits", "contact"];

  // Détecter le scroll et la section active
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      setScrolled(scrollPosition > 50);

      let currentSection = "accueil";

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {
          const sectionTop = element.getBoundingClientRect().top;

          if (sectionTop <= 160) {
            currentSection = section;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Détecter l'apparition du footer
  useEffect(() => {
    const footer = document.getElementById("footer");

    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      {
        threshold: 0,
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  // Fermer le menu avec la touche Échap
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Navigation au clic
  const handleClick = (section: string) => {
    const element = document.getElementById(section);

    if (!element) return;

    setActiveSection(section);
    setMenuOpen(false);

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header
      className={`navbar
        ${scrolled ? "navbar-scrolled" : ""}
        ${footerVisible ? "navbar-hidden" : ""}
        ${menuOpen ? "navbar-menu-open" : ""}
      `}
    >
      <div
        className={`navbar_cont ${
          scrolled ? "navbar_cont-scrolled" : ""
        }`}
      >
        {/* LOGO */}
        <div className="logo">
          <img
            className="logo_nav"
            src={scrolled || menuOpen ? logocouleur : logo}
            alt="Logo Vary Hikari"
          />
        </div>

        {/* NAVIGATION DESKTOP ET MOBILE */}
        <nav
          className={`navigation ${
            scrolled ? "navigation-scrolled" : ""
          } ${menuOpen ? "navigation-open" : ""}`}
          aria-label="Navigation principale"
        >
          <button
            className={activeSection === "accueil" ? "active" : ""}
            onClick={() => handleClick("accueil")}
          >
            Accueil
          </button>

          <button
            className={activeSection === "apropos" ? "active" : ""}
            onClick={() => handleClick("apropos")}
          >
            À propos
          </button>

          <button
            className={activeSection === "produits" ? "active" : ""}
            onClick={() => handleClick("produits")}
          >
            Nos produits
          </button>

          <button
            className={activeSection === "contact" ? "active" : ""}
            onClick={() => handleClick("contact")}
          >
            Contact
          </button>
        </nav>

        {/* BOUTON HAMBURGER */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="navigation-mobile"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="autre"></div>
      </div>
    </header>
  );
}

export default Navbar;
