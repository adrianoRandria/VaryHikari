
import {
  ArrowRight,
  Wheat,
  X,
  User,
  MapPin,
  ShoppingBag,
  Scale,
  Check,
} from "lucide-react";

import emailjs from "@emailjs/browser";
import "./Produit.scss";

import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
  type ChangeEvent,
  type TouchEvent,
} from "react";

import fy from "../assets/fy.webp";
import japo from "../assets/japo.webp";
import basma from "../assets/basma.webp";

import useScrollReveal from "../hooks/useScrollReveal";

function Produit() {
  const revealRef = useScrollReveal<HTMLElement>();

  const [isSending, setIsSending] = useState(false);
  const [commandeEnvoyee, setCommandeEnvoyee] = useState(false);

  // Liste des produits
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

  // Carrousel
  const [activeIndex, setActiveIndex] = useState(1);

  // Gestion du glissement tactile
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastSwipeTimeRef = useRef(0);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;

    const touch = e.touches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;

    const touch = e.changedTouches[0];

    if (!touch) {
      touchStartRef.current = null;
      return;
    }

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    if (
      Math.abs(deltaX) > 50 &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      lastSwipeTimeRef.current = Date.now();

      if (deltaX < 0) {
        setActiveIndex((current) =>
          (current + 1) % products.length
        );
      } else {
        setActiveIndex((current) =>
          (current - 1 + products.length) % products.length
        );
      }
    }

    touchStartRef.current = null;
  };

  // Produit sélectionné pour la commande
  const [selectedProduct, setSelectedProduct] =
    useState<(typeof products)[number] | null>(null);

  // Bloquer le défilement du body lorsque la fenêtre est ouverte
  useEffect(() => {
    if (!selectedProduct) return;

    const ancienOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = ancienOverflow;
    };
  }, [selectedProduct]);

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

  // Adresse de réception des commandes
  const emailContact = "hagahikari12@gmail.com";

  // Vérification des informations obligatoires
  const formulaireValide =
    formData.nom.trim().length >= 2 &&
    /^\d{10}$/.test(formData.telephone) &&
    formData.ville.trim().length >= 2 &&
    formData.adresse.trim().length >= 4 &&
    Number.isInteger(formData.quantite) &&
    formData.quantite >= 1 &&
    (
      !formData.email.trim() ||
      /^[^\s@]+@gmail\.com$/i.test(formData.email.trim())
    );

  // Déterminer la position des cartes
  const getPosition = (index: number) => {
    const difference =
      (index - activeIndex + products.length) % products.length;

    if (difference === 0) return "center";
    if (difference === 1) return "right";

    return "left";
  };

  // Ouvrir la fenêtre de commande
  const ouvrirCommande = (product: (typeof products)[number]) => {
    setCommandeEnvoyee(false);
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
    if (isSending) return;
    setSelectedProduct(null);
  };

  // Modifier les champs du formulaire
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "quantite"
          ? value === ""
            ? 0
            : Number(value)
          : value,
    }));
  };

  // Téléphone : accepter uniquement 10 chiffres
  const handleTelephoneChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const telephone = e.target.value
      .replace(/\D/g, "")
      .slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      telephone,
    }));
  };

  // Calcul du prix total
  const prixTotal = selectedProduct
    ? selectedProduct.price * formData.quantite
    : 0;

  // Formater les prix
  const formatPrix = (prix: number) =>
    new Intl.NumberFormat("fr-FR").format(prix) + " Ar";

  // Envoyer la demande de commande avec EmailJS
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedProduct || !formulaireValide || isSending) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      alert(
        "La configuration de l'envoi des e-mails est incomplète."
      );
      return;
    }

    const templateParams = {
      to_email: emailContact,

      product_name: selectedProduct.name,
      product_price: formatPrix(selectedProduct.price) + " / kg",
      quantity: formData.quantite,
      total_price: formatPrix(prixTotal),

      customer_name: formData.nom.trim(),
      customer_phone: formData.telephone,
      customer_email: formData.email.trim() || "Non renseigné",

      customer_city: formData.ville.trim(),
      delivery_address: formData.adresse.trim(),

      customer_message:
        formData.message.trim() ||
        "Aucune précision supplémentaire.",
    };

    try {
      setIsSending(true);

      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        { publicKey }
      );

      setCommandeEnvoyee(true);

    } catch (error) {
      console.error("Erreur EmailJS :", error);

      alert(
        "Une erreur est survenue lors de l'envoi. Veuillez réessayer."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      className="produit container_ppale"
      id="produits"
      ref={revealRef}
    >
      <div className="produit-container container_second">

        {/* EN-TÊTE */}
        <div className="produit-header">

          <div className="titrekely">
            <p>
              <Wheat size={15} />
              Notre sélection
            </p>
          </div>

          <p
            className="produit-description"
            data-reveal="up"
            data-delay="120"
          >
            Des variétés soigneusement sélectionnées pour leur qualité,
            leur goût et leur authenticité. Trouvez le riz qui correspond
            à vos envies.
          </p>

        </div>

        {/* CARROUSEL */}
        <div
          className="carousel-container"
          data-reveal="zoom"
          data-delay="180"
        >
          <div
            className="carousel-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStartRef.current = null;
            }}
          >
            {products.map((product, index) => {
              const position = getPosition(index);

              return (
                <div
                  key={product.id}
                  className={`product-card ${position}`}
                  onClick={() => {
                    if (Date.now() - lastSwipeTimeRef.current < 500) return;
                    setActiveIndex(index);
                  }}
                >
                  <div className="product-image">
                    <span
                      className={`product-status ${product.statusType}`}
                    >
                      {product.status}
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                    />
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

                      if (Date.now() - lastSwipeTimeRef.current < 500) return;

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
          <div
            className="carousel-indicators"
            data-reveal="up"
            data-delay="300"
          >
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

            {/* BOUTON FERMER */}
            <button
              type="button"
              className="commande-close"
              onClick={fermerCommande}
              aria-label="Fermer"
              disabled={isSending}
            >
              <X size={19} />
            </button>

            {/* CONFIRMATION OU FORMULAIRE */}
            {commandeEnvoyee ? (

              <div className="commande-success">
                <div className="commande-success-icon">
                  <Check size={27} />
                </div>

                <span className="commande-success-label">
                  VARY HIKARI
                </span>

                <h3>Commande envoyée !</h3>

                <p>
                  Votre demande de commande a bien été transmise
                  à notre équipe.
                </p>

                <p>
                  Nos responsables vous contacteront prochainement
                  afin de confirmer votre commande et de convenir
                  des modalités de livraison.
                </p>

                <button
                  type="button"
                  className="commande-success-button"
                  onClick={fermerCommande}
                >
                  Terminer
                  <ArrowRight size={15} />
                </button>
              </div>

            ) : (

              <>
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

                  {/* INFORMATIONS PERSONNELLES */}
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
                      minLength={2}
                      disabled={isSending}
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
                        placeholder="0333477416"
                        value={formData.telephone}
                        onChange={handleTelephoneChange}
                        required
                        maxLength={10}
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        title="Le numéro doit contenir exactement 10 chiffres."
                        disabled={isSending}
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
                        placeholder="exemple@gmail.com"
                        value={formData.email}
                        onChange={handleChange}
                        pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
                        title="Veuillez utiliser une adresse Gmail se terminant par @gmail.com."
                        disabled={isSending}
                      />
                    </div>
                  </div>

                  {/* ADRESSE DE LIVRAISON */}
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
                      minLength={2}
                      disabled={isSending}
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
                      placeholder="Quartier..."
                      value={formData.adresse}
                      onChange={handleChange}
                      required
                      minLength={4}
                      disabled={isSending}
                    />
                  </div>

                  {/* QUANTITÉ */}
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
                        value={formData.quantite || ""}
                        onChange={handleChange}
                        required
                        disabled={isSending}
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

                      <strong>
                        {formData.quantite} kg
                      </strong>
                    </div>

                    <div className="commande-total-final">
                      <span>Montant estimé</span>

                      <strong>
                        {formatPrix(prixTotal)}
                      </strong>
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
                      disabled={isSending}
                    />
                  </div>

                  {/* BOUTON DE VALIDATION */}
                  <button
                    type="submit"
                    className="commande-submit"
                    disabled={!formulaireValide || isSending}
                  >
                    {isSending ? (
                      "Envoi en cours..."
                    ) : (
                      <>
                        Envoyer ma demande
                        <Check size={16} />
                      </>
                    )}
                  </button>

                  <p className="commande-note">
                    Votre demande sera transmise à l'équipe Vary Hikari.
                    La commande sera confirmée après vérification.
                  </p>

                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Produit;
