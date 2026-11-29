import "./Footer.scss";
import logocouleur from "../assets/LogoHikari.webp"

import { BookOpen, Home, Mail, MessageCircle, Phone, Sprout } from "lucide-react";

function Footer() {
  return (
    <footer className="footer" id="footer">
        <div className="footer_comp">
            
            <div className="ft1">
                <img src={logocouleur} alt="image indisponible"  />
                <h5>Du producteur au consommateur.</h5>
                <p>Le fruit de nos terres, cultivé avec soin et partagé avec vous.</p>
                
            </div>
            <div className="listlien">
                 <div className="footer-decouvrir ft">
                    <h3>Découvrir</h3>

                    <div className="dec">
    
                            <span><Home size={12} className="icone"/> Acceuil</span>
                            <span><BookOpen size={12} className="icone"/> A propos</span>
                            <span><Sprout size={12} className="icone"/>Nos produits</span>

                    </div>
                </div>
                <div className="footer-contact ft">
                    <h3>Contact</h3>

                    <div className="numdiv">
                        <Phone size={12} className="icone"/>
                        <div className="num">
                            <span>+261 38 67 704 22</span>
                            <span>+261 33 34 774 16</span>
                            <span>+261 32 07 940 01</span>

                        </div>
                    </div>

                    <div className="maildiv">
                        <Mail size={12} className="icone"/>
                        <span>hagahikari02@gmail.com</span>
                    </div>
                </div>
                <div className="footer-suivi ft">
                    <h3>Suivez nous</h3>
                     <div className="whatsapdiv">
                        <MessageCircle size={12} className="icone"/>
                        <div className="num">
                            <span>+261 33 34 774 16</span>
                            <span>+261 32 07 940 01</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="ligne"></div>
            <div className="footer-bottom">
                <p>
                    © 2026 Vary Hikari. Tous droits réservés.
                </p>

                <div className="footer-legal">
                    <a href="/privacy-policy">Politique de confidentialité</a>
                    <a href="/conditions-generales">Conditions générales de vente</a>
                    <a href="/mentions-legales">Mentions légales</a>
                </div>
            </div>
            <div className="imagefin">
                <div className="coveri"></div>
            </div>
        </div>
    </footer>
  );
}

export default Footer;
