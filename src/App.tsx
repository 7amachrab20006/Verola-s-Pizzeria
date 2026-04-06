import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import About from './components/About';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Features from './components/Features';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { Phone } from 'lucide-react';
import { PHONE } from './constants';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <About />
        <Menu />
        <Reviews />
        <Features />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <a 
          href={`tel:${PHONE}`}
          className="bg-brand-red text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}

