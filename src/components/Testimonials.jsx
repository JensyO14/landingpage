import { testimonials } from '../data/testimonials';
import './Testimonials.css';

function StarRating({ rating }) {
  return (
    <div className="testimonials__stars">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? 'star star--filled' : 'star'}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials section" id="testimonios">
      <div className="container">
        <h2 className="section-title">Lo Que Dicen Nuestros Clientes</h2>
        <p className="section-subtitle">
          La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
        </p>
        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <div className="testimonials__card" key={testimonial.id}>
              <div className="testimonials__quote">"</div>
              <p className="testimonials__text">{testimonial.text}</p>
              <StarRating rating={testimonial.rating} />
              <div className="testimonials__author">
                <div className="testimonials__avatar">{testimonial.avatar}</div>
                <div>
                  <strong className="testimonials__name">{testimonial.name}</strong>
                  <span className="testimonials__role">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
