import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data';
import { SectionHeading } from './SectionHeading';

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="duvidas" className="section">
      <div className="container container--narrow">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <div className="faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq__item reveal ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {f.q}
                  <span className="faq__icon">
                    <Plus size={20} />
                  </span>
                </button>
                <div id={`faq-${i}`} className="faq__a" role="region">
                  <div>
                    <p>{f.a}</p>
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
