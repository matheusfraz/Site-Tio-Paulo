import { ArrowRight, Star, ShieldCheck, Zap, PaintRoller, Wrench } from 'lucide-react';
import { CONTACT, STATS, whatsappLink } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';

const SWATCHES = ['#1d4ed8', '#7c3aed', '#be185d', '#e11d48', '#ea580c', '#f59e0b', '#16a34a', '#84cc16'];

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow hero__glow--a" />
        <div className="hero__glow hero__glow--b" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow eyebrow--dark">
            <span className="pulse-dot" /> Atendendo {CONTACT.region}
          </span>

          <h1 className="hero__title">
            Sua casa <br />
            em <span className="text-gradient">boas mãos</span>.
          </h1>

          <p className="hero__lead">
            Pinturas, instalações elétricas e reparos residenciais em geral — feitos com capricho,
            pontualidade e preço justo por quem entende do assunto.
          </p>

          <div className="hero__actions">
            <a className="btn btn--whats btn--lg" href={whatsappLink()} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={22} /> Pedir orçamento grátis
            </a>
            <a className="btn btn--ghost btn--lg" href="#servicos">
              Ver serviços <ArrowRight size={18} />
            </a>
          </div>

          <ul className="hero__stats">
            {STATS.map(({ icon: Icon, value, label }) => (
              <li key={label}>
                <Icon size={18} />
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card">
            <div className="fan">
              {SWATCHES.map((c, i) => (
                <span
                  key={c}
                  className="fan__blade"
                  style={{ background: c, ['--i' as string]: i, ['--n' as string]: SWATCHES.length }}
                />
              ))}
              <span className="fan__pin" />
            </div>

            <div className="bulb">
              <svg viewBox="0 0 120 170">
                <defs>
                  <radialGradient id="bulb-glass" cx="50%" cy="40%" r="60%">
                    <stop offset="0" stopColor="#fffbea" />
                    <stop offset=".55" stopColor="#fde68a" />
                    <stop offset="1" stopColor="#f59e0b" />
                  </radialGradient>
                </defs>
                <path
                  d="M60 6C30 6 10 28 10 56c0 20 11 32 20 42 6 7 9 13 9 20v8h42v-8c0-7 3-13 9-20 9-10 20-22 20-42 0-28-20-50-50-50z"
                  fill="url(#bulb-glass)"
                />
                <path d="M48 120V84l12-14 12 14v36" fill="none" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
                <rect x="38" y="126" width="44" height="10" rx="3" fill="#94a3b8" />
                <rect x="40" y="138" width="40" height="9" rx="3" fill="#64748b" />
                <rect x="43" y="149" width="34" height="8" rx="3" fill="#94a3b8" />
                <path d="M50 159h20l-4 8h-12z" fill="#475569" />
                <ellipse cx="42" cy="40" rx="10" ry="16" fill="#fff" opacity=".55" />
              </svg>
            </div>

            <div className="chip chip--a">
              <span className="chip__icon chip__icon--paint"><PaintRoller size={16} /></span>
              <div>
                <strong>Pintura</strong>
                <small>Interna &amp; externa</small>
              </div>
            </div>
            <div className="chip chip--b">
              <span className="chip__icon chip__icon--electric"><Zap size={16} /></span>
              <div>
                <strong>Elétrica</strong>
                <small>Residencial</small>
              </div>
            </div>
            <div className="chip chip--c">
              <span className="chip__icon chip__icon--repair"><Wrench size={16} /></span>
              <div>
                <strong>Reparos</strong>
                <small>Em geral</small>
              </div>
            </div>

            <div className="hero__badge">
              <div className="hero__badge-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span>
                <ShieldCheck size={15} /> Serviço caprichado
              </span>
            </div>
          </div>
        </div>
      </div>

      <svg className="hero__wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40c240 40 480 40 720 20S1200 0 1440 30v50H0z" />
      </svg>
    </section>
  );
}
