
import "./Propos.scss";

import {
  HandHeart,
  BookOpen,
  MapPinHouse,
  Sprout,
  Wheat,
  PackageCheck,
  Truck,
  LineDotRightHorizontal,
} from "lucide-react";

import alaotra1 from "../assets/mada_final.webp";
import alaotra2 from "../assets/riziere_alaotra.webp";
import alaotra3 from "../assets/images.webp";
import txt from "../assets/Textealaotra.webp";

import useScrollReveal from "../hooks/useScrollReveal";

function Propos() {
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <section
      className="propos container_ppale"
      id="apropos"
      ref={revealRef}
    >
      <div className="propos-container container_second">

        {/* Petit titre */}
        <div className="titrekely">
          <p>
            <HandHeart size={15} />
            Tout savoir sur nous
          </p>
        </div>

        {/* Présentation */}
        <div className="description" data-reveal="up">
          <p>
            Vary Hikari est une entreprise spécialisée dans la sélection
            et la commercialisation de riz de qualité, avec une attention
            particulière portée au riz japonais et au riz adapté à la
            préparation des sushis.
          </p>
        </div>

        {/* Histoire et galerie */}
        <div className="bas">

          {/* Partie gauche */}
          <div className="gauche" data-reveal="left">

            <h3>
              <BookOpen size={15} />
              Notre histoire
            </h3>

            <div className="desc">
              <p>
                <span>
                  <LineDotRightHorizontal size={12} className="linedot" />
                </span>
                Vary Hikari est né en 2025 d'une volonté de proposer du riz
                de qualité, adapté aux besoins des particuliers comme des
                professionnels.
              </p>

              <p>
                <span>
                  <LineDotRightHorizontal size={12} className="linedot" />
                </span>
                Parce que chaque préparation mérite un riz adapté, nous
                accordons une importance particulière au choix de nos
                produits, à leur conservation et à leur présentation.
              </p>

              <p>
                <span>
                  <LineDotRightHorizontal size={12} className="linedot" />
                </span>
                Notre ambition est de devenir une référence pour tous ceux
                qui recherchent un riz de qualité.
              </p>
            </div>

            <h3>
              <MapPinHouse size={15} />
              Du cœur des terres malgaches à votre table
            </h3>

            <div className="desc">
              <p>
                <span>
                  <LineDotRightHorizontal size={12} className="linedot" />
                </span>
                Chez Vary Hikari, nous cultivons nous-mêmes le riz que nous
                proposons à nos clients.
              </p>

              <p>
                <span>
                  <LineDotRightHorizontal size={12} className="linedot" />
                </span>
                De la préparation des terres jusqu'à la récolte, nous
                accordons une attention particulière à chaque étape de
                la production.
              </p>

              <p>
                <span>
                  <LineDotRightHorizontal size={12} className="linedot" />
                </span>
                Implantés dans des régions agricoles de Madagascar,
                notamment à Alaotra-Mangoro, nous souhaitons valoriser
                les richesses de nos terres et proposer un riz cultivé
                avec soin.
              </p>
            </div>
          </div>

          {/* Partie droite : galerie */}
          <div className="droite" data-reveal="right">

            <div className="dg" data-reveal="zoom" data-delay="100">
              <img
                src={alaotra1}
                alt="Les terres agricoles de Madagascar"
                loading="lazy"
              />
            </div>

            <div className="dm" data-reveal="zoom" data-delay="220">
              <img
                src={txt}
                alt="Présentation des terres d'Alaotra-Mangoro"
                loading="lazy"
              />
            </div>

            <div className="dd">
              <div className="dd1" data-reveal="up" data-delay="180">
                <img
                  src={alaotra2}
                  alt="Rizières de la région Alaotra-Mangoro"
                  loading="lazy"
                />
              </div>

              <div className="dd2" data-reveal="up" data-delay="320">
                <img
                  src={alaotra3}
                  alt="Paysage agricole malgache"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Les étapes de production */}
        <div className="tresbas">

          <div className="basdiv" data-reveal="up" data-delay="0">
            <h4>
              <Sprout size={17} />
              Nous cultivons
            </h4>
            <p>
              Nous sommes directement impliqués dans la production de notre riz.
            </p>
          </div>

          <div className="basdiv" data-reveal="up" data-delay="120">
            <h4>
              <Wheat size={17} />
              Nous récoltons
            </h4>
            <p>
              Nous valorisons le fruit de nos propres récoltes.
            </p>
          </div>

          <div className="basdiv" data-reveal="up" data-delay="240">
            <h4>
              <PackageCheck size={17} />
              Nous conditionnons
            </h4>
            <p>
              Nous préparons soigneusement nos produits pour nos clients.
            </p>
          </div>

          <div className="basdiv" data-reveal="up" data-delay="360">
            <h4>
              <Truck size={17} />
              Nous commercialisons
            </h4>
            <p>
              Nous vendons directement notre production.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Propos;
