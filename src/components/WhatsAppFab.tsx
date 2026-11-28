import { whatsappLink } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFab() {
  return (
    <a className="fab" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp">
      <span className="fab__ring" />
      <WhatsAppIcon size={30} />
      <span className="fab__label">Fale comigo</span>
    </a>
  );
}
