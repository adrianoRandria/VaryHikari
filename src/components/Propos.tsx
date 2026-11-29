

import "./Propos.scss";
import {
 HandHeart,
 BookOpen,
 MapPinHouse,
 Sprout,
 Wheat,
 PackageCheck,
 Truck,
 LineDotRightHorizontal
} from "lucide-react";
import alaotra1 from "../assets/mada_final.webp";
import alaotra2 from "../assets/riziere_alaotra.webp";
import alaotra3 from "../assets/images.webp";
import txt from "../assets/Textealaotra.webp";


function Propos() {
 
  return (
    <section className="propos container_ppale" id="propoos">
        <div className="propos-container container_second">
            <div className="titrekely">
                 
                <p><HandHeart size={15} />Tout savoir sur nous</p>
            </div>
            <div className="description">
                <p>Vary Hikari est une entreprise spécialisée dans la sélection et la commercialisation de riz de qualité, avec une attention particulière <br /> portée au riz japonais et au riz adapté à la préparation des sushis.</p>
            </div>
            <div className="bas">
                <div className="gauche">
                    <h3><BookOpen size={13} />Notre histoire </h3>
                    <div className="desc">
                        <p><span><LineDotRightHorizontal size={12} className="linedot"/> </span>Vary Hikari est né en 2025 d'une volonté de proposer du riz de qualité, adapté aux besoins des particuliers comme des professionnels.</p> <br />
                        <p><span><LineDotRightHorizontal size={12} className="linedot"/> </span>Parce que chaque préparation mérite un riz adapté, nous accordons une importance particulière au choix de nos produits, à leur conservation et à leur présentation.</p> <br />
                        <p><span><LineDotRightHorizontal size={12} className="linedot"/> </span>Notre ambition est de devenir une référence pour tous ceux qui recherchent un riz de qualité.</p>
                    </div>
                    <h3><MapPinHouse size={13}/>Du cœur des terres malgaches à votre table.</h3>
                    <div className="desc"> 
                        <p><span><LineDotRightHorizontal size={12} className="linedot"/> </span>Chez Vary Hikari, nous cultivons nous-mêmes le riz que nous proposons à nos clients.</p> <br /> 
                        <p><span><LineDotRightHorizontal size={12} className="linedot"/> </span>De la préparation des terres jusqu'à la récolte, nous accordons une attention particulière à chaque étape de la production.</p> <br />
                        <p><span><LineDotRightHorizontal size={12} className="linedot"/> </span>Implantés dans des régions agricoles de Madagascar, notamment à Alaotra-Mangoro, nous souhaitons valoriser les richesses de nos terres et proposer un riz cultivé avec soin.</p>
                    </div>
                </div>
                <div className="droite">
                    <div className="dg">
                        <img src={alaotra1} alt="carte" />
                    </div>
                    <div className="dm">
                        <img src={txt} alt="carte" />
                    </div>
                    <div className="dd">
                        <div className="dd1"><img src={alaotra2} alt="carte" /></div>
                        <div className="dd2"><img src={alaotra3} alt="carte" /></div>
                    </div>
                </div>
            </div>
            <div className="tresbas">
                <div className="basdiv">
                   
                    <h4>
                         <Sprout size={15}/>
                        Nous cultivons
                    </h4>
                    <p>Nous sommes directement les producteurs</p>
                </div>
                 <div className="basdiv">
                    <h4>
                    <Wheat size={15}/>
                        Nous recoltons
                    </h4>
                    <p>Nous valorisons le fruit de nos propres récoltes. </p>
                </div>
                 <div className="basdiv">
                    <h4>
                    <PackageCheck size={15}/>
                        Nous conditionnons
                    </h4>
                    <p>Nous préparons nos produits pour nos clients. </p>
                </div>
                <div className="basdiv">
                    <h4>
                    <Truck size={15}/>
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
