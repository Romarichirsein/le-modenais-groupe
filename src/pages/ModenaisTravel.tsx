import BranchPage from '../components/BranchPage';
import { SERVICE_BRANCHES } from '../constants';
import { FileCheck, Plane, BellRing, Sparkles } from 'lucide-react';

export default function ModenaisTravel() {
  const data = SERVICE_BRANCHES.find(b => b.id === 'travel')!;
  return (
    <BranchPage
      {...data}
      subtitle="Voyage & Logistique"
      extraContent={
        <div className="flex flex-col gap-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center mb-6 text-brand-green">
              <Sparkles size={32} />
            </div>
            <h3 className="text-4xl md:text-5xl font-serif italic mb-8">L'Art de Voyager entre l'Europe et l'Afrique</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              Le Modenais Groupe redéfinit la mobilité internationale en proposant des solutions intégrées qui éliminent les frontières logistiques et administratives. Nos équipes basées à Modène et Yaoundé assurent un suivi en temps réel.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {[
              { 
                t: "Assistance Visa", 
                icon: <FileCheck className="text-brand-green" size={32} />,
                d: "Un accompagnement administratif rigoureux pour vos demandes de visas Schengen et autres destinations. Nous optimisons vos dossiers pour maximiser les chances de succès.",
                features: ["Audit de dossier", "Prise de rendez-vous", "Traduction certifiée"]
              },
              { 
                t: "Fret Aérien & Logistique", 
                icon: <Plane className="text-brand-red" size={32} />,
                d: "Transport sécurisé de vos marchandises, colis personnels et achats industriels entre l'Italie et le Cameroun. Sourcing et groupage pour une efficacité maximale.",
                features: ["Port-à-porte", "Suivi en direct", "Dédouanement"]
              },
              { 
                t: "Conciergerie de Prestige", 
                icon: <BellRing className="text-white" size={32} />,
                d: "Services exclusifs pour vos séjours en Italie : réservation d'hôtels, location de voitures de luxe, interprétariat et accompagnement business personnalisé.",
                features: ["Accueil VIP", "Location auto luxe", "Guide business"]
              }
            ].map((s, i) => (
              <div key={i} className="p-12 bg-neutral-900 border border-white/5 flex flex-col group hover:bg-neutral-800 transition-colors duration-500">
                <div className="mb-8 p-4 bg-white/5 w-fit rounded-xl group-hover:scale-110 transition-transform">
                  {s.icon}
                </div>
                <h4 className="text-2xl font-serif italic mb-6">{s.t}</h4>
                <p className="text-sm text-white/50 leading-relaxed mb-8 flex-grow">{s.d}</p>
                <ul className="flex flex-col gap-3">
                  {s.features.map((f, fi) => (
                    <li key={fi} className="text-[10px] uppercase tracking-widest text-white/30 font-bold flex items-center gap-2">
                      <div className="w-1 h-1 bg-brand-green rounded-full" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}
