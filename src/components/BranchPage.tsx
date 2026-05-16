import React from 'react';
import Hero from '../components/Hero';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppButton from './WhatsAppButton';

interface BranchPageProps {
  title: string;
  subtitle: string;
  image: string;
  description: string;
  details: (string | { label: string; icon?: React.ReactNode })[];
  extraContent?: React.ReactNode;
}

export default function BranchPage({ title, subtitle, image, description, details, extraContent }: BranchPageProps) {
  return (
    <div className="bg-brand-white relative">
      <WhatsAppButton />
      <Hero
        title={title}
        subtitle={subtitle}
        image={image}
      >
        <p className="text-white/80 text-xl max-w-xl font-serif italic mt-8 leading-relaxed">
          {description}
        </p>
      </Hero>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="flex flex-col gap-12 sticky top-32">
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">Nos Solutions <br /><span className="text-brand-green italic underline decoration-1 underline-offset-8">Sur-Mesure</span></h2>
            <p className="text-neutral-500 text-lg leading-relaxed">
              Nous mettons à votre disposition une expertise unique développée au fil des années, connectant les standards européens aux réalités du terrain.
            </p>
            <Link
              to="/contact"
              className="flex items-center gap-4 group text-brand-green font-display uppercase tracking-widest font-bold text-sm"
            >
              Démarrer un projet <ArrowRight className="transition-transform group-hover:translate-x-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {details.map((detail, i) => {
              const label = typeof detail === 'string' ? detail : detail.label;
              const icon = typeof detail === 'string' ? <CheckCircle2 size={24} /> : (detail.icon || <CheckCircle2 size={24} />);
              
              return (
                <div key={i} className="bento-card p-10 flex flex-row items-center gap-6 group hover:border-brand-green h-auto">
                  <div className="w-12 h-12 rounded-full bg-neutral-50 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all shrink-0">
                    {icon}
                  </div>
                  <h3 className="text-2xl font-serif italic">{label}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {extraContent && (
        <section className="bg-neutral-900 py-32 text-white">
          <div className="max-w-7xl mx-auto px-6">
            {extraContent}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 px-6 border-t border-neutral-100">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">
          <h2 className="text-4xl md:text-5xl font-serif">Intéressé par ce secteur ?</h2>
          <p className="text-neutral-500">Discutons de vos besoins spécifiques et voyons comment nous pouvons vous aider à atteindre vos objectifs.</p>
          <a
            href="https://wa.me/237677467766"
            className="px-12 py-5 bg-brand-green text-white uppercase tracking-widest font-bold rounded-full hover:bg-emerald-800 transition-all flex items-center gap-4"
          >
            WhatsApp Direct <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
