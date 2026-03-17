import { useState, useEffect } from 'react';
import { businessInfo } from '../data/branches';
import WhatsAppIcon from './WhatsAppIcon';
import './WhatsAppFloat.css';

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const whatsappUrl = `${businessInfo.mainWhatsappLink}?text=${encodeURIComponent(businessInfo.defaultWhatsappMessage)}`;

  if (!visible) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-float ${pulse ? 'whatsapp-float--pulse' : ''}`}
      aria-label="Contáctanos por WhatsApp"
    >
      <WhatsAppIcon size={28} />
      <span className="whatsapp-float__tooltip">¿Necesitas ayuda?</span>
    </a>
  );
}
