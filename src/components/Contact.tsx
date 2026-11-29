
import "./Contact.scss";
import anim from "../assets/illustr.webp"
import { Phone, Send, UsersCollaboration } from "lucide-react";
import { useState, type FormEvent } from "react";



function Contact() {
     const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Données du formulaire :", formData);

    alert("Merci ! Votre message a bien été préparé.");

    setFormData({
      nom: "",
      email: "",
      telephone: "",
      sujet: "",
      message: "",
    });
  };
  return (
    <section className="contact container_ppale" id="contact">
      <div className="contact-container container_second">
        {/* <div className="gauchec">
            <img src={anim} alt="image non disponible" />
        </div>
        <div className="droitec"> */}
            <div className="contact-header">
                <div className="titrekely">
                    <p><UsersCollaboration size={15} />Restons en contact</p>
                </div>
                <div className="description">
                    <p>Parlons de votre prochain achat.</p>
                </div>
                {/* <p className="contp">
                    Une question, une commande ou une demande particulière ?
                    Notre équipe est à votre écoute.
                </p> */}
            </div>

            <div className="contact-content">
                {/* INFORMATIONS */}
                <div className="contact-info">
                    <h3>Nous sommes a votre écoute.</h3>
                    <p>Une question, une commande ou une demande particulière ?</p>
                    <div className="direct">
                        <img src={anim} alt="image indisponible" />
                        <button className="appeler">Appeler maintenant <Phone size={15}/></button>
                    </div>
                </div>

                {/* FORMULAIRE */}
                <form className="contact-form" onSubmit={handleSubmit}>

                    {/* <h3>Nous sommes a votre écoute.</h3> */}
                    <p>Ou envoyer un mail manuellement à <a href="#">hagahikari02@gmail.com</a></p>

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
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Adresse e-mail *</label>
                            <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="exemple@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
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
                        placeholder="+261 ..."
                        value={formData.telephone}
                        onChange={handleChange}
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
                        >
                        <option value="">Choisir un sujet</option>
                        <option value="Commande">Passer une commande</option>
                        <option value="Prix">Demande de prix</option>
                        <option value="Information">Renseignements sur nos produits</option>
                        <option value="Autre">Autre demande</option>
                        </select>
                    </div>
                    </div>

                    <div className="form-group">
                    <label htmlFor="message">Votre message *</label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Écrivez votre message ici..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />
                    </div>

                    <button type="submit" className="contact-submit">
                    Envoyer le message
                    <Send size={15} />
                    </button>

                </form>
                {/* </div> */}
            </div>
      </div>
    </section>
  );
}

export default Contact;
