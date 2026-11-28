import { useMemo, useState } from 'react';
import { Check, Send } from 'lucide-react';
import { QUICK_JOBS, whatsappLink } from '../data';
import { SectionHeading } from './SectionHeading';

export function QuoteBuilder() {
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [details, setDetails] = useState('');

  const toggle = (job: string) =>
    setSelected((prev) => (prev.includes(job) ? prev.filter((j) => j !== job) : [...prev, job]));

  const message = useMemo(() => {
    const lines = [`Olá, Paulo! ${name.trim() ? `Meu nome é ${name.trim()}. ` : ''}Gostaria de um orçamento.`];
    if (selected.length) {
      lines.push('', 'Serviços:', ...selected.map((s) => `• ${s}`));
    }
    if (neighborhood.trim()) lines.push('', `Bairro/cidade: ${neighborhood.trim()}`);
    if (details.trim()) lines.push('', `Detalhes: ${details.trim()}`);
    return lines.join('\n');
  }, [selected, name, neighborhood, details]);

  const canSend = selected.length > 0 || details.trim().length > 0;

  return (
    <section id="orcamento" className="section section--tint">
      <div className="container">
        <SectionHeading
          eyebrow="Orçamento rápido"
          title={
            <>
              Monte seu pedido em <span className="text-gradient">segundos</span>
            </>
          }
          text="Marque o que você precisa e a mensagem já vai prontinha para o WhatsApp."
        />

        <div className="quote reveal">
          <div className="quote__form">
            <h3>1. O que você precisa?</h3>
            <div className="jobs">
              {QUICK_JOBS.map((job) => {
                const active = selected.includes(job);
                return (
                  <button
                    key={job}
                    type="button"
                    className={`job ${active ? 'job--active' : ''}`}
                    aria-pressed={active}
                    onClick={() => toggle(job)}
                  >
                    <span className="job__check">{active && <Check size={14} strokeWidth={3} />}</span>
                    {job}
                  </button>
                );
              })}
            </div>

            <h3>2. Seus dados</h3>
            <div className="fields">
              <label className="field">
                <span>Seu nome</span>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Maria" />
              </label>
              <label className="field">
                <span>Bairro / cidade</span>
                <input
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Ex.: Mooca, São Paulo"
                />
              </label>
              <label className="field field--full">
                <span>Detalhes (opcional)</span>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ex.: sala de 20 m², parede com algumas rachaduras…"
                />
              </label>
            </div>
          </div>

          <aside className="quote__preview">
            <div className="phone">
              <div className="phone__bar">
                <span className="phone__avatar">PS</span>
                <div>
                  <strong>Paulo Spinace</strong>
                  <small>online</small>
                </div>
              </div>
              <div className="phone__chat">
                <div className="bubble">{message}</div>
              </div>
            </div>
            <a
              className={`btn btn--whats btn--lg btn--block ${canSend ? '' : 'is-disabled'}`}
              href={canSend ? whatsappLink(message) : undefined}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!canSend}
              onClick={(e) => !canSend && e.preventDefault()}
            >
              <Send size={18} /> Enviar pelo WhatsApp
            </a>
            {!canSend && <p className="quote__hint">Selecione ao menos um serviço para enviar.</p>}
          </aside>
        </div>
      </div>
    </section>
  );
}
