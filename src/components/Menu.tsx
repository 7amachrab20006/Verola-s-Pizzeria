import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { MENU, PHONE } from '../constants';

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-brand-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Delicious Options</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-brand-black">Our Menu</h2>
          <p className="text-gray-600 max-w-xl mx-auto italic">
            Handcrafted with love. Pricing typically ranges from $10–$20 per person.
          </p>
        </div>

        <div className="space-y-20">
          {MENU.map((category, catIdx) => (
            <div key={category.category}>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-8 flex items-center gap-4">
                <span className="text-brand-red">{category.category}</span>
                <div className="h-px flex-grow bg-gray-200" />
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, itemIdx) => (
                  <motion.div 
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: itemIdx * 0.1 }}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 menu-card-hover relative overflow-hidden"
                  >
                    {item.highlight && (
                      <div className="absolute top-0 right-0 bg-brand-red text-white text-[10px] font-bold px-3 py-1 uppercase tracking-tighter rounded-bl-lg">
                        {item.highlight}
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-brand-black">{item.name}</h4>
                      <span className="text-brand-red font-bold">{item.price}</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block bg-brand-black text-white p-8 md:p-12 rounded-3xl shadow-2xl"
          >
            <h3 className="text-2xl md:text-3xl font-serif mb-6">Ready to taste the best pizza in town?</h3>
            <a 
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-3 bg-brand-red hover:bg-red-700 text-white px-10 py-4 rounded-full text-xl font-bold transition-all transform hover:scale-105"
            >
              <Phone className="w-6 h-6" />
              Call Now to Order
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
