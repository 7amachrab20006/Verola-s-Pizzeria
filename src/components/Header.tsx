import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu as MenuIcon, X, Pizza } from 'lucide-react';
import { BUSINESS_NAME, PHONE } from '../constants';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <Pizza className={`w-8 h-8 ${isScrolled ? 'text-brand-red' : 'text-white'} transition-colors`} />
          <span className={`text-xl font-serif font-bold tracking-tight ${isScrolled ? 'text-brand-black' : 'text-white'}`}>
            {BUSINESS_NAME}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-brand-orange ${
                isScrolled ? 'text-brand-black' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:${PHONE}`}
            className="bg-brand-red hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 transition-transform active:scale-95"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <MenuIcon className={`w-6 h-6 ${isScrolled ? 'text-brand-black' : 'text-white'}`} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-black z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white">
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-white hover:text-brand-orange transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:${PHONE}`}
                className="bg-brand-red text-white text-center py-4 rounded-xl text-xl font-bold flex items-center justify-center gap-3"
              >
                <Phone className="w-6 h-6" />
                Call Now to Order
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
