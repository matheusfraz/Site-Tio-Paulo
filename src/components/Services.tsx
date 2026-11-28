import { Check, ArrowUpRight, ArrowRight } from 'lucide-react';
import { SERVICES, whatsappLink } from '../data';
import { SectionHeading } from './SectionHeading';

export function Services() {
  return (
    <section id="servicos" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Serviços"
          title={
            <>
              Tudo que a sua casa precisa, <span className="text-gradient">num só lugar</span>
            </>
          }
          text="Do retoque na parede ao chuveiro novo: um único profissional de confiança para resolver o que estiver pendente."
        />

        <div className="services">
          {SERVICES.map((s, idx) => {
            const Icon = s.icon;
            return (
              <article
                key={s.id}
                className="service-card reveal"
                style={{ ['--accent' as string]: s.accent, transitionDelay: `${idx * 90}ms` }}
              >
                <div className="service-card__top">
                  <span className="service-card__icon">
                    <Icon size={28} />
                  </span>
                  <span className="service-card__num">0{idx + 1}</span>
                </div>
                <span className="service-card__tagline">{s.tagline}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>
                      <Check size={16} /> {it}
                    </li>
                  ))}
                </ul>
                <a
                  className="service-card__link"
                  href={whatsappLink(`Olá, Paulo! Gostaria de um orçamento de ${s.title.toLowerCase()}.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Pedir orçamento <ArrowUpRight size={18} />
                </a>
              </article>
            );
          })}
        </div>
        <p className="services-hint" aria-hidden="true">
          Deslize para ver mais <ArrowRight size={14} />
        </p>
      </div>
    </section>
  );
}
