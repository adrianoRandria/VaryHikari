import "./Navbar.scss";
import logo from "../assets/logohikariblanc.webp";
import logocouleur from "../assets/LogoHikari.webp";
import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [footerVisible, setFooterVisible] = useState(false);

  // Détecter le défilement
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Détecter l'apparition du footer
  useEffect(() => {
    const footer = document.getElementById("footer");

    if (!footer) {
      console.log("Footer introuvable !");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      {
        threshold: 0,
      }
    );

    observer.observe(footer);

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleClick = (section: string) => {
    setActiveSection(section);

    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header
      className={`navbar
        ${scrolled ? "navbar-scrolled" : ""}
        ${footerVisible ? "navbar-hidden" : ""}
      `}
    >
      <div className={`navbar_cont ${scrolled ? "navbar_cont-scrolled" : ""}`}>

        <div className="logo">
          <img
            className="logo_nav"
            src={scrolled ? logocouleur : logo}
            alt="Logo Vary Hikari"
          />
        </div>

        <div className={`navigation ${scrolled ? "navigation-scrolled" : ""}`}>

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

        </div>

        <div className="autre"></div>

      </div>
    </header>
  );
}

export default Navbar;