import React from 'react';
import { Monitor, Code, Smartphone } from 'lucide-react';

// Interface manquante ajoutée
interface ServiceItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

const services: ServiceItem[] = [
  // ... vos données ...
  {
    title: "Développement Web",
    description: "Je maîtrise les langages HTML, CSS et JavaScript. J'utilise également des frameworks comme Bootstrap, React.js et TailwindCSS.",
    icon: Monitor
  },
  {
    title: "Conception UI/UX",
    description: "J'utilise des outils comme Figma pour créer des interfaces utilisateur intuitives. J'ai des bases en modélisation 3D et je maîtrise la suite Adobe.",
    icon: Code
  },
  {
    title: "Gestion de Projet",
    description: "J'ai de l'expérience avec des outils de gestion de projet tels que GitHub et Trello. Je suis familier avec la méthode agile.",
    icon: Smartphone
  }
];

const About1: React.FC = () => {
  return (
    // ✅ CORRECTION : Ajout de scroll-mt-32 pour laisser l'espace du Header lors du scroll
    <section id="about" className="py-40 px-6 bg-slate-900/30 relative scroll-mt-32">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">A propos</h2>
          <div className="w-20 h-1.5 bg-purple-500 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl bg-slate-800 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/5"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                <item.icon size={24} className="text-purple-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About1;