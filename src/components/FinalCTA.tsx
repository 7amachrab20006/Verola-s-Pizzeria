import { motion } from 'motion/react';
import { Phone, MapPin } from 'lucide-react';
import { PHONE, ADDRESS } from '../constants';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-brand-orange relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">
            Ready for the Best Pizza in Town?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={`tel:${PHONE}`}
              className="w-full sm:w-auto bg-white text-brand-orange px-12 py-5 rounded-full text-xl font-bold shadow-xl hover:bg-gray-100 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              <Phone className="w-6 h-6" />
              Call Now
            </a>
            <a 
              href="#contact"
              className="w-full sm:w-auto bg-brand-black text-white px-12 py-5 rounded-full text-xl font-bold shadow-xl hover:bg-gray-900 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              <MapPin className="w-6 h-6" />
              Visit Us Today
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
