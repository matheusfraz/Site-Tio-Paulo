export function Logo() {
  return (
    <span className="logo">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <defs>
            <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fde047" />
              <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <path d="M20 5 5 17v18h11v-10h8v10h11V17z" fill="none" stroke="url(#logo-g)" strokeWidth="3" strokeLinejoin="round" />
          <path d="M22 13 15 24h5l-2 8 8-11h-5z" fill="url(#logo-g)" />
        </svg>
      </span>
      <span className="logo__text">
        <strong>Paulo Spinace</strong>
        <small>Marido de Aluguel</small>
      </span>
    </span>
  );
}
