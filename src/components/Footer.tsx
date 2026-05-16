import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-24">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col">
            <span className="text-2xl font-serif font-bold tracking-tight">
              LE MODENAIS
            </span>
            <span className="text-[10px] font-display uppercase tracking-[0.3em] font-medium text-brand-green">
              Groupe Excellence
            </span>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Votre partenaire privilégié pour l'excellence et le pont stratégique entre l'Afrique et l'Europe.
          </p>
          <div className="flex gap-4">
            <Facebook size={18} className="text-neutral-400 hover:text-white transition-colors cursor-pointer" />
            <Instagram size={18} className="text-neutral-400 hover:text-white transition-colors cursor-pointer" />
            <Twitter size={18} className="text-neutral-400 hover:text-white transition-colors cursor-pointer" />
            <Linkedin size={18} className="text-neutral-400 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-serif text-lg mb-8 tracking-wide">Navigation</h4>
          <ul className="flex flex-col gap-4 text-sm text-neutral-400">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="hover:text-brand-green transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Cameroun */}
        <div>
          <h4 className="font-serif text-lg mb-8 tracking-wide flex items-center gap-2">
            <div className="w-4 h-3 bg-brand-green rounded-sm" /> Cameroun
          </h4>
          <div className="flex flex-col gap-4 text-sm text-neutral-400">
            <div className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-brand-green" />
              <span>{CONTACT_INFO.cameroon.address}</span>
            </div>
            {CONTACT_INFO.cameroon.phones.map((phone) => (
              <div key={phone} className="flex gap-3 items-center">
                <Phone size={16} className="text-brand-green" />
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Italie */}
        <div>
          <h4 className="font-serif text-lg mb-8 tracking-wide flex items-center gap-2">
            <div className="w-4 h-3 bg-brand-red rounded-sm" /> Italie
          </h4>
          <div className="flex flex-col gap-4 text-sm text-neutral-400">
            <div className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-brand-red" />
              <span>{CONTACT_INFO.italy.address}</span>
            </div>
            {CONTACT_INFO.italy.phones.map((phone) => (
              <div key={phone} className="flex gap-3 items-center">
                <Phone size={16} className="text-brand-red" />
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </div>
            ))}
            <div className="flex gap-3 items-center mt-2 pt-4 border-t border-white/10">
              <Mail size={16} className="text-neutral-400" />
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-500">
        <span>© {new Date().getFullYear()} Le Modenais Groupe. Tous droits réservés.</span>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Légal</a>
          <a href="#" className="hover:text-white transition-colors">Vie Privée</a>
        </div>
      </div>
    </footer>
  );
}
