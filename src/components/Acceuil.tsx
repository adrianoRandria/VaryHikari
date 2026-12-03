
import "./Accueil.scss";

import titre from "../assets/titrehikari.webp";
import { ArrowDown } from "lucide-react";

import useScrollReveal from "../hooks/useScrollReveal";

function Accueil() {
  const revealRef = useScrollReveal<HTMLElement>();

  const allerAuxProduits = () => {
    document.getElementById("produits")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      className="accueil"
      id="accueil"
      ref={revealRef}
    >
      <div className="accueil-container">
        <div className="noir">

          {/* TITRE */}
          <div
            className="grandtitre"
            data-reveal="zoom"
          >
            <img src={titre} alt="Vary Hikari" />
          </div>

          {/* SOUS-TITRE */}
          <div
            className="soustitre"
            data-reveal="up"
            data-delay="150"
          >
            <p>
              Découvrez notre sélection de riz de qualité, soigneusement
              choisie pour accompagner <br />
              vos envies et donner une nouvelle saveur à vos repas.
            </p>
          </div>

          {/* BOUTON */}
          <div
            className="boutonacceuil"
            data-reveal="up"
            data-delay="300"
          >
            <button
              type="button"
              className="btn_prod"
              onClick={allerAuxProduits}
            >
              Voir nos produits
            </button>
          </div>

        </div>
      </div>

      {/* INDICATEUR DE DÉFILEMENT */}
      <p
        className="indscr"
        data-reveal="up"
        data-delay="450"
      >
        Scroller pour découvrir <ArrowDown size={15} />
      </p>
    </section>
  );
}

export default Accueil;
