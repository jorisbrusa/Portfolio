// Project1.tsx
import React, { useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

// Interface pour les projets
interface ProjectItemType {
  id: number;
  title: string;
  description: string;
  details: string; // Texte complet du popup
  tech: string[];
  image: string; // Image principale
  images?: string[]; // (Optionnel) Liste d'images pour le carrousel
  link?: string;
  repo?: string;
}

// Données des projets
const projectsData: ProjectItemType[] = [
  {
    id: 1,
    title: "Projet personnel Data : Scraping & Dashboard Interactif",
    description: "Réalisation de deux projets pratiques combinant automatisation de la collecte de données et analyse décisionnelle. Le premier, orienté web scraping, visait à extraire automatiquement des informations produits depuis Cdiscount à l’aide de Playwright et Pandas. Le second portait sur l’exploitation d’un large jeu de données (180 000 lignes) pour concevoir des tableaux de bord interactifs et des indicateurs de performance commerciale.",
    details: `Détails du projet :

Extraction automatisée (Cdiscount) : développement d’un scraper Python basé sur Playwright pour collecter des données produits (titres, prix, liens) sur le catalogue “PC Portables”. Le script gère la navigation dynamique, les protections anti-bot et exporte les résultats au format Excel à l’aide de Pandas.

Analyse de données à grande échelle (Supply Chain DataCo) : traitement et visualisation d’un ensemble de 180 000 transactions afin d’identifier des leviers de rentabilité et d’optimiser la chaîne logistique. Création d’indicateurs clés (marge, remises, délais) et d’un dashboard interactif intégrant des scripts Google Apps Script et Matplotlib.

Résultats & Compétences développées :
Automatisation Web et extraction de données massives.
Nettoyage, transformation et visualisation de données avec Pandas et Matplotlib.
Création de tableaux de bord décisionnels et exportation multi-format (Excel, graphique interactif).
Compréhension du cycle complet de la donnée : collecte, préparation, analyse et restitution.
Technologies : Python, Playwright, Pandas, Matplotlib, Google Apps Script, SQL, Excel/Openpyxl`,
    tech: ['Google Sheets', 'Google Apps Script', 'Python', 'Pandas',  'Web Scraping', 'Excel'],
    image: "/photo/Data_analyse.png",
    images: ["/photo/Data_analyse.png", "/photo/Données_Sources.png"], 
    repo: "https://github.com/jorisbrusa/ProjetWebScraping.git",
    link: "/public/DATA_ANALYSIS_Final.xlsx"
  },
  {
    id: 2,
    title: "Site formation en ligne TrainU",
    description: "Développement d'une application web de formation en ligne (TrainU), incluant la gestion des parcours pédagogiques, le suivi des émargements et la génération automatisée de certificats au format PDF. Ce projet a impliqué la conception d'une base de données MySQL, ainsi que le développement d'une API REST sécurisée avec Spring Boot (Java) et une interface utilisateur dynamique sous React.",
    details: `Description du projet
    Le projet consiste en le développement d’une plateforme E-learning (LMS) full‑stack permettant de gérer l’ensemble du cycle de formation, depuis l’inscription jusqu’à la certification des apprenants. L’application propose une interface intuitive pour consulter un catalogue de cours, s’inscrire via un tunnel de paiement sécurisé et suivre en détail la progression pédagogique de chaque utilisateur. Le système automatise par ailleurs des processus administratifs clés, comme le suivi des émargements et la validation des acquis, grâce à la génération dynamique de certificats officiels au format PDF.
    
    Problèmes rencontrés
    Plusieurs défis techniques et fonctionnels ont émergé, notamment la gestion cohérente des relations entre utilisateurs, formations et documents administratifs dans une base SQL complexe. La mise en place d’un tunnel de paiement sécurisé et la définition de règles d’accès précises selon les rôles (apprenant, administrateur, formateur) ont également représenté des points sensibles, tant en termes de sécurité que d’ergonomie.
    
    Solutions apportées
    Pour structurer l’ensemble des données, une base SQL relationnelle a été modélisée et conçue de façon à garantir l’intégrité des informations entre comptes utilisateurs, parcours de formation et documents générés. Sur le plan technique, une architecture découpée a été mise en œuvre avec un frontend réactif en React communiquant via une API REST robuste développée sous Spring Boot, complétée par un moteur de génération de certificats capable de transformer des données dynamiques en fichiers PDF téléchargeables.
    
    Sécurité, paiement et interopérabilité
    La sécurisation des transactions financières a été assurée par l’intégration de l’API Stripe, permettant un tunnel de paiement fiable et conforme aux bonnes pratiques. La gestion fine des droits d’accès a été mise en place au niveau de l’API pour contrôler les actions possibles selon les profils, tandis que la combinaison de Java (Spring Boot) pour la logique métier complexe et de PHP pour certains services de données a apporté une vraie polyvalence et une interopérabilité entre services.
    
    Résultats et apports
    La plateforme obtenue permet une gestion fluide des formations, une expérience utilisateur claire pour les apprenants et un gain de temps significatif pour l’administration grâce à l’automatisation des tâches répétitives. Ce projet a permis d’acquérir une expérience complète en développement full‑stack, en conception de bases de données, en intégration de services de paiement sécurisés et en mise en place d’une architecture moderne orientée services.`,
    tech: ['HTML', 'tailwindcss', 'JavaScript', 'React', 'Spring Boot', 'Java', 'SQL'],
    image: "/photo/Trainuacc.png",
    images: ["/photo/Trainuacc.png", "/photo/Trainu_Formation.png"],
    repo: "https://github.com/Markus-Otto/SAE501",
    link: "https://trainu.alwaysdata.net/"
  },
  {
    id: 3,
    title: "App Gestion de Stock SDPieces",
    description: "Développement d'une application web pour la gestion de stock, incluant la gestion de catalogues de produits et le filtrage des données. Ce projet a également impliqué la conception d'une base de données SQL , ainsi que le développement d'une API REST en PHP.",
    details: `Description du projet
    L’application s’appuie sur une base de données MySQL conçue spécifiquement pour structurer les produits, fournisseurs, catégories et marques, afin d’assurer une bonne intégrité des données.​
    Une API REST en PHP a été développée pour gérer toutes les opérations CRUD (ajout, modification, suppression, listing) sur les produits, consommée par un frontend Angular.​
    
    Problèmes rencontrés
    Plusieurs difficultés sont apparues, notamment la gestion cohérente des quantités (totale, disponible, réservée, à venir) et la prévention des incohérences lors de la saisie.​
    Il a aussi fallu traiter les limites de l’ancienne organisation (erreurs de saisie, doublons, absence de traçabilité, recherches compliquées) tout en gardant une interface simple pour des utilisateurs non techniques.​
    
    Solutions apportées
    Pour sécuriser les données, des formulaires réactifs avec des règles de validation (valeurs minimales, maximums liés à la quantité totale, champs obligatoires) ont été mis en place côté frontend.​
    Côté backend, l’utilisation de requêtes préparées et de contrôles de champs requis permet de fiabiliser les échanges avec la base SQL et de réduire les erreurs.​
    
    Résultats et apports
    Le résultat est un tableau d’inventaire clair, filtrable en temps réel, avec formulaire d’ajout/modification, export CSV et gestion des images produits, rendant la gestion de stock plus rapide et plus fiable.​
    Ce projet a permis de couvrir tout le cycle de développement : analyse du besoin métier, conception de la base de données, développement de l’API REST, intégration frontend et phase de tests avec Postman et MySQL Workbench.`,
    tech: ["HTML5", "CSS3", 'JavaScript', 'PHP', 'SQL', 'Figma', "Angular"],
    image: "/photo/gestion_stock.png",
    images: ["/photo/gestion_stock.png", "/photo/form.png"],
  },
  {
    id: 4,
    title: "Site E-commerce SDPieces",
    description: "Création et gestion de sites Web sous WordPress, incluant la gestion de catalogues de produits, le référencement SEO pour une visibilité accrue et le suivi des performances.",
    details: `Description du projet
    Le travail a consisté à analyser les besoins, choisir un thème WordPress approprié, créer les différentes pages du site et configurer une boutique via WooCommerce pour gérer les produits.​
    Des plugins spécifiques ont été intégrés, notamment pour les formulaires (Fluent Forms) et les contenus médias, afin de répondre aux exigences fonctionnelles du site.​
    
    SEO et performances
    Le référencement SEO a été optimisé à l’aide d’un plugin dédié, afin d’améliorer la visibilité du site sur les moteurs de recherche et d’attirer plus de clients potentiels.​
    Un suivi analytique du trafic et des performances a été mis en place pour mesurer l’audience, identifier les pages les plus visitées et ajuster la stratégie si nécessaire.​
    
    Problèmes et solutions
    Le principal problème rencontré concernait le manque de connaissances initiales sur WordPress et certains plugins, ce qui a nécessité de nombreuses recherches et phases de test.​
    Ces difficultés ont été surmontées en s’appuyant sur la documentation, des ressources en ligne et une démarche itérative (tests, corrections, optimisations) jusqu’à obtenir un site stable et fonctionnel.`,
    tech: ["WordPress", "Figma", "SEO"],
    image: "/photo/site_sdpieces.png",
    images: ["/photo/site_sdpieces.png", "/photo/boutique_sdpieces.png", "/photo/propos_sdpieces.png"],
    link: "https://sdpieces.com"
  },
  {
    id: 5,
    title: "Site gestion note Easy 2 Drive",
    description: "Conception et développement d'une plateforme web pour afficher les notes des passages de permis, incluant maquettage UI/UX (Figma), avec une base de donnés sql, integration d'api avec la méthode CRUD, développement back-end et front-end, ainsi que l'hébergement du site.",
    details: `Description du projet
    La plateforme comprend une partie élève (consultation des notes, statistiques, avis) et une partie administrateur (gestion des élèves, des examens et des avis), avec un design défini via un maquettage UI/UX complet sur Figma et une charte graphique précise.​
    Une base de données SQL a été modélisée (MCD puis modèle physique) pour gérer les élèves, examens de code, simulations, avis et auto-écoles, et est exploitée via une API avec opérations CRUD.​
    
    Développement technique
    Le front-end a été développé à partir des maquettes Figma pour proposer une interface responsive, incluant tableaux de notes, graphiques de moyennes et formulaires pour laisser un avis.​
    Le back-end expose des routes permettant de récupérer les notes d’un élève, gérer les élèves et leurs examens, puis renvoie les données en JSON consommées par le front, le tout étant finalement hébergé en ligne pour un accès réel.​
    
    Problèmes et solutions
    Parmi les difficultés, il a fallu organiser clairement les rôles (élève/admin), structurer correctement la base de données et assurer la cohérence des données entre les différentes tables (élèves, examens, avis).​
    Ces problèmes ont été résolus par une modélisation rigoureuse (MCD, MPD), une API bien structurée avec filtres par identifiant d’élève et des tests réguliers des routes et de l’affichage des données sur l’interface.`,
    tech: ["Figma", "HTML", "CSS", "JavaScript", "Angular", "PHP", "SQL"],
    image: "/photo/AccEasy.png",
    images: ["/photo/AccEasy.png", "/photo/eleve_easy.png", "/photo/admin_easy.png"],
    repo: "https://github.com/jorisbrusa/SAE401"
  },
];

const Project1: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItemType | null>(null);
  
  // États pour le carrousel
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Fonction pour ouvrir un projet (reset index)
  const handleOpenProject = (project: ProjectItemType) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setIsFullScreen(false);
  };

  const currentImages = selectedProject 
    ? (selectedProject.images && selectedProject.images.length > 0 ? selectedProject.images : [selectedProject.image])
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
    <section id="projects" className="py-28 px-6 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projets</h2>
          <div className="w-20 h-1.5 bg-purple-500 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div 
              key={project.id} 
              className="group bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-slate-600 transition-all duration-300 flex flex-col"
            >
              {/* Image Thumbnail Clickable */}
              <div 
                className="relative h-48 overflow-hidden cursor-pointer"
                onClick={() => handleOpenProject(project)}
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white bg-purple-600 px-4 py-2 rounded-full text-sm font-medium">
                    Voir détails
                  </span>
                </div>
              </div>

              {/* Content Summary (Avec Tech et Liens) */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-500 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-purple-500 transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-purple-500 transition-colors">
                        <Github size={20} />
                      </a>
                    )}
                  </div>
                </div>
                
                {/* MODIFICATION ICI : Suppression de line-clamp-3 pour afficher tout le texte */}
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t) => (
                    <span 
                      key={t} 
                      className="text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- POPUP / MODAL PRINCIPAL --- */}
      {selectedProject && !isFullScreen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-slate-800 w-full max-w-6xl rounded-2xl border border-slate-700 shadow-2xl relative flex flex-col md:flex-row overflow-hidden max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Colonne Gauche : Carrousel Images */}
            <div className="w-full md:w-1/2 bg-slate-900 relative flex items-center justify-center bg-black/20 h-64 md:h-auto border-b md:border-b-0 md:border-r border-slate-700">
              
              {currentImages.length > 0 && (
                 <img 
                 src={currentImages[currentImageIndex]} 
                 alt={`Slide ${currentImageIndex}`} 
                 className="w-full h-full object-contain max-h-[50vh] md:max-h-full"
               />
              )}

              {/* Bouton Voir en grand */}
              <button 
                onClick={() => setIsFullScreen(true)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-purple-600 text-white rounded-full transition-colors backdrop-blur-md"
                title="Voir en plein écran"
              >
                <Maximize2 size={20} />
              </button>

              {/* Contrôles Carrousel */}
              {currentImages.length > 1 && (
                <>
                  <button 
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-purple-600 text-white rounded-full transition-colors"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-purple-600 text-white rounded-full transition-colors"
                  >
                    <ChevronRight size={24} />
                  </button>
                  {/* Indicateurs */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {currentImages.map((_, idx) => (
                      <div 
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-purple-500 w-4' : 'bg-slate-500'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Colonne Droite : Titre et Texte UNIQUEMENT */}
            <div className="w-full md:w-1/2 p-8 overflow-y-auto flex flex-col max-h-[50vh] md:max-h-[80vh]">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white border-l-4 border-purple-500 pl-4">
                  {selectedProject.title}
                </h3>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X size={28} />
                </button>
              </div>

              <div className="text-slate-300 text-lg leading-relaxed space-y-4 text-justify">
                 <p className="whitespace-pre-line">
                   {selectedProject.details}
                 </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL PLEIN ÉCRAN (IMAGE SEULE) --- */}
      {selectedProject && isFullScreen && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setIsFullScreen(false)}
        >
          {/* MODIFICATION ICI : Bouton visible avec fond noir et z-index élevé */}
          <button 
            className="absolute top-6 right-6 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-purple-600 transition-colors"
            onClick={() => setIsFullScreen(false)}
          >
             <X size={40} />
          </button>

          <div className="relative w-full h-full flex items-center justify-center p-4">
             <img 
                src={currentImages[currentImageIndex]} 
                alt="Full screen" 
                className="max-w-full max-h-full object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()} 
             />

             {currentImages.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handlePrev(e); }}
                    className="absolute left-4 md:left-10 p-4 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all"
                  >
                    <ChevronLeft size={48} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleNext(e); }}
                    className="absolute right-4 md:right-10 p-4 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all"
                  >
                    <ChevronRight size={48} />
                  </button>
                </>
             )}
          </div>
        </div>
      )}

    </section>
  );
};

export default Project1;