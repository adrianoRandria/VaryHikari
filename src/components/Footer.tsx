
import "./Footer.scss";

import logocouleur from "../assets/LogoHikari.webp";

import {
  BookOpen,
  Home,
  Mail,
  MessageCircle,
  Phone,
  Sprout,
} from "lucide-react";

import useScrollReveal from "../hooks/useScrollReveal";

function Footer() {
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <footer
      className="footer"
      id="footer"
      ref={revealRef}
    >
      <div className="footer_comp">

        {/* PRÉSENTATION */}
        <div
          className="ft1"
          data-reveal="left"
        >
          <img
            src={logocouleur}
            alt="Logo Vary Hikari"
          />

          <h5>Du producteur au consommateur.</h5>

          <p>
            Le fruit de nos terres, cultivé avec soin et partagé avec vous.
          </p>
        </div>

        {/* LIENS ET CONTACT */}
        <div className="listlien">

          {/* DÉCOUVRIR */}
          <div
            className="footer-decouvrir ft"
            data-reveal="up"
            data-delay="100"
          >
            <h3>Découvrir</h3>

            <div className="dec">

              <span>
                <Home size={12} className="icone" />
                Accueil
              </span>

              <span>
                <BookOpen size={12} className="icone" />
                À propos
              </span>

              <span>
                <Sprout size={12} className="icone" />
                Nos produits
              </span>

            </div>
          </div>

          {/* CONTACT */}
          <div
            className="footer-contact ft"
            data-reveal="up"
            data-delay="200"
          >
            <h3>Contact</h3>

            <div className="numdiv">
              <Phone size={12} className="icone" />

              <div className="num">
                <span>+261 38 67 704 22</span>
                <span>+261 33 34 774 16</span>
                <span>+261 32 07 940 01</span>
              </div>
            </div>

            <div className="maildiv">
              <Mail size={12} className="icone" />
              <span>hagahikari12@gmail.com</span>
            </div>
          </div>

          {/* SUIVEZ-NOUS */}
          <div
            className="footer-suivi ft"
            data-reveal="up"
            data-delay="300"
          >
            <h3>Suivez-nous</h3>

            <div className="whatsapdiv">
              <MessageCircle size={12} className="icone" />

              <div className="num">
                <span>+261 33 34 774 16</span>
                <span>+261 32 07 940 01</span>
              </div>
            </div>
          </div>

        </div>

        {/* SÉPARATION */}
        <div
          className="ligne"
          data-reveal="zoom"
          data-delay="150"
        ></div>

        {/* BAS DE PAGE */}
        <div
          className="footer-bottom"
          data-reveal="up"
          data-delay="200"
        >
          <p>
            © 2026 Vary Hikari. Tous droits réservés.
          </p>

          <div className="footer-legal">
            <a href="/privacy-policy">
              Politique de confidentialité
            </a>

            <a href="/conditions-generales">
              Conditions générales de vente
            </a>

            <a href="/mentions-legales">
              Mentions légales
            </a>
          </div>
        </div>

        {/* IMAGE FINALE */}
        <div
          className="imagefin"
          data-reveal="zoom"
          data-delay="100"
        >
          <div className="coveri"></div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
