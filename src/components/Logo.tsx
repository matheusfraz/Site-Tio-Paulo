export function Logo() {
  return (
    <span className="logo">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 11 12 4l8.5 7" />
          <path d="M13.2 10.5 10 15h4l-3.2 4.5" />
        </svg>
      </span>
      <span className="logo__text">
        <strong>Paulo Spinace</strong>
        <small>Marido de Aluguel</small>
      </span>
    </span>
  );
}
