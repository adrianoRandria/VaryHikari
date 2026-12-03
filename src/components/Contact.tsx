
import "./Contact.scss";

import {
  Phone,
  Send,
  Users,
  Mail,
  MessageCircle,
  X,
} from "lucide-react";

import emailjs from "@emailjs/browser";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import useScrollReveal from "../hooks/useScrollReveal";

function Contact() {
  const revealRef = useScrollReveal<HTMLElement>();

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  });

  const [contactMode, setContactMode] = useState<
    "appel" | "whatsapp" | null
  >(null);

  const [isSending, setIsSending] = useState(false);

  const [messageStatus, setMessageStatus] = useState<
    "success" | "error" | null
  >(null);

  const emailContact = "hagahikari12@gmail.com";

  // Configuration EmailJS
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // Numéros disponibles pour les appels
  const numeros = [
    { numero: "+261 38 67 704 22", lien: "261386770422" },
    { numero: "+261 33 34 774 16", lien: "261333477416" },
    { numero: "+261 32 07 940 01", lien: "261320794001" },
  ];

  // Numéros disponibles sur WhatsApp (sans le 38)
  const numerosWhatsapp = numeros.filter(
    (item) => item.lien !== "261386770422"
  );

  // Vérification des champs obligatoires
  const formulaireValide =
    formData.nom.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) &&
    formData.sujet.trim() !== "" &&
    formData.message.trim().length >= 5;

  // Gestion des changements dans le formulaire
  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (messageStatus) {
      setMessageStatus(null);
    }
  };

  // ENVOI DU MESSAGE AVEC EMAILJS
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Vérifications avant l'envoi
    if (!formulaireValide || isSending) return;

    if (!serviceId || !templateId || !publicKey) {
      console.error("Configuration EmailJS incomplète.");
      setMessageStatus("error");
      return;
    }

    setIsSending(true);
    setMessageStatus(null);

    const templateParams = {
      to_email: emailContact,
      customer_name: formData.nom.trim(),
      customer_email: formData.email.trim(),
      customer_phone: formData.telephone.trim() || "Non renseigné",
      subject: formData.sujet,
      message: formData.message.trim(),
    };

    try {
      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        {
          publicKey: publicKey,
        }
      );

      setMessageStatus("success");

      // Réinitialisation du formulaire après succès
      setFormData({
        nom: "",
        email: "",
        telephone: "",
        sujet: "",
        message: "",
      });

    } catch (error) {
      console.error("Erreur lors de l'envoi du message :", error);
      setMessageStatus("error");

    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      className="contact container_ppale"
      id="contact"
      ref={revealRef}
    >
      <div className="contact-container container_second">

        {/* EN-TÊTE */}
        <div className="contact-header">

          <div className="titrekely" >
            <Users size={15} />
            <span>Restons en contact</span>
          </div>

          <h2 data-reveal="up" data-delay="100">
            Une question ?
            <br />
            <em>Parlons de vos préférences.</em>
          </h2>

        </div>

        <div className="contact-content">

          {/* INFORMATIONS */}
          <div
            className="contact-info"
            data-reveal="left"
          >

            <h3>Nous sommes à votre écoute.</h3>

            <p
              className="info-description"
              data-reveal="up"
              data-delay="100"
            >
              Choisissez le moyen qui vous convient pour
              échanger avec notre équipe.
            </p>

            <div className="contact-details">

              {/* TÉLÉPHONE */}
              <div
                className="contact-item"
                data-reveal="up"
                data-delay="150"
              >
                <div className="contact-icon">
                  <Phone size={17} />
                </div>

                <div>
                  <h4>Téléphone</h4>

                  {numeros.map((item) => (
                    <p key={item.lien}>{item.numero}</p>
                  ))}
                </div>
              </div>

              {/* EMAIL */}
              <a
                href={`mailto:${emailContact}`}
                className="contact-item"
                data-reveal="up"
                data-delay="250"
              >
                <div className="contact-icon">
                  <Mail size={17} />
                </div>

                <div>
                  <h4>E-mail</h4>
                  <p>{emailContact}</p>
                </div>
              </a>

            </div>

            {/* BOUTONS DE CONTACT */}
            <div
              className="contact-actions"
              data-reveal="up"
              data-delay="300"
            >

              <button
                type="button"
                className="appeler"
                onClick={() => setContactMode("appel")}
              >
                Appeler maintenant
                <Phone size={15} />
              </button>

              <button
                type="button"
                className="whatsapp-button"
                onClick={() => setContactMode("whatsapp")}
              >
                WhatsApp
                <MessageCircle size={16} />
              </button>

            </div>

          </div>

          {/* FORMULAIRE */}
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            data-reveal="right"
          >

            <div className="form-heading">
              <h3>Envoyez-nous un message</h3>

              <p>
                Remplissez ce formulaire et décrivez-nous
                votre besoin.
              </p>
            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="nom">Nom complet *</label>

                <input
                  type="text"
                  id="nom"
                  name="nom"
                  placeholder="Votre nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  minLength={2}
                  disabled={isSending}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Adresse e-mail *</label>

               <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="exemple@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
                  title="Veuillez utiliser une adresse Gmail se terminant par @gmail.com."
                  disabled={isSending}
                />
              </div>

            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="telephone">Téléphone</label>

                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  placeholder="0333477416"
                  value={formData.telephone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 10);

                    setFormData((prev) => ({
                      ...prev,
                      telephone: value,
                    }));

                    setMessageStatus(null);
                  }}
                  required
                  maxLength={10}
                  inputMode="numeric"
                  disabled={isSending}
                  />
              </div>

              <div className="form-group">
                <label htmlFor="sujet">Sujet *</label>

                <select
                  id="sujet"
                  name="sujet"
                  value={formData.sujet}
                  onChange={handleChange}
                  required
                  disabled={isSending}
                >
                  <option value="">Choisir un sujet</option>

                  <option value="Commande">
                    Passer une commande
                  </option>

                  <option value="Demande de prix">
                    Demande de prix
                  </option>

                  <option value="Information">
                    Informations sur nos produits
                  </option>

                  <option value="Partenariat">
                    Partenariat professionnel
                  </option>

                  <option value="Autre">
                    Autre demande
                  </option>
                </select>
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="message">Votre message *</label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Comment pouvons-nous vous aider ?"
                value={formData.message}
                onChange={handleChange}
                required
                minLength={5}
                disabled={isSending}
              />
            </div>

            {/* MESSAGE DE CONFIRMATION OU D'ERREUR */}
            {messageStatus === "success" && (
              <p className="contact-success" role="status">
                <Mail size={14} />
                Votre message a bien été envoyé. Merci de nous avoir contactés !
              </p>
            )}

            {messageStatus === "error" && (
              <p className="contact-error" role="alert">
                Une erreur est survenue. Vérifiez votre connexion
                et réessayez.
              </p>
            )}

            {/* BOUTON D'ENVOI */}
            <button
              type="submit"
              className="contact-submit"
              disabled={!formulaireValide || isSending}
            >
              {isSending
                ? "Envoi en cours..."
                : "Envoyer le message"}

              {isSending ? (
                <span className="send-loader"></span>
              ) : (
                <Send size={15} />
              )}
            </button>

          </form>

        </div>
      </div>

      {/* FENÊTRE DE SÉLECTION DES NUMÉROS */}
      {contactMode && (
        <div
          className="contact-modal-overlay"
          onClick={() => setContactMode(null)}
        >
          <div
            className="contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={(e) => e.stopPropagation()}
          >

            {/* FERMETURE */}
            <button
              type="button"
              className="modal-close"
              onClick={() => setContactMode(null)}
              aria-label="Fermer"
            >
              <X size={18} />
            </button>

            {/* ICÔNE */}
            <div className="modal-icon">
              {contactMode === "appel" ? (
                <Phone size={22} />
              ) : (
                <MessageCircle size={22} />
              )}
            </div>

            {/* TITRE */}
            <h3 id="contact-modal-title">
              {contactMode === "appel"
                ? "Choisissez un numéro"
                : "Contacter sur WhatsApp"}
            </h3>

            <p className="modal-description">
              {contactMode === "appel"
                ? "Sélectionnez le numéro que vous souhaitez appeler."
                : "Sélectionnez le numéro pour démarrer une conversation WhatsApp."}
            </p>

            {/* LISTE DES NUMÉROS */}
            <div className="modal-numbers">

              {(contactMode === "appel"
                ? numeros
                : numerosWhatsapp
              ).map((item) => (
                <a
                  key={item.lien}
                  className="modal-number"
                  href={
                    contactMode === "appel"
                      ? `tel:+${item.lien}`
                      : `https://wa.me/${item.lien}`
                  }
                  target={
                    contactMode === "whatsapp"
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    contactMode === "whatsapp"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={() => setContactMode(null)}
                >
                  <span className="number-icon">
                    {contactMode === "appel" ? (
                      <Phone size={16} />
                    ) : (
                      <MessageCircle size={16} />
                    )}
                  </span>

                  <span>{item.numero}</span>

                  <span className="number-arrow">→</span>
                </a>
              ))}

            </div>

            {/* ANNULER */}
            <button
              type="button"
              className="modal-cancel"
              onClick={() => setContactMode(null)}
            >
              Annuler
            </button>

          </div>
        </div>
      )}

    </section>
  );
}

export default Contact;
