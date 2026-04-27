import React, { useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight, Maximize2, X, Brain, Database, Cpu } from 'lucide-react';

interface ProjectItemType {
  id: number;
  title: string;
  description: string;
  details: string;
  tech: string[];
  image: string;
  images?: string[];
  link?: string;
  repo?: string;
  icon: React.ElementType;
}

const projectsData: ProjectItemType[] = [
  {
    id: 1,
    title: 'Visite Virtuelle Unity 360 - Optimisation Dijkstra',
    description:
      "Projet Unity 360 realise pour proposer une visite immersive de l'IUT, avec un GPS intelligent base sur Dijkstra pour calculer le chemin le plus court.",
    details: `Pourquoi ce projet :
- Concevoir une visite virtuelle autonome pour les futurs etudiants et leurs parents.
- Repondre a une problematique de guidage dans un environnement 360 avec plusieurs hotspots.

Difficultes rencontrees :
- Gerer la coherence camera/hotspots pendant les transitions entre salles.
- Faire fonctionner un GPS automatique avec des calculs en arriere-plan sans casser la fluidite.
- Ajuster les objets 3D et les points d'interaction selon les zones de la visite.

Resultats obtenus :
- Visite Unity 360 operationnelle avec navigation immersive type Street View.
- Itineraires calcules par Dijkstra entre les points d'interet.
- Base de travail solide pour ajouter un backoffice et enrichir les contenus.`,
    tech: ['Unity', 'C#', 'Dijkstra', 'Hotspots 360', 'Graphes'],
    image: '/photo/iut-visite.png',
    images: ['/photo/iut-visite.png', '/photo/iut_gps.png'],
    icon: Brain,
  },
  {
    id: 2,
    title: 'Scraping Python & Dashboard 180k lignes',
    description:
      'Pipeline Python de scraping puis analyse sur 180 000 lignes pour produire des indicateurs metier, avec restitution dashboard orientee prise de decision.',
    details: `Pourquoi ce projet :
- Mettre en pratique un cycle data complet : collecte, preparation, analyse, visualisation.
- Travailler sur une volumetrie reelle (180 000 lignes) pour monter en competence.

Difficultes rencontrees :
- Stabiliser la collecte web sur des pages dynamiques.
- Nettoyer et harmoniser un dataset volumineux avec des donnees heterogenes.
- Construire des indicateurs utiles sans surcharger le dashboard.

Resultats obtenus :
- Pipeline Python fiable (Playwright + Pandas) et reutilisable.
- Dashboard d'aide a la decision avec indicateurs de marge, remises et delais.
- Gain concret sur la lisibilite des donnees et la restitution metier.`,
    tech: ['Python', 'Playwright', 'Pandas', 'SQL', 'Matplotlib', 'Dashboard'],
    image: '/photo/Data_analyse.png',
    images: ['/photo/Data_analyse.png', '/photo/Données_Sources.png'],
    repo: 'https://github.com/jorisbrusa/ProjetWebScraping.git',
    link: '/public/DATA_ANALYSIS_Final.xlsx',
    icon: Database,
  },
  {
    id: 3,
    title: 'TrainU - Projet web realise en cours',
    description:
      'Projet de cours full stack : plateforme de gestion de sessions de formation avec front React, backend Spring Boot, base SQL et API de paiement.',
    details: `Pourquoi ce projet :
- Repondre au besoin de gestion complete d'une plateforme de formation (inscription, sessions, emargement, paiement).
- Mettre en place une architecture full stack solide dans un cadre pedagogique.

Difficultes rencontrees :
- Coordonner le travail en equipe sur plusieurs sprints et domaines (maquette, front, back, data).
- Securiser l'API et fiabiliser les flux de paiement.
- Gerer certaines fonctionnalites inachevees dans les delais imposes.

Resultats obtenus :
- Application web fonctionnelle avec parcours utilisateur complet.
- API connectee au front et base SQL correctement structuree.
- Projet mene avec respect des sprints et bonne dynamique d'equipe.`,
    tech: ['React', 'Spring Boot', 'Java', 'MySQL', 'REST API'],
    image: '/photo/Trainuacc.png',
    images: ['/photo/Trainuacc.png', '/photo/Trainu_Formation.png'],
    repo: 'https://github.com/Markus-Otto/SAE501',
    link: 'https://trainu.alwaysdata.net/',
    icon: Cpu,
  },
  {
    id: 4,
    title: 'SDPieces - Gestion de Stock SQL',
    description:
      "Projet web de stage centre sur la gestion de stock : structuration SQL, API REST PHP et interface de suivi des donnees produits.",
    details: `Pourquoi ce projet :
- Repondre a un besoin concret d'entreprise pour mieux piloter les stocks.
- Remplacer des pratiques manuelles par une application web structuree.

Difficultes rencontrees :
- Garantir la coherence des quantites (totale, disponible, reservee, a venir).
- Limiter les erreurs de saisie et les incoherences entre tables.
- Concevoir une interface simple pour des utilisateurs non techniques.

Resultats obtenus :
- Application de gestion de stock plus fiable et plus rapide a utiliser.
- Base SQL mieux organisee et API REST exploitable pour les operations CRUD.
- Meilleure tracabilite des donnees et gain d'efficacite au quotidien.`,
    tech: ['SQL', 'PHP API', 'Angular', 'Data Validation'],
    image: '/photo/gestion_stock.png',
    images: ['/photo/gestion_stock.png', '/photo/form.png'],
    icon: Database,
  },
];

const Project1: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItemType | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleOpenProject = (project: ProjectItemType) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setIsFullScreen(false);
  };

  const currentImages = selectedProject
    ? selectedProject.images && selectedProject.images.length > 0
      ? selectedProject.images
      : [selectedProject.image]
    : [];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % currentImages.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? currentImages.length - 1 : prev - 1));
  };

  return (
    <section id="projects" className="py-28 px-6 bg-[#020617]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projets</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group bg-slate-900/70 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-300/30 transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.12)] flex flex-col"
            >
              <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => handleOpenProject(project)}>
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-2 rounded-full text-sm font-medium">
                    Voir details
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="inline-flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cyan-200 bg-cyan-400/10 border border-cyan-300/20 rounded-full px-3 py-1 mb-3">
                  <project.icon size={14} />
                  Projet Tech
                </div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">{project.title}</h3>
                  <div className="flex gap-2">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-cyan-200 transition-colors">
                        <ExternalLink size={18} />
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-cyan-200 transition-colors">
                        <Github size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-mono text-cyan-200 bg-cyan-400/10 px-2 py-1 rounded border border-cyan-300/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && !isFullScreen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
          <div className="bg-slate-900 w-full max-w-6xl rounded-2xl border border-white/10 shadow-2xl relative flex flex-col md:flex-row overflow-hidden max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <div className="w-full md:w-1/2 bg-slate-950 relative flex items-center justify-center h-64 md:h-auto border-b md:border-b-0 md:border-r border-white/10">
              {currentImages.length > 0 && <img src={currentImages[currentImageIndex]} alt={`Slide ${currentImageIndex}`} className="w-full h-full object-contain max-h-[50vh] md:max-h-full" />}
              <button onClick={() => setIsFullScreen(true)} className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-cyan-500 text-white rounded-full transition-colors" title="Voir en plein ecran">
                <Maximize2 size={20} />
              </button>
              {currentImages.length > 1 && (
                <>
                  <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-cyan-500 text-white rounded-full transition-colors">
                    <ChevronLeft size={24} />
                  </button>
                  <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-cyan-500 text-white rounded-full transition-colors">
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>
            <div className="w-full md:w-1/2 p-8 overflow-y-auto flex flex-col max-h-[50vh] md:max-h-[80vh]">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white border-l-4 border-cyan-400 pl-4">{selectedProject.title}</h3>
                <button onClick={() => setSelectedProject(null)} className="text-slate-400 hover:text-white transition-colors">
                  <X size={28} />
                </button>
              </div>
              <div className="text-slate-300 text-lg leading-relaxed">
                <p className="whitespace-pre-line">{selectedProject.details}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedProject && isFullScreen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-xl" onClick={() => setIsFullScreen(false)}>
          <button className="absolute top-6 right-6 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-cyan-500 transition-colors" onClick={() => setIsFullScreen(false)}>
            <X size={40} />
          </button>
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <img src={currentImages[currentImageIndex]} alt="Full screen" className="max-w-full max-h-full object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
          </div>
        </div>
      )}
    </section>
  );
};

export default Project1;