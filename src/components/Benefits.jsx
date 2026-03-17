import './Benefits.css';

const benefits = [
  {
    icon: '💰',
    title: 'Precios Competitivos',
    description: 'Ofrecemos los mejores precios del mercado sin sacrificar la calidad. Tu bolsillo nos importa.'
  },
  {
    icon: '✅',
    title: 'Piezas Originales y Alternas',
    description: 'Trabajamos con las mejores marcas para garantizar calidad y durabilidad en cada pieza.'
  },
  {
    icon: '🧑‍🔧',
    title: 'Asesoría Gratuita',
    description: 'No sabes qué pieza necesitas? Nuestro equipo te asesora sin compromiso para que hagas la compra correcta.'
  },
  {
    icon: '⚡',
    title: 'Disponibilidad Inmediata',
    description: 'Gran inventario en stock. La mayoría de las piezas las tenemos disponibles para entrega inmediata.'
  },
  {
    icon: '🚚',
    title: 'Envíos a Todo el País',
    description: 'No importa dónde estés en República Dominicana, te hacemos llegar tu pedido de forma rápida y segura.'
  },
  {
    icon: '🤝',
    title: 'Atención Personalizada',
    description: 'Te atendemos por WhatsApp, llamada o en persona. Nos adaptamos a ti para que comprar sea fácil.'
  }
];

export default function Benefits() {
  return (
    <section className="benefits section" id="beneficios">
      <div className="container">
        <h2 className="section-title">¿Por Qué Elegirnos?</h2>
        <p className="section-subtitle">
          Más que una tienda de repuestos, somos tu socio de confianza para mantener tu vehículo en perfecto estado.
        </p>
        <div className="benefits__grid">
          {benefits.map((benefit, index) => (
            <div className="benefits__card" key={index}>
              <div className="benefits__icon-wrapper">
                <span className="benefits__icon">{benefit.icon}</span>
              </div>
              <h3 className="benefits__title">{benefit.title}</h3>
              <p className="benefits__desc">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
