// import React from 'react';
// import ProjectCard from '../service/ProjectItem';

// const Project: React.FC = () => {
//     const projects = [
//         {
//             title: 'Application web de gestion de stock',
//             description: "Développement d'une application web pour la gestion de stock , incluant la gestion de catalogues de produits et le filtrage des données. Ce projet a également impliqué la conception d'une base de données SQL , ainsi que le développement d'une API REST en PHP.",
//             images: [
//                 '/photo/gestion_stock.png', 
//                 '/photo/form.png', 
//             ],
//             technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL', 'Figma', 'Angular'],
//         },
//         {
//             title: 'Site E-commerce WordPress',
//             description: 'Création et gestion de sites Web sous WordPress, incluant la gestion de catalogues de produits, le référencement SEO pour une visibilité accrue et le suivi des performances.',
//             images: [
//                 '/photo/site_sdpieces.png', 
//                 '/photo/boutique_sdpieces.png', 
//                 '/photo/propos_sdpieces.png',
//             ],
//             SiteLink: 'https://sdpieces.com',
//             technologies: ['WordPress', 'Figma'],
//         },
//         {
//             title: 'Easy 2 Drive',
//             description: 'Conception et développement d\'une plateforme web pour afficher les notes des passages de permis, incluant maquettage UI/UX (Figma), avec une base de donnés sql, integration d\'api avec la méthode CRUD, développement back-end et front-end, ainsi que l\'hébergement du site.',
//             images: [
//                 '/photo/eleve_easy.png',
//                 '/photo/chart_eleve.png',
//                 '/photo/admin_easy.png',
//                 '/photo/Performance_site_easy.png',
//             ],
//             githubLink: 'https://github.com/jorisbrusa/SAE401',
//             technologies: ['Figma', 'HTML', 'CSS', 'JavaScript', 'PHP', 'SQL', 'Angular'],
//         },
//         {
//             title: 'Site de Gestion de Notes',
//             description: 'Développement d\'un site complet pour la gestion de notes, incluant la modélisation et le développement frontend et backend, ainsi que le traitement et la sécurité des données utilisateur.',
//             images: [
//                 '/photo/gestion_eleve.png',
//                 '/photo/gestion_prof.png',
//                 '/photo/Note_eleve.png',
//             ],
//             technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
//         },
//     ];

//     return (
//         <section id="projects" className="py-16 px-4 md:px-8 lg:px-16 text-white">
//             <div className="max-w-260 mx-auto">
//                 <h2 className="text-[36px] md:text-[40px] font-bold mb-12 text-left text-white">
//                     Projets
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                     {projects.map((project, index) => (
//                         <ProjectCard
//                             key={index}
//                             title={project.title}
//                             description={project.description}
//                             images={project.images} 
//                             githubLink={project.githubLink}
//                             technologies={project.technologies}
//                             demoLink={project.SiteLink} 
//                             carouselIdPrefix={`project-${index}`}
//                         />
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Project;