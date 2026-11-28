import { CONTACT, SERVICES, whatsappLink } from '../data';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__stripe" aria-hidden="true" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>Pintura e elétrica residencial. Reparos em geral com capricho e confiança.</p>
        </div>
        <div>
          <h4>Serviços</h4>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a href="#servicos">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contato</h4>
          <ul>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noreferrer">
                WhatsApp {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>{CONTACT.region}</li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {CONTACT.name} · Marido de Aluguel</span>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
