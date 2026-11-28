import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { ColorLab } from './components/ColorLab';
import { Features } from './components/Features';
import { Process } from './components/Process';
import { QuoteBuilder } from './components/QuoteBuilder';
import { FaqSection } from './components/FaqSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppFab } from './components/WhatsAppFab';
import { useReveal } from './hooks/useReveal';

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <ColorLab />
        <Features />
        <Process />
        <QuoteBuilder />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
