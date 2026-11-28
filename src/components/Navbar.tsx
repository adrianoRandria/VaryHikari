

import "./Navbar.scss";
import logo from "../assets/logohikariblanc.png";
import logocouleur from "../assets/LogoHikari.png"
import { useEffect, useState } from "react";


function Navbar() {
  const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Nettoyage de l'événement
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
   const handleClick = (section: string) => {
    setActiveSection(section);
  };
  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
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
        <div className="autre">
         
        </div>
      </div>
    </header>
  );
}

export default Navbar;
