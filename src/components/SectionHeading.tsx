import type { ReactNode } from 'react';

interface Props {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
  align?: 'center' | 'left';
}

export function SectionHeading({ eyebrow, title, text, light = false, align = 'center' }: Props) {
  return (
    <div className={`section-heading section-heading--${align} reveal`}>
      <span className={`eyebrow ${light ? 'eyebrow--dark' : ''}`}>{eyebrow}</span>
      <h2 className={light ? 'on-dark' : ''}>{title}</h2>
      {text && <p className={light ? 'on-dark-muted' : ''}>{text}</p>}
    </div>
  );
}
