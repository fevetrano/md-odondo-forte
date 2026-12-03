import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useMotionValueEvent } from 'motion/react';

import LightRays from './reactbits/LightRays';
import BlurText from './reactbits/BlurText';
import RotatingText from './reactbits/RotatingText';
import CountUp from './reactbits/CountUp';
import SpotlightCard from './reactbits/SpotlightCard';
import TiltedCard from './reactbits/TiltedCard';
import { ScrollVelocity } from './reactbits/ScrollVelocity';
import GradientText from './reactbits/GradientText';
import ShinyText from './reactbits/ShinyText';
import FadeContent from './reactbits/FadeContent';

import { CLINIC, PAINS, TREATMENTS, SPECIALTIES, STEPS, REVIEWS, FAQ, wa } from '../data';
import { Img, Reveal, WaButton, GhostLink, SectionHead, Stars, PinIcon, WaIcon } from './ui';
import { PHOTOS } from '../photos';

/* ───────────────────────── HERO ───────────────────────── */
export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__rays" aria-hidden="true">
        <LightRays
          raysOrigin="top-center"
          raysColor="#f0d79a"
          raysSpeed={0.55}
          lightSpread={0.85}
          rayLength={1.5}
          rayDensity={0.9}
          raySharpness={0.25}
          glow={0.5}
          haze={0.3}
          intensity={0.9}
          fadeDistance={1.05}
          saturation={0.85}
          followMouse
          mouseInfluence={0.06}
          cursorShadow={false}
          clickPulse={false}
        />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <FadeContent duration={1} delay={0.1} trigger="mount" blur>
            <p className="hero__place">
              <PinIcon size={16} /> Centro de São Bernardo do Campo
            </p>
          </FadeContent>

          <h1 className="hero__title">
            <BlurText
              as="span"
              text="Dentes fixos para voltar a"
              className="hero__line"
              delay={90}
              stepDuration={0.45}
              blur={14}
              distance={28}
              trigger="load"
            />
            <RotatingText
              texts={['sorrir sem esconder a boca.', 'comer o que você gosta.', 'falar sem medo da prótese.']}
              mainClassName="hero__rotate"
              splitBy="words"
              staggerDuration={0.05}
              rotationInterval={3400}
              blur={8}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            />
          </h1>

          <FadeContent duration={1.1} delay={0.7} trigger="mount" blur>
            <p className="hero__lead">
              Implantes, prótese protocolo e reabilitação oral com o Dr. Maélio Dantas. Você sai da avaliação sabendo as
              etapas, o prazo e o investimento.
            </p>
          </FadeContent>

          <FadeContent duration={1} delay={0.95} trigger="mount">
            <div className="hero__actions">
              <WaButton size="lg" msg="Olá! Vim pelo site e quero agendar uma avaliação para implante dentário.">
                Agendar minha avaliação
              </WaButton>
              <GhostLink href="#tratamentos">Ver tratamentos</GhostLink>
            </div>
          </FadeContent>

          <FadeContent duration={1} delay={1.2} trigger="mount">
            <div className="hero__proof">
              <a className="proof" href={CLINIC.reviewsUrl} target="_blank" rel="noopener">
                <Stars size={15} />
                <span>
                  <strong>5,0 no Google</strong>
                  <small>
                    <CountUp to={CLINIC.reviewsCount} duration={1.6} delay={1.3} /> avaliações
                  </small>
                </span>
              </a>
              <span className="proof__rule" aria-hidden="true" />
              <div className="proof">
                <span>
                  <strong>
                    +<CountUp to={CLINIC.patients} separator="." duration={2.2} delay={1.3} />
                  </strong>
                  <small>pacientes atendidos</small>
                </span>
              </div>
            </div>
          </FadeContent>
        </div>

        <FadeContent className="hero__media" duration={1.4} delay={0.35} trigger="mount" blur>
          <div className="hero__arch">
            <Img
              src={PHOTOS.drBolso}
              alt="Dr. Maélio Dantas na recepção da MD Odonto Forte"
              className="hero__photo"
              loading="eager"
              fetchpriority="high"
            />
          </div>
          <div className="hero__badge">
            <strong>Dr. Maélio Dantas</strong>
            <span>Responsável técnico, {CLINIC.cro}</span>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}

/* ───────────────────── FAIXA EM MOVIMENTO ───────────────────── */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <ScrollVelocity
        texts={['Implantes  ✦  Prótese protocolo  ✦  Reabilitação oral  ✦  Facetas  ✦  ', 'Dentes fixos  ✦  Próteses sob medida  ✦  Clareamento  ✦  Ortodontia  ✦  ']}
        velocity={38}
        numCopies={4}
        className="marquee__text"
        outlineAlternate
        fadeEdges
        damping={60}
        stiffness={350}
      />
    </div>
  );
}

/* ───────────────────────── DORES ───────────────────────── */
export function Pains() {
  return (
    <section className="section pains">
      <div className="container pains__grid">
        <SectionHead
          title="Perder dentes muda a forma como você come, fala e sorri"
          intro="Se alguma destas frases parece sua, você não está sozinho. É o que mais ouvimos na primeira conversa."
        />
        <Reveal className="pains__list" stagger={0.12} distance={24}>
          {PAINS.map(p => (
            <figure key={p.label} className="pain">
              <blockquote>“{p.quote}”</blockquote>
              <figcaption>{p.label}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
      <Reveal className="container">
        <p className="pains__answer">
          Existe solução para cada caso. O primeiro passo é uma avaliação para entender o que o seu sorriso precisa.
        </p>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── TRATAMENTOS ───────────────────────── */
export function Treatments() {
  return (
    <section id="tratamentos" className="section treatments">
      <div className="container">
        <SectionHead
          title="Soluções completas para o seu sorriso"
          intro="Na avaliação, o Dr. Maélio examina o seu caso e explica com calma qual tratamento é indicado e como ele funciona."
        />

        <Reveal className="treat-grid" stagger={0.1} distance={40}>
          {TREATMENTS.map(t => (
            <SpotlightCard
              key={t.title}
              className={`treat${t.featured ? ' treat--featured' : ''}`}
              spotlightColor="#e8cf8f"
              intensity={t.featured ? 0.2 : 0.14}
              spotlightSize={t.featured ? 380 : 280}
              borderGlow={0.9}
              grain={0.04}
              style={{
                '--spotlight-card-surface': t.featured ? '#173a30' : '#11291f',
                '--spotlight-card-border': t.featured ? 'rgba(232,207,143,.38)' : 'rgba(232,207,143,.16)',
                '--spotlight-card-shadow': '0 30px 60px -40px rgba(0,0,0,.7)'
              }}
            >
              {t.tag && <span className="treat__tag">{t.tag}</span>}
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <a className="treat__link" href={wa(t.msg)} target="_blank" rel="noopener">
                {t.cta}
              </a>
            </SpotlightCard>
          ))}
        </Reveal>

        <Reveal className="specialties" distance={20}>
          <p>Também atendemos</p>
          <ul>
            {SPECIALTIES.map(s => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── DOUTOR ───────────────────────── */
export function Doctor() {
  return (
    <section id="doutor" className="section doctor">
      <div className="container doctor__grid">
        <Reveal className="doctor__media" distance={50}>
          <TiltedCard
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={8}
            scaleOnHover={1.03}
            showTooltip={false}
            radius={28}
            glare={0.35}
            glareColor="#fff6dc"
            shadow={0.35}
            gyroscope={false}
            intro={false}
            displayOverlayContent
            overlayDepth={40}
            overlayContent={
              <div className="doctor__tag">
                <strong>+1.500</strong>
                <span>pacientes atendidos na clínica</span>
              </div>
            }
          >
            <Img src={PHOTOS.drApoiado} alt="Dr. Maélio Dantas sorrindo, apoiado no balcão da clínica" className="doctor__photo" />
          </TiltedCard>
        </Reveal>

        <div className="doctor__copy">
          <Reveal>
            <p className="doctor__role">Cirurgião-dentista e responsável técnico, {CLINIC.cro}</p>
            <h2>Dr. Maélio Dantas</h2>
            <p className="doctor__bio">
              Fundador da MD Odonto Forte, o Dr. Maélio construiu a clínica com um propósito: realizar sonhos através do
              sorriso. Muitos dos pacientes chegam aqui usando dentadura ou com dentes perdidos, e saem com dentes fixos.
            </p>
          </Reveal>
          <Reveal className="doctor__points" stagger={0.12} distance={24}>
            <div>
              <h3>Atendimento próximo</h3>
              <p>O próprio doutor acompanha você da avaliação ao último retorno.</p>
            </div>
            <div>
              <h3>Plano claro</h3>
              <p>Você sai da avaliação sabendo as etapas, o prazo e o investimento.</p>
            </div>
          </Reveal>
          <Reveal>
            <WaButton msg="Olá! Vim pelo site e gostaria de agendar uma avaliação com o Dr. Maélio.">
              Agendar com o Dr. Maélio
            </WaButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── COMO FUNCIONA ───────────────────────── */
export function Steps() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [reached, setReached] = useState(-1);
  useMotionValueEvent(progress, 'change', v => setReached(Math.floor(v * STEPS.length - 0.15)));

  return (
    <section id="como-funciona" className="section steps">
      <div className="container">
        <SectionHead title="Do primeiro contato ao sorriso novo" intro="Quatro etapas, sem surpresa no caminho." />
        <div className="steps__track" ref={ref}>
          <div className="steps__line" aria-hidden="true">
            <motion.span style={{ scaleX: progress }} className="steps__fill steps__fill--x" />
            <motion.span style={{ scaleY: progress }} className="steps__fill steps__fill--y" />
          </div>
          <ol className="steps__list">
            {STEPS.map((s, i) => (
              <li key={s.title} className={`step${i <= reached ? ' is-on' : ''}`}>
                <span className="step__dot" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── A CLÍNICA ───────────────────────── */
const GALLERY = [
  { src: PHOTOS.equipe, alt: 'Dr. Maélio Dantas e duas profissionais da equipe na recepção da clínica', cap: 'Equipe', cls: 'g-team' },
  { src: PHOTOS.recepcao, alt: 'Recepção com sofás claros, jardim vertical e o logotipo da clínica ao fundo', cap: 'Recepção', cls: 'g-recep' },
  { src: PHOTOS.consultorio1, alt: 'Consultório com cadeira odontológica e o logotipo dourado na parede', cap: 'Consultório', cls: 'g-c1' },
  { src: PHOTOS.consultorio2, alt: 'Consultório com refletor, cadeira odontológica e logotipo dourado', cap: 'Consultório', cls: 'g-c2' }
];

export function Clinic() {
  return (
    <section id="clinica" className="section clinic">
      <div className="container">
        <div className="clinic__head">
          <SectionHead title="Gente que cuida de você do começo ao fim" />
          <Reveal className="clinic__text">
            <p>
              Ao lado do Dr. Maélio, a Dra. Bruna, a Dra. Maísa e toda a equipe recebem, acompanham e cuidam de cada
              paciente, da primeira conversa ao último retorno. É a equipe que os pacientes citam pelo nome nas avaliações
              do Google.
            </p>
            <p>
              Recepção confortável, consultórios equipados e biossegurança em cada atendimento, no Centro de São Bernardo
              do Campo.
            </p>
          </Reveal>
        </div>
        <Reveal className="gallery" stagger={0.1} distance={40}>
          {GALLERY.map(g => (
            <figure key={g.cls} className={`gallery__item ${g.cls}`}>
              <div className="gallery__frame">
                <Img src={g.src} alt={g.alt} />
              </div>
              <figcaption>{g.cap}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── AVALIAÇÕES ───────────────────────── */
export function Reviews() {
  const [featured, ...rest] = REVIEWS;
  return (
    <section id="avaliacoes" className="section reviews">
      <div className="container reviews__grid">
        <Reveal className="reviews__score">
          <GradientText colors={['#8a6a22', '#c9a24a', '#e8cf8f', '#c9a24a', '#8a6a22']} animationSpeed={7} className="reviews__num">
            5,0
          </GradientText>
          <Stars size={22} />
          <p>
            Nota média em {CLINIC.reviewsCount} avaliações no Google. Trechos reais, como os pacientes escreveram.
          </p>
          <a className="text-link" href={CLINIC.reviewsUrl} target="_blank" rel="noopener">
            Ler todas no Google
          </a>
        </Reveal>

        <div className="reviews__body">
          <Reveal distance={30}>
            <figure className="review review--big">
              <blockquote>“{featured.text}”</blockquote>
              <figcaption>{featured.name}</figcaption>
            </figure>
          </Reveal>
          <Reveal className="reviews__list" stagger={0.08} distance={24}>
            {rest.map(r => (
              <figure key={r.name} className="review">
                <Stars size={13} />
                <blockquote>“{r.text}”</blockquote>
                <figcaption>{r.name}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
function FaqItem({ q, a, open, onToggle, id }) {
  return (
    <div className={`faq__item${open ? ' is-open' : ''}`}>
      <h3>
        <button aria-expanded={open} aria-controls={`faq-${id}`} onClick={onToggle}>
          <span>{q}</span>
          <span className="faq__icon" aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-${id}`}
            className="faq__answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="duvidas" className="section faq">
      <div className="container faq__grid">
        <SectionHead
          title="Perguntas que os pacientes mais fazem"
          intro="Ficou alguma outra dúvida? A equipe responde pelo WhatsApp."
        />
        <Reveal className="faq__list" distance={24}>
          {FAQ.map((f, i) => (
            <FaqItem key={f.q} id={i} {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── CONTATO ───────────────────────── */
export function Contact() {
  return (
    <section id="contato" className="section contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <SectionHead title="No Centro de São Bernardo do Campo" />
          <Reveal className="contact__list" stagger={0.1} distance={20}>
            <div>
              <h3>Endereço</h3>
              <p>
                {CLINIC.street}
                <br />
                {CLINIC.district}
                <br />
                CEP {CLINIC.cep}
              </p>
            </div>
            <div>
              <h3>Atendimento</h3>
              <p>Com hora marcada. Agende o melhor horário pelo WhatsApp.</p>
            </div>
            <div>
              <h3>WhatsApp</h3>
              <p>
                <a className="text-link" href={wa()} target="_blank" rel="noopener">{CLINIC.phoneLabel}</a>
              </p>
            </div>
          </Reveal>
          <Reveal className="contact__actions">
            <WaButton magnet={false}>Agendar pelo WhatsApp</WaButton>
            <GhostLink href={CLINIC.mapsUrl} target="_blank" rel="noopener">
              <PinIcon size={17} /> Como chegar
            </GhostLink>
          </Reveal>
        </div>
        <Reveal className="contact__map" distance={40}>
          {import.meta.env.VITE_ARTIFACT ? (
            <a className="map-card" href={CLINIC.mapsUrl} target="_blank" rel="noopener">
              <svg className="map-card__streets" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M-20 210 C 80 190, 160 230, 420 170" />
                <path d="M60 -10 C 90 90, 120 200, 150 320" />
                <path d="M260 -10 C 240 100, 280 200, 250 320" />
                <path d="M-20 80 C 120 100, 260 60, 420 90" className="thin" />
                <path d="M-20 140 C 100 150, 300 130, 420 120" className="thin" />
                <path d="M190 -10 L 210 320" className="thin" />
                <path d="M330 -10 C 340 120, 320 220, 350 320" className="thin" />
              </svg>
              <span className="map-card__pin" aria-hidden="true">
                <PinIcon size={30} />
              </span>
              <span className="map-card__label">
                <strong>Odonto Forte</strong>
                <span>R. Jurubatuba, 1350, Centro</span>
                <em>Abrir no Google Maps</em>
              </span>
            </a>
          ) : (
            <iframe
              title="Mapa: MD Odonto Forte, R. Jurubatuba 1350, São Bernardo do Campo"
              src={CLINIC.mapsEmbed}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA FINAL ───────────────────────── */
export function FinalCta() {
  return (
    <section className="final">
      <div className="container final__inner">
        <div className="final__copy">
          <Reveal>
            <h2>
              <ShinyText
                text="O seu sorriso novo começa com uma conversa."
                color="#f3ecdd"
                shineColor="#f0d79a"
                speed={3.2}
                delay={1.5}
                shineWidth={30}
                trigger="view"
              />
            </h2>
            <p>Chame a MD Odonto Forte no WhatsApp e agende sua avaliação com o Dr. Maélio, no Centro de São Bernardo do Campo.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <WaButton size="lg">Agendar minha avaliação</WaButton>
          </Reveal>
        </div>
        <Reveal className="final__media" distance={50}>
          <Img src={PHOTOS.drRetrato} alt="Dr. Maélio Dantas em pé na recepção, em frente ao logotipo da clínica" />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          <strong>MD Odonto Forte</strong>, {CLINIC.legalName}. CNPJ {CLINIC.cnpj}. Clínica {CLINIC.croClinic}.
        </p>
        <p>
          Responsável técnico: Dr. Maélio Dantas, {CLINIC.cro}. {CLINIC.street}, {CLINIC.district}.
        </p>
      </div>
    </footer>
  );
}

/* Botão flutuante do WhatsApp: aparece depois do hero */
export function FloatingWa() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', y => setShow(y > 640));
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="float-wa"
          href={wa()}
          target="_blank"
          rel="noopener"
          aria-label="Falar no WhatsApp"
          initial={{ scale: 0.4, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.4, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 380, damping: 24 }}
        >
          <WaIcon size={28} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
