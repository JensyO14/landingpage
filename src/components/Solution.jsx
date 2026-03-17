import { businessInfo } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import './Solution.css';

const features = [
  { icon: '🏪', text: '2 sucursales en Moca' },
  { icon: '📦', text: 'Amplio inventario disponible' },
  { icon: '🤝', text: 'Asesoría personalizada' },
  { icon: '🚚', text: 'Envíos a todo el país' },
];

export default function Solution() {
  const whatsappUrl = `${businessInfo.mainWhatsappLink}?text=${encodeURIComponent(businessInfo.defaultWhatsappMessage)}`;

  return (
    <section className="solution section">
      <div className="container">
        <div className="solution__wrapper">
          <div className="solution__image-col">
            <div className="solution__image-container">
              <div className="solution__image-bg">
                <img src="/logo.png" alt="Neftaly Auto Parts" className="solution__logo-img" />
              </div>
              <div className="solution__image-card">
                <img src="/logo.png" alt="Neftaly Auto Parts" className="solution__card-logo" />
                <div>
                  <h3 className="solution__image-title">{businessInfo.name}</h3>
                  <p className="solution__image-sub">{businessInfo.slogan}</p>
                </div>
              </div>
              <div className="solution__stats">
                <div className="solution__stat">
                  <span className="solution__stat-number">9+</span>
                  <span className="solution__stat-label">Años de experiencia</span>
                </div>
                <div className="solution__stat">
                  <span className="solution__stat-number">1000+</span>
                  <span className="solution__stat-label">Clientes satisfechos</span>
                </div>
                <div className="solution__stat">
                  <span className="solution__stat-number">2</span>
                  <span className="solution__stat-label">Sucursales</span>
                </div>
              </div>
            </div>
          </div>
          <div className="solution__text-col">
            <span className="solution__label">Tu aliado en repuestos</span>
            <h2 className="solution__title">
              Somos <span>Neftaly Auto Parts</span>, tu tienda de repuestos de confianza en Moca
            </h2>
            <p className="solution__desc">
              Con más de 9 años de experiencia en el mercado, nos hemos convertido en la opción preferida
              de talleres, mecánicos y dueños de vehículos en la región norte del país.
              Ofrecemos piezas originales y de reemplazo de la más alta calidad a precios que cuidan tu bolsillo.
            </p>
            <div className="solution__features">
              {features.map((feat, i) => (
                <div className="solution__feature" key={i}>
                  <span className="solution__feature-icon">{feat.icon}</span>
                  <span>{feat.text}</span>
                </div>
              ))}
            </div>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon size={18} /> Escríbenos Ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
