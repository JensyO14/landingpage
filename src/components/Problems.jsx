import './Problems.css';

const problems = [
  {
    icon: '😤',
    title: '¿Buscas piezas y no encuentras la correcta?',
    description: 'Vas de tienda en tienda perdiendo tiempo y gasolina sin conseguir el repuesto exacto para tu vehículo.'
  },
  {
    icon: '💸',
    title: '¿Te cobran precios exagerados?',
    description: 'Muchos lugares aprovechan tu urgencia para inflarte los precios, especialmente si no conoces bien de mecánica.'
  },
  {
    icon: '😟',
    title: '¿Te han vendido piezas de mala calidad?',
    description: 'Compraste una pieza barata que duró poco y terminaste gastando el doble en reparaciones.'
  },
  {
    icon: '⏰',
    title: '¿Tu vehículo lleva días parado?',
    description: 'Cada día sin tu vehículo es un día que pierdes trabajo, dinero y oportunidades.'
  }
];

export default function Problems() {
  return (
    <section className="problems section" id="problemas">
      <div className="container">
        <h2 className="section-title">¿Te Identificas Con Alguno de Estos Problemas?</h2>
        <p className="section-subtitle">
          Sabemos lo frustrante que puede ser buscar repuestos. Estos son los problemas más comunes que enfrentan nuestros clientes antes de conocernos.
        </p>
        <div className="problems__grid">
          {problems.map((problem, index) => (
            <div className="problems__card" key={index}>
              <span className="problems__icon">{problem.icon}</span>
              <h3 className="problems__title">{problem.title}</h3>
              <p className="problems__desc">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
