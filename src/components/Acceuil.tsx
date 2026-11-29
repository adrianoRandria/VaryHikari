
import "./Accueil.scss";

import titre from "../assets/titrehikari.webp";
import {
 ArrowDown
} from "lucide-react";


function Accueil() {
  return (
    <section className="accueil" id="accueil">

      <div className="accueil-container">
        <div className="noir">
          <div className="grandtitre">
            {/* <span>Bienvenue chez</span> */}
            {/* <h1>Vary Hikari</h1> */}
            <img src={titre} alt="titre" />
          </div>
          <div className="soustitre">
            <p>Découvrez notre sélection de riz de qualité, soigneusement choisie pour accompagner <br />vos envies et donner une nouvelle saveur à vos repas.</p>
          </div>
          <div className="boutonacceuil">
            <button className="btn_prod">Voir nos produits</button>
            <button className="btn_comm">Commander maintenant</button>
          </div>
        </div>
      </div>
      <p className="indscr">Scroller pour decouvrir <ArrowDown size={15}/></p>

    </section>
  );
}

export default Accueil;
