import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex flex-col">
            <h1 className={`text-2xl font-bold tracking-tighter uppercase italic ${isScrolled ? 'text-brand-black' : 'text-brand-black'}`}>
              LE<span className="text-brand-green">MODENAIS</span> <span className="font-light">GROUPE</span>
            </h1>
            <span className={`text-[9px] tracking-[0.3em] uppercase opacity-60 font-medium ${isScrolled ? 'text-brand-black' : 'text-brand-black'}`}>
              L'Excellence entre l'Italie & l'Afrique
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`text-[11px] font-bold uppercase tracking-widest transition-all relative pb-1 ${
                location.pathname === item.href ? 'text-brand-black border-b-2 border-brand-red' : 'text-brand-black opacity-40 hover:opacity-100'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
            className="bg-brand-black text-white text-[10px] uppercase tracking-widest px-6 py-3 font-bold hover:bg-brand-red transition-colors"
          >
            Nos Réalisations
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-neutral-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl lg:hidden p-8 flex flex-col gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-xl font-serif font-medium ${
                  location.pathname === item.href ? 'text-brand-green' : 'text-neutral-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-6 border-t flex flex-col gap-4">
              <a href="tel:+237677467766" className="flex items-center gap-2 text-sm">
                <Globe size={16} className="text-brand-green" />
                Cameroun: +237 677 46 77 66
              </a>
              <a href="tel:+393296598964" className="flex items-center gap-2 text-sm">
                <Globe size={16} className="text-brand-red" />
                Italie: +39 329 659 8964
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
