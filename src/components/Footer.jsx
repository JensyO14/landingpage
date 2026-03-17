import { businessInfo } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import PhoneIcon from './PhoneIcon';
import EmailIcon from './EmailIcon';
import InstagramIcon from './InstagramIcon';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/logo.png" alt="Neftaly Auto Parts" className="footer__logo-img" />
            </div>
            <p className="footer__tagline">{businessInfo.slogan}</p>
          </div>
          <div className="footer__links">
            <h4>Navegación</h4>
            <a href="#hero">Inicio</a>
            <a href="#productos">Productos</a>
            <a href="#sucursales">Sucursales</a>
            <a href="#testimonios">Testimonios</a>
            <a href="#contacto">Contacto</a>
          </div>
          <div className="footer__contact">
            <h4>Contacto</h4>
            <a href={businessInfo.mainPhoneLink}>
              <PhoneIcon size={18} className="footer__contact-icon" /> {businessInfo.mainPhone}
            </a>
            <a href={`${businessInfo.mainWhatsappLink}?text=${encodeURIComponent(businessInfo.defaultWhatsappMessage)}`} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} className="footer__contact-icon" /> {businessInfo.mainWhatsapp}
            </a>
            <a href={`mailto:${businessInfo.email}`} target="_blank" rel="noopener noreferrer">
              <EmailIcon size={18} className="footer__contact-icon" /> {businessInfo.email}
            </a>
            <a href={businessInfo.instagramUrl} target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={18} className="footer__contact-icon" /> {businessInfo.instagram}
            </a>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <p>© {currentYear} {businessInfo.name}. Todos los derechos reservados.</p>
            <p className="footer__owner">{businessInfo.owner} — {businessInfo.ownerTitle}</p>
          </div>
          <div className="footer__developer">
            Desarrollado por <a href="https://ara.com.do/" target="_blank" rel="noopener noreferrer">ARA</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
