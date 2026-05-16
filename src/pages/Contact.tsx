import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import Hero from '../components/Hero';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  return (
    <div className="bg-brand-white">
      <Hero
        title="Parlons de votre Prochain Projet."
        subtitle="Contactez-nous"
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=2000"
        height="h-[60vh]"
      />

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Info Side */}
          <div className="flex flex-col gap-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif mb-8">Nos Bureaux</h2>
              <p className="text-neutral-500 max-w-md leading-relaxed">
                Que vous soyez en Italie ou au Cameroun, nos experts sont à votre disposition pour vous accompagner dans vos démarches.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col gap-6 p-8 border border-neutral-100 bg-white">
                <div className="w-12 h-1 bg-brand-green" />
                <h3 className="font-serif text-2xl">Yaoundé</h3>
                <div className="flex flex-col gap-4 text-sm text-neutral-500">
                  <div className="flex gap-3">
                    <MapPin size={18} className="shrink-0 text-brand-green" />
                    <span>{CONTACT_INFO.cameroon.address}</span>
                  </div>
                  {CONTACT_INFO.cameroon.phones.map(p => (
                    <div key={p} className="flex gap-3">
                      <Phone size={18} className="text-brand-green" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6 p-8 border border-neutral-100 bg-white">
                <div className="w-12 h-1 bg-brand-red" />
                <h3 className="font-serif text-2xl">Modène</h3>
                <div className="flex flex-col gap-4 text-sm text-neutral-500">
                  <div className="flex gap-3">
                    <MapPin size={18} className="shrink-0 text-brand-red" />
                    <span>{CONTACT_INFO.italy.address}</span>
                  </div>
                  {CONTACT_INFO.italy.phones.map(p => (
                    <div key={p} className="flex gap-3">
                      <Phone size={18} className="text-brand-red" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8 pt-12 border-t border-neutral-100">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-neutral-900 flex items-center justify-center text-white">
                  <Mail size={24} />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block mb-1">Email</span>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-xl font-serif hover:text-brand-green transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-6 group"
              >
                <div className="w-16 h-16 rounded-full bg-brand-green flex items-center justify-center text-white transition-transform group-hover:scale-110">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block mb-1">WhatsApp</span>
                  <span className="text-xl font-serif">Discutez en direct</span>
                </div>
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-neutral-900 p-12 md:p-16 text-white relative">
            <div className="relative z-10">
              <h3 className="text-3xl font-serif mb-12">Envoyez-nous un message</h3>
              <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500">Nom Complet</label>
                    <input type="text" className="bg-transparent border-b border-white/20 py-2 focus:border-brand-green outline-none transition-colors" placeholder="Jean Dupont" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500">Email</label>
                    <input type="email" className="bg-transparent border-b border-white/20 py-2 focus:border-brand-green outline-none transition-colors" placeholder="jean@example.com" />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500">Sujet</label>
                  <select className="bg-transparent border-b border-white/20 py-2 focus:border-brand-green outline-none transition-colors appearance-none">
                    <option className="bg-neutral-900">Produits Italiens</option>
                    <option className="bg-neutral-900">Voyage & Logistique</option>
                    <option className="bg-neutral-900">Immobilier</option>
                    <option className="bg-neutral-900">Automobile</option>
                    <option className="bg-neutral-900">Autre</option>
                  </select>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-neutral-500">Message</label>
                  <textarea rows={4} className="bg-transparent border-b border-white/20 py-2 focus:border-brand-green outline-none transition-colors resize-none" placeholder="Comment pouvons-nous vous aider ?" />
                </div>

                <button className="mt-8 flex items-center justify-center gap-4 py-5 bg-brand-green text-white uppercase tracking-[0.3em] font-bold text-xs hover:bg-emerald-800 transition-all group">
                  Envoyer le Message
                  <Send size={16} className="transition-transform group-hover:translate-x-2" />
                </button>
              </form>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-green/10 blur-3xl rounded-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
