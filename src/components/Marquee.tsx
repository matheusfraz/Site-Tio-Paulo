const ITEMS = [
  'Pintura interna',
  'Instalação de chuveiro',
  'Fachadas',
  'Tomadas e interruptores',
  'Massa corrida',
  'Ventilador de teto',
  'Luminárias',
  'Montagem de móveis',
  'Texturas',
  'Prateleiras e quadros',
  'Disjuntores',
  'Cortinas e persianas',
];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-label="Alguns dos serviços realizados">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span key={i} className="marquee__item" aria-hidden={i >= ITEMS.length}>
            {item}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
