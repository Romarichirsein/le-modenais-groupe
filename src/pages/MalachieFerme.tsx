import BranchPage from '../components/BranchPage';
import { SERVICE_BRANCHES } from '../constants';

export default function MalachieFerme() {
  const data = SERVICE_BRANCHES.find(b => b.id === 'ferme')!;
  return (
    <BranchPage
      {...data}
      subtitle="Agro-Pastoral"
      extraContent={
        <div className="flex flex-col items-center gap-16">
          <div className="max-w-3xl text-center">
            <h3 className="text-4xl font-serif mb-8">Cultiver le Futur pour Nourrir l'Excellence.</h3>
            <p className="text-white/60 text-lg leading-relaxed italic">Située au cœur des terres fertiles du Cameroun, La Ferme de Malachie intègre des process de production modernes pour assurer une qualité biologique supérieure.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 w-full">
            {[
              { t: "Élevage Porcin", i: "https://images.unsplash.com/photo-1544225016-8c43fb1849f1?q=80&w=600" },
              { t: "Cultures Vivrières", i: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=600" },
              { t: "Transformation", i: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=600" },
              { t: "Circuit Court", i: "https://images.unsplash.com/photo-1488459718432-069418d02282?q=80&w=600" }
            ].map((p, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <div className="aspect-square bg-neutral-800 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                  <img src={p.i} alt={p.t} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xl font-serif tracking-wide">{p.t}</h4>
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}
