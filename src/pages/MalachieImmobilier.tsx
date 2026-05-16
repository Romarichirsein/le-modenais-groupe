import BranchPage from '../components/BranchPage';
import { SERVICE_BRANCHES } from '../constants';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import { Home, Key, TrendingUp } from 'lucide-react';

export default function MalachieImmobilier() {
  const data = SERVICE_BRANCHES.find(b => b.id === 'immobilier')!;
  return (
    <BranchPage
      {...data}
      subtitle="Immobilier & Gestion"
      extraContent={
        <div className="flex flex-col gap-32">
          {/* Projects Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="aspect-video bg-neutral-800 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
                alt="Luxe Interior"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <div className="flex flex-col gap-8">
              <h3 className="text-4xl font-serif">Projets Immobiliers à Yaoundé.</h3>
              <p className="text-white/60 leading-relaxed text-lg italic">"Nous ne vendons pas seulement des murs, nous bâtissons des cadres de vie qui reflètent vos ambitions."</p>
              <ul className="grid grid-cols-1 gap-6 mt-4">
                {['Villas de luxe à Omnisport', 'Appartements meublés', 'Gestion foncière sécurisée', 'Promotion de nouveaux lotissements'].map(p => (
                  <li key={p} className="flex items-center gap-4 text-sm uppercase tracking-widest font-bold">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Services 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-32">
            {[
              {
                icon: <Home className="text-brand-green" size={32} />,
                title: "Villas de Luxe",
                desc: "Des résidences d'exception alliant architecture moderne et confort tropical au cœur de Yaoundé."
              },
              {
                icon: <Key className="text-brand-red" size={32} />,
                title: "Gestion Locative",
                desc: "Une gestion rigoureuse pour optimiser vos revenus et préserver la valeur de votre patrimoine."
              },
              {
                icon: <TrendingUp className="text-white" size={32} />,
                title: "Investissement",
                desc: "Accompagnement stratégique pour vos projets d'acquisition foncière et de promotion."
              }
            ].map((service, i) => (
              <div key={i} className="flex flex-col gap-6 group">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-serif italic text-white">{service.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="max-w-3xl mx-auto w-full">
            <div className="text-center mb-16">
              <span className="text-brand-green font-display text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">Demande de Renseignements</span>
              <h3 className="text-3xl md:text-5xl font-serif italic mb-6">Investissez dans l'Immobilier</h3>
              <p className="text-white/50 text-sm italic">Vous souhaitez acquérir un terrain ou une villa ? Laissez-nous vos coordonnées.</p>
            </div>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Nom Complet</label>
                <input type="text" className="bg-transparent border-b border-white/20 py-3 focus:border-brand-green outline-none transition-colors text-white" placeholder="Ex: Marc Essono" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Email</label>
                <input type="email" className="bg-transparent border-b border-white/20 py-3 focus:border-brand-green outline-none transition-colors text-white" placeholder="marc@example.com" />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Téléphone</label>
                <input type="tel" className="bg-transparent border-b border-white/20 py-3 focus:border-brand-green outline-none transition-colors text-white" placeholder="+237 ..." />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Type de Projet</label>
                <select className="bg-transparent border-b border-white/20 py-3 focus:border-brand-green outline-none transition-colors text-white appearance-none cursor-pointer">
                  <option className="bg-neutral-900">Achat de Villa</option>
                  <option className="bg-neutral-900">Achat de Terrain</option>
                  <option className="bg-neutral-900">Location Longue Durée</option>
                  <option className="bg-neutral-900">Gestion Foncière</option>
                </select>
              </div>
              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/50">Détails de votre recherche</label>
                <textarea rows={4} className="bg-transparent border-b border-white/20 py-3 focus:border-brand-green outline-none transition-colors text-white resize-none" placeholder="Quels quartiers vous intéressent ? Quel est votre budget ?" />
              </div>
              <div className="md:col-span-2 mt-8 flex justify-center">
                <button className="px-12 py-5 bg-brand-red text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-brand-green transition-all duration-500 w-full md:w-auto">
                  Envoyer ma Demande
                </button>
              </div>
            </form>
          </div>

          <TestimonialsCarousel />
        </div>
      }
    />
  );
}
