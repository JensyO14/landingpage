import { businessInfo } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import PhoneIcon from './PhoneIcon';
import './CallToAction.css';

export default function CallToAction() {
  const whatsappUrl = `${businessInfo.mainWhatsappLink}?text=${encodeURIComponent(businessInfo.defaultWhatsappMessage)}`;

  return (
    <section className="cta section" id="contacto">
      <div className="cta__bg"></div>
      <div className="container cta__content">
        <div className="cta__emoji">🔧</div>
        <h2 className="cta__title">
          ¡Escríbenos Ahora y Recibe Tu Cotización en Minutos!
        </h2>
        <p className="cta__subtitle">
          No pierdas más tiempo buscando. Contáctanos hoy y deja que nuestros expertos 
          te consigan la pieza exacta que necesitas al mejor precio.
        </p>
        <div className="cta__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
          >
            <WhatsAppIcon size={22} /> Escribir por WhatsApp
          </a>
          <a href={businessInfo.mainPhoneLink} className="btn btn-outline btn-lg">
            <PhoneIcon size={22} /> Llamar al {businessInfo.mainPhone}
          </a>
        </div>
        <p className="cta__note">
          📱 Respuesta rápida · Sin compromiso · Atención personalizada
        </p>
      </div>
    </section>
  );
}
