import { FEATURES } from '../data';
import { SectionHeading } from './SectionHeading';

export function Features() {
  return (
    <section id="diferenciais" className="section section--dark">
      <div className="section--dark__glow" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          light
          eyebrow="Diferenciais"
          title={
            <>
              Mais que um serviço: <span className="text-gradient">tranquilidade</span>
            </>
          }
          text="Receber alguém na sua casa exige confiança. Por isso cada detalhe do atendimento é pensado para você ficar sossegado."
        />

        <div className="features">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="feature reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="feature__icon">
                <Icon size={24} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
