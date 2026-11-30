
import "./PourquoiNous.scss";
import {
  Gem,
  Wallet,
  Sprout,
  Handshake,
  CircleQuestionMark
} from "lucide-react";

const avantages = [
  {
    icon: Gem,
    titre: "Une qualité premium",
    description:
      "Nous mettons l'accent sur la qualité de notre riz pour vous offrir une expérience à la hauteur de vos attentes.",
  },
  {
    icon: Wallet,
    titre: "Un prix accessible",
    description:
      "Profitez d'un riz de gamme supérieure à un prix étudié pour rester accessible.",
  },
  {
    icon: Sprout,
    titre: "De nos terres à votre table",
    description:
      "Nous cultivons nous-mêmes notre riz et accordons une attention particulière à chaque étape.",
  },
  {
    icon: Handshake,
    titre: "La confiance avant tout",
    description:
      "Nous privilégions la transparence, la proximité et la satisfaction de chacun de nos clients.",
  },
];

function PourquoiNous() {
  return (
    <section className="pourquoi-nous" id="pourquoi-nous">

      <div className="pourquoi-header">
        <div className="prq">
             <p>Pourquoi nous ?</p>
        </div>

        <h2>
          Le luxe du bon riz,
          <br />
          <em>à un prix accessible.</em>
        </h2>

        <p>
          Nous avons une conviction : savourer un riz de qualité
          supérieure ne devrait pas être un privilège.
          Chez Vary Hikari, nous associons qualité, savoir-faire
          et prix accessible.
        </p>
      </div>

      <div className="avantages-grid">
        {avantages.map((avantage, index) => {
          const Icon = avantage.icon;

          return (
            <div className="avantage-card" key={index}>
              <div className="avantage-icon">
                <Icon size={18} strokeWidth={1.5} />
              </div>

              <h3>{avantage.titre}</h3>

              <p>{avantage.description}</p>
            </div>
          );
        })}
      </div>

      {/* <div className="pourquoi-signature">
       
        <p>"L'excellence accessible à tous."</p>
      </div> */}

    </section>
  );
}

export default PourquoiNous;
