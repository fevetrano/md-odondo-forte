import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { NAV, wa, CLINIC } from '../data';
import { WaIcon } from './ui';

function Logo({ compact }) {
  return (
    <a href="#inicio" className={`logo${compact ? ' logo--compact' : ''}`} aria-label="MD Odonto Forte, voltar ao início">
      <span className="logo__mark" aria-hidden="true">MD</span>
      <span className="logo__text">
        <strong>Odonto Forte</strong>
        <small>Soluções para o sorriso</small>
      </span>
    </a>
  );
}

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);

  // Compacta ao rolar; esconde ao descer e reaparece ao subir
  useMotionValueEvent(scrollY, 'change', y => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (!open) setHidden(y > 520 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  // Seção ativa
  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const pill = hover ?? active;

  return (
    <>
      <motion.header
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hidden ? -120 : 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      >
        <div className="site-header__bar">
          <Logo compact={scrolled} />

          <nav className="site-nav" aria-label="Principal" onMouseLeave={() => setHover(null)}>
            {NAV.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`site-nav__link${active === item.id ? ' is-active' : ''}`}
                aria-current={active === item.id ? 'true' : undefined}
                onMouseEnter={() => setHover(item.id)}
                onFocus={() => setHover(item.id)}
              >
                {pill === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="site-nav__pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="site-nav__label">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a className="btn btn--gold btn--sm header-cta" href={wa()} target="_blank" rel="noopener">
              <WaIcon size={17} />
              <span>Agendar avaliação</span>
            </a>
            <button
              className={`burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(o => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menu">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 10, opacity: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mobile-menu__foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a className="btn btn--gold btn--lg" href={wa()} target="_blank" rel="noopener">
                <WaIcon size={20} />
                <span>Agendar pelo WhatsApp</span>
              </a>
              <p>{CLINIC.street}<br />{CLINIC.district}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
