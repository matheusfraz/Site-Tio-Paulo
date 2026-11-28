import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { whatsappLink } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Logo } from './Logo';

const LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#cores', label: 'Cores' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <a href="#inicio" className="header__brand" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Navegação principal">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--whats btn--sm header__cta" href={whatsappLink()} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={18} /> Orçamento grátis
        </a>

        <button
          className="header__toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
