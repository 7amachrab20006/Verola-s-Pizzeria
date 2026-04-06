import { Star } from 'lucide-react';

export default function SocialProof() {
  return (
    <div className="bg-brand-black py-6 relative z-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
        <div className="flex items-center gap-3">
          <div className="flex text-brand-orange">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <span className="text-white font-medium">
            <span className="text-brand-orange font-bold">4.8/5</span> from 300+ happy customers
          </span>
        </div>
        <div className="h-px w-12 bg-white/20 hidden md:block" />
        <p className="text-white/80 text-center md:text-left italic">
          "One of the top-rated pizzerias in Clearwater"
        </p>
      </div>
    </div>
  );
}
