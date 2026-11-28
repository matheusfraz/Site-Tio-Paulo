import { useState } from 'react';
import { Lightbulb, LightbulbOff } from 'lucide-react';
import { whatsappLink } from '../data';
import { SectionHeading } from './SectionHeading';
import { WhatsAppIcon } from './WhatsAppIcon';

interface Paint {
  name: string;
  hex: string;
}

const PALETTE: Paint[] = [
  { name: 'Branco Neve', hex: '#f4f1ea' },
  { name: 'Areia', hex: '#e7d7bd' },
  { name: 'Terracota', hex: '#c8694a' },
  { name: 'Verde Sálvia', hex: '#9cae94' },
  { name: 'Azul Sereno', hex: '#7fa1c3' },
  { name: 'Azul Petróleo', hex: '#24566b' },
  { name: 'Rosa Antigo', hex: '#d7a3a0' },
  { name: 'Mostarda', hex: '#d9a434' },
  { name: 'Cinza Urbano', hex: '#8a8d91' },
  { name: 'Grafite', hex: '#3a3f47' },
];

export function ColorLab() {
  const [paint, setPaint] = useState<Paint>(PALETTE[4]);
  const [lightOn, setLightOn] = useState(true);

  return (
    <section id="cores" className="section section--tint">
      <div className="container colorlab">
        <div className="colorlab__copy">
          <SectionHeading
            align="left"
            eyebrow="Experimente"
            title={
              <>
                Imagine a sua sala <span className="text-gradient">com cor nova</span>
              </>
            }
            text="Escolha uma cor e veja a transformação. E aproveite para acender a luz — também é comigo."
          />

          <div className="swatches reveal" role="radiogroup" aria-label="Cores de parede">
            {PALETTE.map((p) => (
              <button
                key={p.hex}
                role="radio"
                aria-checked={paint.hex === p.hex}
                aria-label={p.name}
                title={p.name}
                className={`swatch ${paint.hex === p.hex ? 'swatch--active' : ''}`}
                style={{ background: p.hex }}
                onClick={() => setPaint(p)}
              />
            ))}
          </div>

          <div className="colorlab__meta reveal">
            <div>
              <small>Cor selecionada</small>
              <strong>{paint.name}</strong>
            </div>
            <button className={`light-toggle ${lightOn ? 'is-on' : ''}`} onClick={() => setLightOn((v) => !v)}>
              {lightOn ? <Lightbulb size={18} /> : <LightbulbOff size={18} />}
              {lightOn ? 'Luz acesa' : 'Luz apagada'}
            </button>
          </div>

          <a
            className="btn btn--whats reveal"
            href={whatsappLink(`Olá, Paulo! Quero pintar um ambiente na cor ${paint.name}. Pode me passar um orçamento?`)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={20} /> Quero essa cor na minha casa
          </a>
        </div>

        <div className="room reveal" aria-label={`Ilustração de sala com parede ${paint.name}`} role="img">
          <svg viewBox="0 0 600 440">
            <defs>
              <radialGradient id="lamp-glow" cx="50%" cy="0%" r="80%">
                <stop offset="0" stopColor="#fff3c4" stopOpacity=".85" />
                <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="floor-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#b98b5e" />
                <stop offset="1" stopColor="#8e6440" />
              </linearGradient>
              <linearGradient id="window-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#bfe3ff" />
                <stop offset="1" stopColor="#e8f5ff" />
              </linearGradient>
            </defs>

            {/* wall */}
            <rect className="room__wall" x="0" y="0" width="600" height="330" fill={paint.hex} />
            {/* baseboard */}
            <rect x="0" y="318" width="600" height="12" fill="#f8f6f1" />
            {/* floor */}
            <rect x="0" y="330" width="600" height="110" fill="url(#floor-g)" />
            {[60, 150, 240, 330, 420, 510].map((x) => (
              <line key={x} x1={x} y1="330" x2={x - 30} y2="440" stroke="#7a5233" strokeOpacity=".35" />
            ))}

            {/* window */}
            <rect x="370" y="60" width="160" height="150" rx="6" fill="#fff" />
            <rect x="380" y="70" width="140" height="130" rx="3" fill="url(#window-g)" />
            <line x1="450" y1="70" x2="450" y2="200" stroke="#fff" strokeWidth="6" />
            <line x1="380" y1="135" x2="520" y2="135" stroke="#fff" strokeWidth="6" />
            <rect x="360" y="208" width="180" height="10" rx="3" fill="#fff" />

            {/* frames */}
            <rect x="90" y="85" width="80" height="100" rx="4" fill="#fff" />
            <rect x="98" y="93" width="64" height="84" fill="#f59e0b" />
            <circle cx="130" cy="125" r="18" fill="#fde68a" />
            <path d="M98 177l26-34 18 22 12-14 8 26z" fill="#b45309" />
            <rect x="190" y="110" width="60" height="60" rx="4" fill="#fff" />
            <rect x="197" y="117" width="46" height="46" fill="#1d4ed8" />
            <circle cx="220" cy="140" r="12" fill="#93c5fd" />

            {/* pendant lamp */}
            <line x1="300" y1="0" x2="300" y2="70" stroke="#1f2937" strokeWidth="2" />
            <g className={`room__light ${lightOn ? 'is-on' : ''}`}>
              <ellipse cx="300" cy="230" rx="230" ry="200" fill="url(#lamp-glow)" />
            </g>
            <path d="M270 70h60l-12 34h-36z" fill="#1f2937" />
            <circle cx="300" cy="108" r="8" fill={lightOn ? '#fff7cc' : '#9ca3af'} />

            {/* sofa */}
            <rect x="80" y="240" width="270" height="70" rx="18" fill="#334155" />
            <rect x="96" y="222" width="238" height="50" rx="16" fill="#475569" />
            <rect x="66" y="252" width="34" height="64" rx="14" fill="#1e293b" />
            <rect x="330" y="252" width="34" height="64" rx="14" fill="#1e293b" />
            <rect x="110" y="238" width="60" height="34" rx="10" fill="#f59e0b" />
            <rect x="262" y="238" width="60" height="34" rx="10" fill="#e2e8f0" />
            <rect x="92" y="312" width="10" height="20" rx="3" fill="#0f172a" />
            <rect x="328" y="312" width="10" height="20" rx="3" fill="#0f172a" />

            {/* plant */}
            <path d="M478 330h44l-6-50h-32z" fill="#e5e7eb" />
            <path d="M500 282c-30-20-40-60-26-80 14 18 20 48 26 80z" fill="#15803d" />
            <path d="M500 282c24-24 30-66 14-86-12 22-14 54-14 86z" fill="#16a34a" />
            <path d="M500 282c-10-34 0-70 0-92 10 24 10 60 0 92z" fill="#22c55e" />

            {/* rug */}
            <ellipse cx="230" cy="380" rx="190" ry="28" fill="#e2e8f0" opacity=".55" />

            {/* outlet + switch (electric touch) */}
            <rect x="40" y="282" width="18" height="26" rx="3" fill="#f8fafc" stroke="#cbd5e1" />
            <circle cx="49" cy="291" r="2" fill="#64748b" />
            <circle cx="49" cy="299" r="2" fill="#64748b" />

            {/* darkness overlay */}
            <rect className={`room__dark ${lightOn ? '' : 'is-dark'}`} x="0" y="0" width="600" height="440" fill="#0b1220" />
          </svg>
          <span className="room__label">{paint.name}</span>
        </div>
      </div>
    </section>
  );
}
