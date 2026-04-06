import { Pizza, Instagram, Facebook, Twitter } from 'lucide-react';
import { BUSINESS_NAME, ADDRESS, PHONE, HOURS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Pizza className="w-8 h-8 text-brand-orange" />
              <span className="text-2xl font-serif font-bold">{BUSINESS_NAME}</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Serving unforgettable pizza, one slice at a time. Authentic New York style, right here in Clearwater.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-brand-orange transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-brand-orange transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-brand-orange transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-orange uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-orange uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-white font-bold">A:</span>
                {ADDRESS}
              </li>
              <li className="flex items-center gap-3">
                <span className="text-white font-bold">P:</span>
                {PHONE}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-brand-orange uppercase tracking-wider">Opening Hours</h4>
            <p className="text-gray-400 mb-2">{HOURS}</p>
            <p className="text-sm text-gray-500 italic">Closed on major holidays</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
