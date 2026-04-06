import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { ADDRESS, PHONE, HOURS } from '../constants';

export default function Contact() {
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(ADDRESS)}`;
  // Using a static image placeholder for map since we don't have an API key
  const staticMapUrl = `https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000`;

  return (
    <section id="contact" className="py-24 bg-brand-cream">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2">
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Find Us</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-brand-black">Location & Contact</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-brand-red p-4 rounded-2xl text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Address</h4>
                  <p className="text-gray-600">{ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-brand-red p-4 rounded-2xl text-white">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Phone</h4>
                  <p className="text-gray-600">{PHONE}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-brand-red p-4 rounded-2xl text-white">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Hours</h4>
                  <p className="text-gray-600">{HOURS}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-gray-800 transition-colors"
              >
                <Navigation className="w-5 h-5" />
                Get Directions
              </a>
              <a 
                href={`tel:${PHONE}`}
                className="bg-brand-red text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-red-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 h-[400px] lg:h-auto min-h-[400px] rounded-[2rem] overflow-hidden shadow-xl relative group">
            <img 
              src={staticMapUrl} 
              alt="Map Location" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-red/10 group-hover:bg-transparent transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white p-6 rounded-2xl shadow-2xl text-center max-w-xs">
                <MapPin className="w-10 h-10 text-brand-red mx-auto mb-3" />
                <p className="font-bold text-brand-black mb-1">Visit Us Today</p>
                <p className="text-xs text-gray-500">{ADDRESS}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
