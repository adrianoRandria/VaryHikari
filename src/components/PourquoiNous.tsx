
import "./PourquoiNous.scss";

import {
  Gem,
  Wallet,
  Van,
  ShieldCheck,
} from "lucide-react";

import useScrollReveal from "../hooks/useScrollReveal";

const avantages = [
  {
    icon: Gem,
    titre: "Une qualité premium",
    description:
      "Nous accordons une attention particulière à la qualité de notre riz afin de vous offrir un produit à la hauteur de vos attentes.",
  },
  {
    icon: Wallet,
    titre: "Un prix accessible",
    description:
      "Profitez d'un riz de qualité supérieure à un prix étudié pour rester accessible, sans compromis sur la qualité.",
  },
  {
    icon: Van,
    titre: "De la commande à la livraison",
    description:
      "Chaque commande est préparée avec soin. Nous organisons sa livraison pour vous permettre de recevoir votre riz dans les meilleures conditions.",
  },
  {
    icon: ShieldCheck,
    titre: "Une entreprise officiellement enregistrée",
    description:
      "Vary Hikari dispose de ses identifiants administratifs NIF et STAT, témoignant de l'enregistrement de son activité à Madagascar.",
    mentions: ["NIF", "STAT"],
  },
];

function PourquoiNous() {
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <section
      className="pourquoi-nous"
      id="pourquoi-nous"
      ref={revealRef}
    >
      {/* EN-TÊTE */}
      <div className="pourquoi-header">

        <div className="prq">
          <span></span>
          <p>Pourquoi choisir Vary Hikari ?</p>
          <span></span>
        </div>

        <h2 data-reveal="up" data-delay="100">
          Le luxe du bon riz,
          <br />
          <em>à un prix accessible.</em>
        </h2>

        <p
          className="pourquoi-intro"
          data-reveal="up"
          data-delay="200"
        >
          Nous croyons que chacun mérite de savourer un riz de qualité
          supérieure. Chez Vary Hikari, nous réunissons qualité,
          accessibilité et sérieux pour vous offrir une expérience
          d'achat en toute confiance.
        </p>

      </div>

      {/* CARTES DES AVANTAGES */}
      <div className="avantages-grid">

        {avantages.map((avantage, index) => {
          const Icon = avantage.icon;

          return (
            <div
              className="avantage-card"
              key={avantage.titre}
              data-reveal="up"
              data-delay={index * 130}
            >
              <div className="avantage-icon">
                <Icon size={21} strokeWidth={1.6} />
              </div>

              <h3>{avantage.titre}</h3>

              <p>{avantage.description}</p>

              {avantage.mentions && (
                <div className="mentions-admin">
                  {avantage.mentions.map((mention) => (
                    <span key={mention}>
                      <ShieldCheck size={13} />
                      {mention}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default PourquoiNous;
