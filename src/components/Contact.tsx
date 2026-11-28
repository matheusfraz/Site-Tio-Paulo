import { Phone, MapPin, Clock } from 'lucide-react';
import { CONTACT, whatsappLink } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Contact() {
  return (
    <section id="contato" className="section section--cta">
      <div className="container">
        <div className="cta reveal">
          <div className="cta__stripe" aria-hidden="true" />
          <div className="cta__copy">
            <span className="eyebrow eyebrow--dark">Vamos resolver?</span>
            <h2>
              Aquele serviço pendente <br />
              <span className="text-gradient">termina hoje.</span>
            </h2>
            <p>Chame no WhatsApp, mande uma foto e receba seu orçamento sem compromisso.</p>
            <div className="cta__actions">
              <a className="btn btn--whats btn--lg" href={whatsappLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={22} /> Chamar no WhatsApp
              </a>
              <a className="btn btn--ghost btn--lg" href={`tel:+${CONTACT.phoneE164}`}>
                <Phone size={18} /> Ligar agora
              </a>
            </div>
          </div>

          <ul className="cta__info">
            <li>
              <span><WhatsAppIcon size={20} /></span>
              <div>
                <small>WhatsApp</small>
                <strong>{CONTACT.phoneDisplay}</strong>
              </div>
            </li>
            <li>
              <span><MapPin size={20} /></span>
              <div>
                <small>Área de atendimento</small>
                <strong>{CONTACT.region}</strong>
              </div>
            </li>
            <li>
              <span><Clock size={20} /></span>
              <div>
                <small>Atendimento</small>
                <strong>Horário a combinar</strong>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
