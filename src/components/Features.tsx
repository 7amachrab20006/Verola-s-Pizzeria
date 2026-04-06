import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { FEATURES } from '../constants';

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-brand-red rounded-[3rem] p-12 md:p-20 text-white flex flex-col lg:flex-row items-center gap-12 shadow-2xl">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Why Choose Us?</h2>
            <div className="space-y-6">
              {FEATURES.map((feature, idx) => (
                <motion.div 
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="bg-white/20 p-1.5 rounded-full">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1574129624864-3870513a5d7a?auto=format&fit=crop&q=80&w=600" 
              alt="Pizza Detail" 
              className="rounded-2xl w-full h-48 object-cover"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1593504049359-7b7d92c71856?auto=format&fit=crop&q=80&w=600" 
              alt="Pizza Detail" 
              className="rounded-2xl w-full h-48 object-cover mt-8"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600" 
              alt="Pizza Detail" 
              className="rounded-2xl w-full h-48 object-cover"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600" 
              alt="Pizza Detail" 
              className="rounded-2xl w-full h-48 object-cover mt-8"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
