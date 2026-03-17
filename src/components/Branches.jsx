import { branches } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import MapPinIcon from './MapPinIcon';
import PhoneIcon from './PhoneIcon';
import ClockIcon from './ClockIcon';
import './Branches.css';

export default function Branches() {
  return (
    <section className="branches section" id="sucursales">
      <div className="container">
        <h2 className="section-title">Nuestras Sucursales</h2>
        <p className="section-subtitle">
          Visítanos en cualquiera de nuestras 2 ubicaciones en Moca. ¡Te esperamos!
        </p>
        <div className="branches__grid">
          {branches.map((branch) => {
            const whatsappUrl = `${branch.whatsappLink}?text=${encodeURIComponent(branch.whatsappMessage)}`;

            return (
              <div className="branches__card" key={branch.id}>
                <div className="branches__header">
                  <span className="branches__badge">
                    {branch.id === 1 ? '🏪 Principal' : '🏬 Secundaria'}
                  </span>
                  <h3 className="branches__name">{branch.name}</h3>
                </div>
                <div className="branches__body">
                  <div className="branches__map">
                    <iframe
                      src={branch.mapEmbed}
                      width="100%"
                      height="200"
                      style={{ border: 0, borderRadius: '12px' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Mapa ${branch.name}`}
                    ></iframe>
                  </div>
                  <div className="branches__details">
                    <div className="branches__detail">
                      <span className="branches__detail-icon"><MapPinIcon size={18}/></span>
                      <div>
                        <strong>Dirección</strong>
                        <p>{branch.address}</p>
                      </div>
                    </div>
                    <div className="branches__detail">
                      <span className="branches__detail-icon"><PhoneIcon size={18}/></span>
                      <div>
                        <strong>Teléfono</strong>
                        <p>
                          <a href={branch.phoneLink}>{branch.phone}</a>
                        </p>
                      </div>
                    </div>
                    <div className="branches__detail">
                      <span className="branches__detail-icon"><ClockIcon size={18}/></span>
                      <div>
                        <strong>Horario</strong>
                        <p>{branch.hours}</p>
                      </div>
                    </div>
                  </div>
                  <div className="branches__actions">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm branches__btn"
                    >
                      <WhatsAppIcon size={16} /> WhatsApp
                    </a>
                    <a
                      href={branch.phoneLink}
                      className="btn btn-call btn-sm branches__btn"
                    >
                      <PhoneIcon size={16}/> Llamar
                    </a>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark btn-sm branches__btn"
                    >
                      <MapPinIcon size={16}/> Cómo Llegar
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
