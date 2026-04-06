import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { BUSINESS_NAME } from '../constants';

export default function About() {
  const highlights = [
    "Dine-in",
    "Takeout",
    "Fast service",
    "Family-friendly atmosphere"
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Pizzeria" 
                className="rounded-2xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-orange/10 rounded-full -z-0" />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-red/10 rounded-full -z-0" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-brand-black">
              Bringing the Heart of New York to Clearwater
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              At <span className="font-bold text-brand-black">{BUSINESS_NAME}</span>, we bring authentic New York-style pizza to your table. Every slice is made with fresh ingredients, handcrafted dough, and passion for real flavor. We believe that great pizza shouldn't be a luxury—it should be an experience shared with family and friends.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="bg-brand-orange/10 p-1 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                  </div>
                  <span className="font-medium text-brand-black">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
