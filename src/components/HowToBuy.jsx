import { businessInfo } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import './HowToBuy.css';

const steps = [
  {
    number: '01',
    icon: '📱',
    title: 'Escríbenos o Llámanos',
    description: 'Contáctanos por WhatsApp o llamada. Dinos qué vehículo tienes y qué pieza necesitas. Si tienes foto, ¡mejor!'
  },
  {
    number: '02',
    icon: '💬',
    title: 'Recibe Tu Cotización',
    description: 'En minutos te confirmamos disponibilidad y precio. Sin compromiso, sin letra pequeña.'
  },
  {
    number: '03',
    icon: '🎉',
    title: 'Recoge o Recibe Tu Pieza',
    description: 'Pasa por cualquiera de nuestras sucursales o te la enviamos a donde estés en todo el país.'
  }
];

export default function HowToBuy() {
  const whatsappUrl = `${businessInfo.mainWhatsappLink}?text=${encodeURIComponent(businessInfo.defaultWhatsappMessage)}`;

  return (
    <section className="how-buy section" id="como-comprar">
      <div className="container">
        <h2 className="section-title">¿Cómo Comprar?</h2>
        <p className="section-subtitle">
          Comprar tus repuestos nunca fue tan fácil. Solo 3 simples pasos.
        </p>
        <div className="how-buy__steps">
          {steps.map((step, index) => (
            <div className="how-buy__step" key={index}>
              <div className="how-buy__number">{step.number}</div>
              <div className="how-buy__icon">{step.icon}</div>
              <h3 className="how-buy__title">{step.title}</h3>
              <p className="how-buy__desc">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="how-buy__connector">
                  <svg width="40" height="24" viewBox="0 0 40 24" fill="none">
                    <path d="M0 12H36M36 12L28 4M36 12L28 20" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="how-buy__cta">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
            <WhatsAppIcon size={20} /> Empezar Ahora
          </a>
        </div>
      </div>
    </section>
  );
}
