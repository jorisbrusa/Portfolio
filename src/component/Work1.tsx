// Work1.tsx
import React, { useState } from 'react';
import { ChevronUp, MapPin } from 'lucide-react';

// Interface pour les expériences
interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: "SDPieces",
    role: "Stage - Full stack | App web gestion de stock",
    period: "AVRIL-JUIN 2025",
    location: "Saint-Soupplets - 77165",
    description: [
      "Création d'une application web de gestion de stock.",
      "Gestion de catalogues de produits et filtrage des données.",
      "Conception et modélisation de la base de données SQL.",
      "Développement d'une API REST en PHP."
    ],
    tech: ["HTML", "CSS", "TypeScript", "PHP", "SQL", "Frontend", "Backend"]
  },
  {
    id: 2,
    company: "SDPieces",
    role: "Stage - Développeur web | Site Web",
    period: "JUIN-JUIL 2024",
    location: "Saint-Soupplets - 77165",
    description: [
      'Création de sites E-commerce sur WordPress.',
        'Gestion de catalogues de produits.',
        'Référencement SEO pour une visibilité accrue.',
        'Suivi et analyse des performances.',
    ],
    tech: ["WordPress", "CSS", 'SEO', 'E-commerce']
  },
  {
    id: 3,
    company: "Eiffage",
    role: "Stage d'observation | Technicien",
    period: "Jan 2019",
    location: "Courbevoie - 92400",
    description: [
        'Découverte du monde professionnel.',
        'Introduction aux responsabilités professionnelles.',
        'Travail en équipe.',
        'Initiation aux outils professionnels.',    ],
    tech: ['Observation', 'Travail d\'équipe']
  }
];

const Work1: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleOpen = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="experience" className="py-36 px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Expérience</h2>
          <div className="w-20 h-1.5 bg-purple-500 rounded-full"></div>
        </div>

        <div className="space-y-6 relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-slate-800 hidden md:block" />

          {experiences.map((exp) => {
            const isOpen = openId === exp.id;
            return (
              <div 
                key={exp.id} 
                className="relative pl-0 md:pl-12 transition-all duration-300"
              >
                {/* Timeline Dot */}
                <div 
                  className={`
                    absolute left-3 top-8 w-4 h-4 rounded-full border-4 border-slate-900 z-10 transition-colors duration-300 hidden md:block
                    ${isOpen ? 'bg-purple-500 scale-125' : 'bg-slate-700'}
                  `}
                />

                <div 
                  className={`
                    rounded-2xl overflow-hidden border transition-all duration-300
                    ${isOpen 
                      ? 'bg-slate-800 border-purple-500/30 shadow-lg shadow-purple-500/5' 
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'}
                  `}
                >
                  {/* Header (Always Visible) */}
                  <button 
                    onClick={() => toggleOpen(exp.id)}
                    className="w-full text-left px-6 py-6 flex items-center justify-between group focus:outline-none"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 flex-1">
                      <h3 className={`text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-purple-500' : 'text-white group-hover:text-purple-500'}`}>
                        {exp.company}
                      </h3>
                      <span className="hidden md:block text-slate-600">|</span>
                      <span className="text-slate-300 font-medium">{exp.role}</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold tracking-wider text-white uppercase bg-primary px-3 py-1 rounded-full whitespace-nowrap">
                        {exp.period}
                      </span>
                      <ChevronUp 
                        className={`text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-purple-500' : ''}`} 
                      />
                    </div>
                  </button>

                  {/* Content (Collapsible) */}
                  <div 
                    className={`
                      px-6 overflow-hidden transition-all duration-500 ease-in-out
                      ${isOpen ? 'max-h-[500px] opacity-100 pb-6' : 'max-h-0 opacity-0'}
                    `}
                  >
                    <div className="pt-2 border-t border-slate-700/50">
                      <div className="flex items-center gap-2 text-sm text-slate-400 mb-4 mt-4">
                        <MapPin size={14} className="text-purple-500" />
                        {exp.location}
                      </div>

                      <ul className="space-y-2 mb-6">
                        {exp.description.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 ">
                        {exp.tech.map((tech) => (
                          <span 
                            key={tech} 
                            className="text-xs font-medium px-3 py-1 rounded-md bg-primary text-white border border-slate-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Work1;