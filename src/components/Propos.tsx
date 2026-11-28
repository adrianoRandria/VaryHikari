

import "./Propos.scss";
import {
 HandHeart,
 BookOpen,
 MapPinHouse
} from "lucide-react";


function Propos() {
 
  return (
    <section className="propos" id="propoos">
        <div className="propos-container">
            <div className="titrekely">
                 
                <p><HandHeart size={15} />Tout savoir sur nous</p>
            </div>
            <div className="description">
                <p>Vary Hikari est une entreprise spécialisée dans la sélection et la commercialisation de riz de qualité, avec une attention particulière <br /> portée au riz japonais et au riz adapté à la préparation des sushis.</p>
            </div>
            <div className="bas">
                <div className="gauche">
                    <h3><BookOpen size={15} />Notre histoire </h3>
                    <div className="desc">
                        <p>Vary Hikari est né en 2025 d'une volonté de proposer du riz de qualité, adapté aux besoins des particuliers comme des professionnels.</p> <br />
                        <p>Parce que chaque préparation mérite un riz adapté, nous accordons une importance particulière au choix de nos produits, à leur conservation et à leur présentation.</p> <br />
                        <p>Notre ambition est de devenir une référence pour tous ceux qui recherchent un riz de qualité.</p>
                    </div>
                    <h3><MapPinHouse size={15}/>Du cœur des terres malgaches à votre table.</h3>
                    <div className="desc"> 
                        <p>Chez Vary Hikari, nous cultivons nous-mêmes le riz que nous proposons à nos clients.</p> <br /> 
                        <p>De la préparation des terres jusqu'à la récolte, nous accordons une attention particulière à chaque étape de la production.</p> <br />
                        <p>Implantés dans des régions agricoles de Madagascar, notamment à Alaotra-Mangoro, nous souhaitons valoriser les richesses de nos terres et proposer un riz cultivé avec soin.</p>
                    </div>
                </div>
                <div className="droite"></div>
            </div>
            <div className="tresbas">
                <div className="basdiv">
                    <h4>
                        Nous cultivons
                    </h4>
                    <p>Nous sommes directement les producteurs</p>
                </div>
                 <div className="basdiv">
                    <h4>
                        Nous recoltons
                    </h4>
                    <p>Nous valorisons le fruit de nos propres récoltes. </p>
                </div>
                <div className="basdiv">
                    <h4>
                       Nous commercialisons
                    </h4>
                    <p>Nous vendons directement notre production.</p>
                </div>
            </div>
        </div>
    </section>
  );
}

export default Propos;
