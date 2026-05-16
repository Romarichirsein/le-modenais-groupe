import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  project: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Alice M.",
    project: "Achat de Villa",
    quote: "Une expérience transparente du début à la fin. L'équipe a su trouver exactement ce que je cherchais à Yaoundé."
  },
  {
    name: "Jean-Pierre T.",
    project: "Gestion Foncière",
    quote: "Enfin un partenaire fiable pour gérer mes terrains au pays alors que je réside en Italie. Sérénité garantie."
  },
  {
    name: "Sarah K.",
    project: "Promotion Immobilière",
    quote: "La qualité des finitions est impressionnante. Un standard européen au cœur du Cameroun. Je recommande vivement."
  },
  {
    name: "Robert B.",
    project: "Location Luxe",
    quote: "Service impeccable. Les appartements sont modernes et le quartier Omnisport est idéal pour mon activité."
  },
  {
    name: "Christian N.",
    project: "Investissement",
    quote: "Le Modenais Groupe m'a accompagné dans tout le processus d'achat. Professionnalisme et rigueur au RDV."
  }
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-3">
             <span className="text-brand-green font-display text-[10px] uppercase tracking-[0.4em] font-bold">Ils nous font confiance</span>
             <h3 className="text-3xl md:text-5xl font-serif italic text-white">Témoignages Clients</h3>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {/* We show a slice based on index for simplicity, or just a grid for better bento feel */}
           {/* Let's show 3 at a time in a sliding window or just 3 fixed for now if carousel logic is simple */}
           {testimonials.slice(index, index + 3).concat(testimonials.slice(0, Math.max(0, (index + 3) - testimonials.length))).map((t, i) => (
             <motion.div
               key={`${t.name}-${i}`}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="bento-card bg-white/5 border-white/10 p-10 flex flex-col gap-8 min-h-[300px]"
             >
               <Quote className="text-brand-green opacity-20" size={40} />
               <p className="text-white/70 text-lg font-serif italic leading-relaxed">
                 "{t.quote}"
               </p>
               <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-1">
                 <span className="text-white font-bold text-sm tracking-widest uppercase">{t.name}</span>
                 <span className="text-[10px] text-brand-red font-bold uppercase tracking-widest">{t.project}</span>
               </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
}
