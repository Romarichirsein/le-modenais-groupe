import BranchPage from '../components/BranchPage';
import { SERVICE_BRANCHES } from '../constants';
import { Utensils, Sofa, Wine, Handshake } from 'lucide-react';

export default function ProduitsItaliens() {
  const baseData = SERVICE_BRANCHES.find(b => b.id === 'italy')!;
  
  const data = {
    ...baseData,
    details: [
      { label: 'Produits alimentaires fins', icon: <Utensils size={24} /> },
      { label: 'Design et mobilier', icon: <Sofa size={24} /> },
      { label: 'Vins et spiritueux', icon: <Wine size={24} /> },
      { label: 'Partenariats directs', icon: <Handshake size={24} /> },
    ]
  };

  return (
    <BranchPage
      {...data}
      subtitle="Import-Export"
      extraContent={
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-6">
            <h4 className="text-brand-green font-display text-xs uppercase tracking-widest font-bold">Patrimoine</h4>
            <h3 className="text-3xl font-serif">Le goût de l'Italie à Yaoundé.</h3>
            <p className="text-white/60 text-sm leading-relaxed">Nous sélectionnons avec une rigueur absolue les meilleurs produits de la région de Modène et de toute la péninsule.</p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Euro', 'PAVA', 'Gallo', 'Barilla', 'Lavazza', 'Ferrero'].map(p => (
              <div key={p} className="h-32 bg-white/5 flex items-center justify-center grayscale hover:grayscale-0 transition-all font-display font-black text-white/20 text-xl tracking-tighter">
                {p}
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}
