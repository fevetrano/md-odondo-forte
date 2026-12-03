import Header from './components/Header';
import { Hero, Marquee, Pains, Treatments, Doctor, Steps, Clinic, Reviews, Faq, Contact, FinalCta, Footer, FloatingWa } from './components/Sections';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#tratamentos">Pular para o conteúdo</a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Pains />
        <Treatments />
        <Doctor />
        <Steps />
        <Clinic />
        <Reviews />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWa />
      {import.meta.env.VITE_ARTIFACT && <p className="preview-tag">Prévia do novo site, ainda não publicado</p>}
    </>
  );
}
