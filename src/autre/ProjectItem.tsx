// ProjectItem.tsx
import React from 'react';
import { Github, Link as LinkIcon } from 'lucide-react';



interface ProjectItemProps {
  title: string;
  description: string;
  images: string[];
  githubLink?: string;
  demoLink?: string;
  technologies: string[];
  carouselIdPrefix: string;
}

const ProjectItem: React.FC<ProjectItemProps> = ({
  title,
  description,
  images,
  githubLink,
  demoLink,
  technologies,
 
}) => {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
      {/* Image Container */}
      {images && images.length > 0 && (
        <div className="w-full h-48 bg-slate-700 flex items-center justify-center overflow-hidden">
          {/* Si vous avez un composant Carousel, décommentez la ligne suivante */}
          {/* <Carousel images={images} carouselIdPrefix={carouselIdPrefix} /> */}
          
          {/* Fallback: Afficher la première image si pas de Carousel */}
          <img 
            src={images[0]} 
            alt={title} 
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-2xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-slate-400 text-base mb-4 flex-grow">{description}</p>
        
        {/* Technologies */}
        <div className="flex items-center space-x-3 text-slate-400 text-2xl mb-4">
          {technologies.map((tech, index) => (
            <span key={index} title={tech} className="text-sm bg-slate-700 px-2 py-1 rounded">
              {tech}
            </span>
          ))}
        </div>
        
        {/* Links */}
        <div className="flex justify-between items-center mt-auto">
          {demoLink && (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-blue-400 hover:text-blue-300 transition-colors duration-200"
            >
              <LinkIcon className="mr-2" size={18} /> View Site
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-slate-400 hover:text-slate-300 transition-colors duration-200"
            >
              <Github className="mr-2" size={18} /> View Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectItem;