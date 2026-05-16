import BranchPage from '../components/BranchPage';
import { SERVICE_BRANCHES } from '../constants';

export default function MalachieAuto() {
  const data = SERVICE_BRANCHES.find(b => b.id === 'auto')!;
  return (
    <BranchPage
      {...data}
      subtitle="Automobile & Maintenance"
      extraContent={
        <div className="flex flex-col gap-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-4xl font-serif mb-8">Importation Européenne.</h3>
              <p className="text-white/60 leading-relaxed mb-8">Nous importons directement des véhicules d'occasion certifiés et des pièces détachées d'origine depuis l'Italie et l'Europe pour garantir la longévité de votre parc automobile.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-white/5 border border-white/10 text-center">
                  <span className="text-brand-green text-2xl font-serif block mb-2">100%</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40">Origine Europe</span>
                </div>
                <div className="p-6 bg-white/5 border border-white/10 text-center">
                  <span className="text-brand-red text-2xl font-serif block mb-2">Garantie</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40">6 à 12 mois</span>
                </div>
              </div>
            </div>
            <div className="aspect-square bg-neutral-800 order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200"
                alt="Luxury Car"
                className="w-full h-full object-cover grayscale-[30%]"
              />
            </div>
          </div>
        </div>
      }
    />
  );
}
