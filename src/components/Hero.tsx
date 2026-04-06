import { motion } from 'motion/react';
import { Phone, ChevronDown } from 'lucide-react';
import { PHONE } from '../constants';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2000" 
          alt="Authentic Pizza" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50 pizza-gradient" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
            Authentic New York Style <br />
            <span className="text-brand-orange italic">Pizza You'll Crave</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-light opacity-90">
            Fresh ingredients. Perfect crust. Unmatched flavor. <br className="hidden md:block" />
            Experience the real taste of NYC in Clearwater.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#menu" 
              className="w-full sm:w-auto bg-brand-orange hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg"
            >
              View Menu
            </a>
            <a 
              href={`tel:${PHONE}`}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white opacity-50"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}
