import { products } from '../data/products';
import { businessInfo } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import './Products.css';

export default function Products() {
  return (
    <section className="products section" id="productos">
      <div className="container">
        <h2 className="section-title">Nuestros Productos Destacados</h2>
        <p className="section-subtitle">
          Contamos con un amplio catálogo de repuestos para todas las marcas y modelos. 
          Estos son algunos de nuestros productos más solicitados.
        </p>
        <div className="products__grid">
          {products.map((product) => {
            const message = `Hola, me interesa el producto: ${product.name}. ¿Tienen disponible para mi vehículo?`;
            const whatsappUrl = `${businessInfo.mainWhatsappLink}?text=${encodeURIComponent(message)}`;

            return (
              <div className="products__card" key={product.id}>
                <div className="products__image-container">
                  <img src={product.image} alt={product.name} className="products__img" loading="lazy" />
                  <span className="products__category">{product.category}</span>
                </div>
                <div className="products__info">
                  <h3 className="products__name">{product.name}</h3>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="products__cta"
                  >
                    <WhatsAppIcon size={14} /> Consultar
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        <div className="products__footer">
          <p>¿No ves lo que buscas? ¡Tenemos mucho más!</p>
          <a
            href={`${businessInfo.mainWhatsappLink}?text=${encodeURIComponent('Hola, busco un repuesto que no veo en la página. ¿Me pueden ayudar?')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <WhatsAppIcon size={18} /> Consultar Catálogo Completo
          </a>
        </div>
      </div>
    </section>
  );
}
