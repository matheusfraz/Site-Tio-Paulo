import { STEPS } from '../data';
import { SectionHeading } from './SectionHeading';

export function Process() {
  return (
    <section id="como-funciona" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Como funciona"
          title={
            <>
              Simples do começo <span className="text-gradient">ao fim</span>
            </>
          }
          text="Em quatro passos o seu problema está resolvido."
        />

        <ol className="steps">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="step reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="step__badge">
                <Icon size={24} />
                <span>{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
