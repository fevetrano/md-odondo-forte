import { useState } from 'react';
import AnimatedContent from './reactbits/AnimatedContent';
import StarBorder from './reactbits/StarBorder';
import Magnet from './reactbits/Magnet';
import { wa } from '../data';

/* Imagem com fallback elegante caso o arquivo ainda não esteja em /public/img */
export function Img({ src, alt, className = '', style, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`img-fallback ${className}`} style={style} role="img" aria-label={alt}>
        <ToothMark />
        <span>{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      style={style}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}

export function ToothMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M9.5 4.5c-3.6 0-6 2.9-6 6.6 0 3.1 1.4 5 2.3 7.6.9 2.7 1 9.3 3.6 9.3 2.3 0 2.2-5.8 3.6-7.9.5-.8 1.6-.8 2.1 0 1.4 2.1 1.3 7.9 3.6 7.9 2.6 0 2.7-6.6 3.6-9.3.9-2.6 2.3-4.5 2.3-7.6 0-3.7-2.4-6.6-6-6.6-2.4 0-3.4 1.2-4.5 1.2s-2.1-1.2-4.6-1.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WaIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.23 8.23 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export function PinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function Stars({ size = 16 }) {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="currentColor">
          <path d="m10 1.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6Z" />
        </svg>
      ))}
    </span>
  );
}

/* Entrada suave ao rolar (React Bits · AnimatedContent) */
export function Reveal({ children, delay = 0, distance = 36, stagger = 0, className = '' }) {
  return (
    <AnimatedContent
      distance={distance}
      duration={0.9}
      ease="power3.out"
      blur={6}
      delay={delay}
      stagger={stagger}
      threshold={0.15}
      className={className}
    >
      {children}
    </AnimatedContent>
  );
}

/* Botão principal: StarBorder (borda com brilho percorrendo) + Magnet */
export function WaButton({ msg, children, size = 'md', magnet = true, className = '' }) {
  const btn = (
    <StarBorder
      as="a"
      href={wa(msg)}
      target="_blank"
      rel="noopener"
      className={`btn btn--gold btn--${size} ${className}`}
      color="#fff3cf"
      radius={999}
      thickness={1.2}
      duration={5}
      glow={0.8}
      backgroundColor="#c9a24a"
      textColor="#1a1407"
      borderColor="rgba(255,240,200,.35)"
    >
      <WaIcon size={size === 'lg' ? 22 : 19} />
      <span>{children}</span>
    </StarBorder>
  );
  if (!magnet) return btn;
  return (
    <Magnet padding={60} magnetStrength={5} wrapperClassName="magnet-wrap">
      {btn}
    </Magnet>
  );
}

export function GhostLink({ href, children, className = '', ...rest }) {
  return (
    <a href={href} className={`btn btn--ghost ${className}`} {...rest}>
      {children}
    </a>
  );
}

export function SectionHead({ title, intro, light = false, align = 'left' }) {
  return (
    <Reveal className={`section-head section-head--${align}${light ? ' section-head--light' : ''}`}>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  );
}
