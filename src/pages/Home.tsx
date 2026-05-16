import { motion } from 'motion/react';
import { ArrowRight, Globe, TrendingUp, ShieldCheck, Users, Package, Plane, Building2, Car, Leaf, Briefcase, GraduationCap, ShoppingBag, Store, Truck, Home as HomeIcon, Handshake, PawPrint, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { SERVICE_BRANCHES, CONTACT_INFO } from '../constants';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Home() {
  return (
    <div className="bg-brand-white relative">
      <WhatsAppButton />
      <Hero
        title="Partenaire Stratégique entre l'Italie & l'Afrique."
        subtitle="LE MODENAIS GROUPE"
        image="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=2000"
      >
        <div className="flex flex-col sm:flex-row gap-6 mt-12">
          <Link
            to="/contact"
            className="px-10 py-4 bg-brand-red text-white font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-brand-black transition-all text-center"
          >
            Nos Réalisations
          </Link>
          <button className="px-10 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-white/20 transition-all">
            Explorer l'histoire
          </button>
        </div>
      </Hero>

      {/* Bento Grid Services Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-green font-display text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">Le Portail Excellence</span>
            <h2 className="text-4xl md:text-6xl font-serif italic leading-tight">
              Nos <span className="text-brand-green">Secteurs</span> d'Activités.
            </h2>
          </div>
          <Link to="/contact" className="text-brand-black flex items-center gap-4 hover:gap-6 transition-all group">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Voir tout le groupe</span>
            <ArrowRight className="text-brand-red" size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 md:h-[1200px]">
          {/* Welcome Card */}
          <div className="md:col-span-5 md:row-span-4 bento-card p-10 group bg-white">
            <div className="relative z-10">
              <h3 className="text-5xl font-serif italic leading-[1.1] text-brand-black mb-6">
                Bienvenue sur le <br /><span className="text-brand-green">Portail Web</span> Officiel
              </h3>
              <p className="text-sm text-neutral-600 max-w-xs leading-relaxed mb-8 font-medium">
                Partenaire stratégique multisectoriel facilitant les échanges entre l'Italie et le Cameroun. Excellence, Sourcing et Logistique.
              </p>
            </div>
            <div className="mt-auto relative z-10">
              <div className="flex gap-2 mb-6">
                <span className="w-8 h-0.5 bg-brand-green"></span>
                <span className="w-8 h-0.5 bg-neutral-200"></span>
                <span className="w-8 h-0.5 bg-brand-red"></span>
              </div>
              <Link to="/contact" className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 group-hover:text-brand-red transition-colors">
                Explorer l'histoire du groupe <ArrowRight size={14} className="transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
            <div className="absolute -right-20 -bottom-20 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000 rotate-12">
              <Globe size={400} />
            </div>
          </div>

          {/* Produits Italiens */}
          <Link to="/produits-italiens" className="md:col-span-4 md:row-span-2 bento-card bg-brand-green text-white p-8 group border-none">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-80 block font-medium">Export & Distribution</span>
              <Package size={20} className="opacity-40 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <h3 className="text-2xl font-serif italic mb-3 flex items-center gap-2">
                Produits Italiens
              </h3>
              <p className="text-[12px] opacity-70 leading-relaxed max-w-[200px]">Sourcing exclusif de produits alimentaires (Commerce Général) en direct de Modène.</p>
            </div>
            <div className="absolute right-6 bottom-6 w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-brand-green transition-all duration-500">
              <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform" />
            </div>
          </Link>

          {/* Immobilier */}
          <Link to="/immobilier" className="md:col-span-3 md:row-span-3 bento-card bg-white p-8 group">
            <div className="bg-neutral-50 w-full h-40 mb-6 relative overflow-hidden flex items-center justify-center">
               <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400"
                  alt="Immo"
                  className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
               />
               <Building2 size={40} className="absolute text-brand-black/10 group-hover:opacity-0 transition-opacity" />
            </div>
            <span className="text-[10px] uppercase font-bold text-brand-red mb-1 block">Malachie Immobilier</span>
            <h3 className="text-xl font-serif italic flex items-center gap-2 text-brand-black">
               Promotion & Gestion
            </h3>
            <p className="text-[12px] text-neutral-500 mt-2 leading-relaxed">Projets résidentiels d'exception au quartier Omnisport, Yaoundé.</p>
          </Link>

          {/* Travel */}
          <Link to="/voyage" className="md:col-span-4 md:row-span-2 bento-card bg-brand-black text-white p-8 group border-none">
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-1">
                  <Plane size={18} className="text-brand-green" />
                  <h3 className="text-2xl font-serif italic">Modenais Travel</h3>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/40 flex items-center gap-2">
                  <Briefcase size={12} /> Prestations de Services
                </span>
              </div>
              <span className="px-3 py-1 bg-white/10 text-[9px] uppercase tracking-widest rounded-sm font-medium">Logistique</span>
            </div>
            <p className="text-[12px] opacity-60 max-w-[250px] mb-6">Organisation de voyages et logistique internationale Cameroun-Italie.</p>
            <div className="h-px bg-white/20 w-full mb-4"></div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-white group-hover:text-brand-red transition-colors flex items-center gap-2">
              Réserver un service <ArrowRight size={12} />
            </span>
          </Link>

          {/* Agriculture */}
          <Link to="/agriculture" className="md:col-span-3 md:row-span-3 bento-card bg-white p-8 group">
            <div className="mb-4">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] uppercase tracking-widest text-brand-black/70 block font-bold">Secteur Primaire</span>
                <Leaf size={18} className="text-brand-green" />
              </div>
              <h3 className="text-2xl font-serif italic mb-3 text-brand-black">La Ferme de Malachie</h3>
              <p className="text-[12px] text-neutral-600 italic leading-relaxed">
                Agriculture durable et Élevage axé sur la production locale de qualité.
              </p>
              <div className="mt-4 flex items-center gap-2 text-[9px] uppercase tracking-widest text-brand-red font-bold">
                 <GraduationCap size={14} /> Formation Professionnelle
              </div>
            </div>
            <div className="flex items-center gap-2 mt-auto">
              <div className="flex-1 h-14 bg-brand-green/5 flex items-center justify-center font-bold text-brand-green text-[10px] uppercase tracking-tighter text-center px-2 group-hover:bg-brand-green group-hover:text-white transition-colors">AGRICULTURE</div>
              <div className="flex-1 h-14 bg-neutral-50 flex items-center justify-center font-bold text-neutral-400 text-[10px] uppercase tracking-tighter text-center px-2">ÉLEVAGE BIO</div>
            </div>
          </Link>

          {/* Auto */}
          <Link to="/automobile" className="md:col-span-4 md:row-span-2 bento-card bg-white p-8 group flex flex-row items-center gap-8">
            <div className="w-32 h-full bg-neutral-50 flex-shrink-0 relative overflow-hidden flex items-center justify-center">
               <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400"
                  alt="Auto"
                  className="w-full h-full object-cover grayscale opacity-20 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
               />
               <Car size={32} className="absolute text-brand-black/10 group-hover:opacity-0 transition-opacity" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] uppercase tracking-widest text-brand-red font-bold">Malachie Auto</span>
                <ShoppingBag size={14} className="text-neutral-500" />
              </div>
              <h3 className="text-xl font-serif italic leading-tight text-brand-black">Vente & Location de Voitures</h3>
              <p className="text-[11px] text-neutral-500 mt-2">Maintenance & Importation de pièces détachées d'Europe.</p>
            </div>
          </Link>

          {/* Contact Bar */}
          <div className="md:col-span-5 md:row-span-2 bento-card bg-brand-red text-white p-8 border-none group">
            <div className="flex flex-col md:flex-row gap-8 mb-6">
              <div className="flex-1">
                <span className="text-[10px] uppercase opacity-60 mb-2 block font-medium">Siège Afrique</span>
                <p className="text-[13px] font-bold">Yaoundé, Omnisport</p>
                <p className="text-[11px] opacity-70 mt-1">+237 677 46 77 66</p>
              </div>
              <div className="flex-1">
                <span className="text-[10px] uppercase opacity-60 mb-2 block font-medium">Siège Europe</span>
                <p className="text-[13px] font-bold">Modène, Italie</p>
                <p className="text-[11px] opacity-70 mt-1">+39 329 659 8964</p>
              </div>
            </div>
            <div className="flex justify-between items-end border-t border-white/20 pt-6 mt-auto">
              <a href="mailto:lemodenaisgroupe@gmail.com" className="text-sm font-serif italic hover:underline">{CONTACT_INFO.email}</a>
              <div className="flex gap-4">
                {['FB', 'IG', 'IN'].map(social => (
                  <div key={social} className="w-8 h-8 border border-white/30 flex items-center justify-center text-[10px] font-bold hover:bg-white hover:text-brand-red transition-all cursor-pointer">
                    {social}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Services Explicit List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-brand-red font-display text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">Catalogue de Services</span>
            <h2 className="text-4xl md:text-5xl font-serif italic">Une Offre <span className="text-brand-green">Complète</span> & Intégrée.</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-neutral-100 border border-neutral-100">
            {[
              { icon: <Store size={24} />, title: "Commerce Général", desc: "Distribution de produits de consommation." },
              { icon: <Truck size={24} />, title: "Import-Export", desc: "Logistique internationale Europe-Afrique." },
              { icon: <Car size={24} />, title: "Location de Voitures", desc: "Flotte premium pour particuliers et pros." },
              { icon: <HomeIcon size={24} />, title: "Immobilier", desc: "Vente, location et gestion foncière." },
              { icon: <Handshake size={24} />, title: "Prestations de Services", desc: "Solutions administratives sur-mesure." },
              { icon: <PawPrint size={24} />, title: "Élevage", desc: "Production bovine et porcine durable." },
              { icon: <Sprout size={24} />, title: "Agriculture", desc: "Cultures maraîchères et vivrières bio." },
              { icon: <GraduationCap size={24} />, title: "Formation Prof.", desc: "Transfert de compétences et savoir-faire." },
            ].map((service, i) => (
              <div key={i} className="bg-white p-10 flex flex-col gap-6 hover:bg-neutral-50 transition-colors group shadow-sm border border-neutral-100">
                <div className="text-brand-green group-hover:text-brand-red transition-colors group-hover:scale-110 duration-500 w-fit">
                  {service.icon}
                </div>
                <h4 className="text-lg font-serif italic flex items-center gap-2 text-brand-black">
                  {service.title}
                </h4>
                <p className="text-[11px] text-neutral-600 leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Content Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-neutral-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-square bg-neutral-100 p-px"
            >
              <div className="w-full h-full border border-neutral-200 p-8 flex items-center justify-center relative bg-white">
                <img
                  src="https://images.unsplash.com/photo-1542156822-6924d1a71ace?auto=format&fit=crop&q=80&w=1200"
                  alt="Corporate"
                  className="w-full h-full object-cover grayscale brightness-95"
                />
                <div className="absolute top-12 left-12 w-24 h-24 border-l-2 border-t-2 border-brand-green" />
                <div className="absolute bottom-12 right-12 w-24 h-24 border-r-2 border-b-2 border-brand-red" />
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col gap-10">
            <span className="text-brand-green font-display text-[11px] uppercase tracking-[0.5em] font-bold">L'Esprit du Groupe</span>
            <h2 className="text-4xl md:text-6xl font-serif italic leading-tight">
              Un Pont <span className="text-brand-red italic">Excellencia</span> entre les Continents.
            </h2>
            <p className="text-neutral-500 leading-relaxed text-lg">
              Le Modenais Groupe opère à la croisée des chemins entre l'Italie et le Cameroun. Notre mission est de catalyser le développement à travers des pôles d'expertise variés, de l'importation de prestige à la promotion immobilière.
            </p>
            <div className="grid grid-cols-2 gap-12 mt-4 pt-10 border-t border-neutral-100">
              <div className="flex flex-col gap-3">
                <span className="text-5xl font-serif italic text-brand-green">15+</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-bold">Ans d'Expertise</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-5xl font-serif italic text-brand-red">500+</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-bold">Projets Livrés</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-24">
          <div className="text-center max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-8">Pourquoi nous faire confiance ?</h2>
            <p className="text-neutral-600">L'alliance de la rigueur européenne et de l'agilité africaine pour des résultats concrets et durables.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 w-full">
            {[
              { icon: <Globe />, title: "International", desc: "Rayonnement mondial." },
              { icon: <ShieldCheck />, title: "Fiabilité", desc: "Engagement total." },
              { icon: <TrendingUp />, title: "Performance", desc: "Objectifs atteints." },
              { icon: <Users />, title: "Proximité", desc: "À votre écoute." },
            ].map((value, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-6 p-8 border border-neutral-100 hover:border-brand-green transition-colors group">
                <div className="w-16 h-16 rounded-full bg-neutral-50 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all duration-500">
                  {value.icon}
                </div>
                <h4 className="text-xl font-serif uppercase tracking-wider">{value.title}</h4>
                <p className="text-sm text-neutral-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
