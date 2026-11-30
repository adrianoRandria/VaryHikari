
import { Hole } from "lucide-react";
import "./Produit.scss";
import { useState } from "react";
import fy from "../assets/fy.webp";
import japo from "../assets/japo.webp";
import basma from "../assets/basma.webp";

function Produit() {
  const products = [
    {
      id: 1,
      name: "Riz basmati",
      description:
        "Un parfum délicat, des grains fins et une élégance qui sublime chacun de vos plats.",
      price: "8 000 Ar / kg",
      image: basma,
      status: "Disponible sur commande",
      statusType: "available",
    },
    {
      id: 2,
      name: "Riz à sushi",
      description:
        "La douceur et la texture idéale pour donner vie à vos créations japonaises.",
      price: "10 000 Ar / kg",
      image: japo,
      status: "En vedette",
      statusType: "featured",
    },
    {
      id: 3,
      name: "Riz philippin",
      description:
        "Une douceur savoureuse et une qualité qui rendent chaque repas encore plus agréable.",
      price: "8 000 Ar / kg",
      image: fy,
      status: "Disponible sur commande",
      statusType: "available",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(1);

  const getPosition = (index: number) => {
    const difference =
      (index - activeIndex + products.length) % products.length;

    if (difference === 0) return "center";
    if (difference === 1) return "right";
    return "left";
  };

  return (
    <section className="produit container_ppale" id="produit">
      <div className="produit-container container_second">

        <div className="titrekely">
          <p>
            <Hole size={15} />
            L'excellence du riz, sous toutes ses formes.
          </p>
        </div>

        <div className="carousel-container">
          <div className="carousel-stage">

            {products.map((product, index) => {
              const position = getPosition(index);

              return (
                <div
                  key={product.id}
                  className={`product-card ${position}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="product-image">

                    {/* BADGE DU PRODUIT */}
                    <span className={`product-status ${product.statusType}`}>
                      {product.status}
                    </span>

                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <strong>{product.price}</strong>
                  </div>

                </div>
              );
            })}

          </div>

          <div className="carousel-indicators">
            {products.map((product, index) => (
              <button
                key={product.id}
                className={activeIndex === index ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Afficher ${product.name}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Produit;
