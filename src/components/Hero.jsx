import { businessInfo } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import PhoneIcon from './PhoneIcon';
import './Hero.css';

export default function Hero() {
  const whatsappUrl = `${businessInfo.mainWhatsappLink}?text=${encodeURIComponent(businessInfo.defaultWhatsappMessage)}`;

  return (
    <section className="hero" id="hero">
      <div className="hero__overlay"></div>
      <div className="container hero__content">
        <div className="hero__badge">🏆 +9 años sirviendo en Moca</div>
        <h1 className="hero__title">
          Las Piezas Que Tu Vehículo Necesita,{' '}
          <span className="hero__highlight">Al Mejor Precio en RD</span>
        </h1>
        <p className="hero__subtitle">
          Repuestos originales y de reemplazo para todas las marcas.
          Asesoría personalizada, precios competitivos y disponibilidad inmediata
          en nuestras 2 sucursales en Moca.
        </p>
        <div className="hero__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
          >
            <WhatsAppIcon size={22} /> Cotizar por WhatsApp
          </a>
          <a href={businessInfo.mainPhoneLink} className="btn btn-outline btn-lg">
            <PhoneIcon size={18} /> Llamar Ahora
          </a>
        </div>
        <div className="hero__trust">
          <div className="hero__trust-item">
            <span>✅</span> Piezas originales y de reemplazo
          </div>
          <div className="hero__trust-item">
            <span>✅</span> Envíos a todo el país
          </div>
          <div className="hero__trust-item">
            <span>✅</span> 2 sucursales en Moca
          </div>
        </div>
      </div>
    </section>
  );
}
