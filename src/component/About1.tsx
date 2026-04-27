import React from 'react';
import { Brain, Database, BarChart3, Cpu } from 'lucide-react';

// Interface manquante ajoutée
interface ServiceItem {
  title: string;
  description: string;
  icon: React.ElementType;
}
/**
 * ! IMPORTANT : Ajout de l'interface ServiceItem pour la typescript
 */
const services: ServiceItem[] = [
  {
    title: "Analyse & Scraping",
    description: "Collecte automatisee de donnees web, nettoyage de datasets et structuration de pipelines d'extraction en Python pour produire des jeux exploitables.",
    icon: BarChart3
  },
  {
    title: "Architecture Backend / SQL",
    description: "Conception de schemas relationnels, optimisation de requetes SQL et mise en place d'API backend pour fiabiliser les flux applicatifs et data.",
    icon: Database
  },
  {
    title: "Machine Learning & Algorithmique",
    description: "Approche orientee modelisation, logique de graphes et experimentation sur des problemes d'optimisation afin de transformer la donnee en action.",
    icon: Brain
  }
];

const About1: React.FC = () => {
  return (
    // ✅ CORRECTION : Ajout de scroll-mt-32 pour laisser l'espace du Header lors du scroll
    <section id="about" className="py-32 px-6 bg-[#020617] relative scroll-mt-32">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Competences</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 hover:border-cyan-300/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(56,189,248,0.12)]"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-950/70 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-violet-500/15 transition-colors">
                <item.icon size={24} className="text-cyan-300 group-hover:text-violet-300 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-slate-300 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
          <Cpu size={14} className="text-cyan-300" />
          Competences web orientees Data & IA
        </div>
      </div>
    </section>
  );
};

export default About1;