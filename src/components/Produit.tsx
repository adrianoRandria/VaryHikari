
import {
  ArrowRight,
  Wheat,
  X,
  User,
  Phone,
  Mail,
  MapPin,
  ShoppingBag,
  Scale,
  Check,
} from "lucide-react";

import "./Produit.scss";
import { useState, type FormEvent } from "react";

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
      price: 8000,
      image: basma,
      status: "Disponible sur commande",
      statusType: "available",
    },
    {
      id: 2,
      name: "Riz à sushi",
      description:
        "La douceur et la texture idéale pour donner vie à vos créations japonaises.",
      price: 10000,
      image: japo,
      status: "En vedette",
      statusType: "featured",
    },
    {
      id: 3,
      name: "Riz philippin",
      description:
        "Une douceur savoureuse et une qualité qui rendent chaque repas encore plus agréable.",
      price: 8000,
      image: fy,
      status: "Disponible sur commande",
      statusType: "available",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(1);

  // Produit sélectionné pour la commande
  const [selectedProduct, setSelectedProduct] =
    useState<(typeof products)[number] | null>(null);

  // Informations du client
  const [formData, setFormData] = useState({
    nom: "",
    telephone: "",
    email: "",
    ville: "",
    adresse: "",
    quantite: 1,
    message: "",
  });

  const emailContact = "varyhikari12@gmail.com";

  const getPosition = (index: number) => {
    const difference =
      (index - activeIndex + products.length) % products.length;

    if (difference === 0) return "center";
    if (difference === 1) return "right";
    return "left";
  };

  // Ouvrir la fenêtre de commande
  const ouvrirCommande = (
    product: (typeof products)[number]
  ) => {
    setSelectedProduct(product);

    setFormData({
      nom: "",
      telephone: "",
      email: "",
      ville: "",
      adresse: "",
      quantite: 1,
      message: "",
    });
  };

  // Fermer la fenêtre
  const fermerCommande = () => {
    setSelectedProduct(null);
  };

  // Modifier les champs
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "quantite" ? Math.max(1, Number(value)) : value,
    }));
  };

  // Calcul du prix total
  const prixTotal = selectedProduct
    ? selectedProduct.price * formData.quantite
    : 0;

  const formatPrix = (prix: number) =>
    new Intl.NumberFormat("fr-FR").format(prix) + " Ar";

  // Envoyer la demande de commande
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedProduct) return;

    const contenu = `
NOUVELLE DEMANDE DE COMMANDE - VARY HIKARI

PRODUIT : ${selectedProduct.name}
PRIX UNITAIRE : ${formatPrix(selectedProduct.price)} / kg
QUANTITÉ : ${formData.quantite} kg
TOTAL : ${formatPrix(prixTotal)}

INFORMATIONS DU CLIENT

Nom : ${formData.nom}
Téléphone : ${formData.telephone}
E-mail : ${formData.email}

VILLE : ${formData.ville}
ADRESSE DE LIVRAISON : ${formData.adresse}

MESSAGE :
${formData.message || "Aucune précision supplémentaire."}
    `;

    const sujet = `Commande de ${selectedProduct.name} - Vary Hikari`;

    const lien = `mailto:${emailContact}?subject=${encodeURIComponent(
      sujet
    )}&body=${encodeURIComponent(contenu)}`;

    window.location.href = lien;
  };

  return (
    <section className="produit container_ppale" id="produit">
      <div className="produit-container container_second">

        {/* EN-TÊTE */}
        <div className="produit-header">
          <div className="titrekely">
            <p>
              <Wheat size={15} />
              Notre sélection
            </p>
          </div>

          <p className="produit-description">
            Des variétés soigneusement sélectionnées pour leur qualité,
            leur goût et leur authenticité. Trouvez le riz qui correspond
            à vos envies.
          </p>
        </div>

        {/* CARROUSEL */}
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

                    <span className={`product-status ${product.statusType}`}>
                      {product.status}
                    </span>

                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="product-info">
                    <div className="hed">
                      <h3>{product.name}</h3>

                      <strong>
                        {formatPrix(product.price)} / kg
                      </strong>
                    </div>

                    <p>{product.description}</p>
                  </div>

                  {/* BOUTON COMMANDER */}
                  <button
                    type="button"
                    className="product-order"
                    onClick={(e) => {
                      e.stopPropagation();
                      ouvrirCommande(product);
                    }}
                  >
                    Commander ce produit
                    <ArrowRight size={14} />
                  </button>

                </div>
              );
            })}

          </div>

          {/* INDICATEURS */}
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

      {/* FENÊTRE DE COMMANDE */}
      {selectedProduct && (
        <div
          className="commande-overlay"
          onClick={fermerCommande}
        >
          <div
            className="commande-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="commande-title"
            onClick={(e) => e.stopPropagation()}
          >

            {/* FERMETURE */}
            <button
              type="button"
              className="commande-close"
              onClick={fermerCommande}
              aria-label="Fermer"
            >
              <X size={19} />
            </button>

            {/* EN-TÊTE DE LA FENÊTRE */}
            <div className="commande-header">
              <div className="commande-icon">
                <ShoppingBag size={21} />
              </div>

              <span>VARY HIKARI</span>

              <h3 id="commande-title">
                Votre commande
              </h3>

              <p>
                Complétez les informations ci-dessous pour
                effectuer votre demande.
              </p>
            </div>

            {/* RÉCAPITULATIF PRODUIT */}
            <div className="commande-product">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />

              <div className="commande-product-info">
                <h4>{selectedProduct.name}</h4>

                <span>
                  {formatPrix(selectedProduct.price)} / kg
                </span>
              </div>

              <span className="commande-product-status">
                {selectedProduct.status}
              </span>
            </div>

            {/* FORMULAIRE */}
            <form
              className="commande-form"
              onSubmit={handleSubmit}
            >

              <div className="commande-section-title">
                <User size={15} />
                Informations personnelles
              </div>

              <div className="commande-field">
                <label htmlFor="commande-nom">
                  Nom et prénom *
                </label>

                <input
                  id="commande-nom"
                  type="text"
                  name="nom"
                  placeholder="Votre nom complet"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="commande-fields-row">

                <div className="commande-field">
                  <label htmlFor="commande-telephone">
                    Téléphone *
                  </label>

                  <input
                    id="commande-telephone"
                    type="tel"
                    name="telephone"
                    placeholder="+261 ..."
                    value={formData.telephone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="commande-field">
                  <label htmlFor="commande-email">
                    Adresse e-mail
                  </label>

                  <input
                    id="commande-email"
                    type="email"
                    name="email"
                    placeholder="exemple@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="commande-section-title">
                <MapPin size={15} />
                Adresse de livraison
              </div>

              <div className="commande-field">
                <label htmlFor="commande-ville">
                  Ville / Commune *
                </label>

                <input
                  id="commande-ville"
                  type="text"
                  name="ville"
                  placeholder="Ex : Antananarivo"
                  value={formData.ville}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="commande-field">
                <label htmlFor="commande-adresse">
                  Adresse précise *
                </label>

                <input
                  id="commande-adresse"
                  type="text"
                  name="adresse"
                  placeholder="Quartier, rue, bâtiment..."
                  value={formData.adresse}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="commande-section-title">
                <Scale size={15} />
                Quantité souhaitée
              </div>

              <div className="commande-field">
                <label htmlFor="commande-quantite">
                  Nombre de kilogrammes *
                </label>

                <div className="commande-quantity">
                  <input
                    id="commande-quantite"
                    type="number"
                    name="quantite"
                    min="1"
                    step="1"
                    value={formData.quantite}
                    onChange={handleChange}
                    required
                  />

                  <span>kg</span>
                </div>
              </div>

              {/* TOTAL */}
              <div className="commande-total">
                <div>
                  <span>Prix unitaire</span>
                  <strong>
                    {formatPrix(selectedProduct.price)} / kg
                  </strong>
                </div>

                <div>
                  <span>Quantité</span>
                  <strong>{formData.quantite} kg</strong>
                </div>

                <div className="commande-total-final">
                  <span>Montant estimé</span>
                  <strong>{formatPrix(prixTotal)}</strong>
                </div>

                <small>
                  Les frais de livraison éventuels seront
                  confirmés lors de la validation de votre commande.
                </small>
              </div>

              {/* MESSAGE */}
              <div className="commande-field">
                <label htmlFor="commande-message">
                  Message supplémentaire (facultatif)
                </label>

                <textarea
                  id="commande-message"
                  name="message"
                  rows={3}
                  placeholder="Une précision concernant votre commande..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              {/* VALIDATION */}
              <button
                type="submit"
                className="commande-submit"
              >
                Envoyer ma demande
                <Check size={16} />
              </button>

              <p className="commande-note">
                Votre demande sera transmise à l'équipe Vary Hikari.
                La commande sera confirmée après vérification.
              </p>

            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Produit;
