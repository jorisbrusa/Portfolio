// WorkItem.tsx
import React, { useState } from 'react';
import { Plus, Minus, MapPin, Link as LinkIcon } from 'lucide-react'; 

interface Work {
  title: string;
  projet: string;
  dates: string;
  location?: string; 
  url?: string; 
  description: string[];
  technologies?: string[]; 
}

const WorkItem: React.FC<Work> = ({
  title,
  projet,
  dates,
  location,
  url,
  description,
  technologies,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4 rounded-lg overflow-hidden border border-slate-700">
      <button
        className="w-full text-left p-6 flex justify-between items-center text-white transition-colors duration-300 bg-slate-800 hover:bg-purple-600"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex-1 pr-4"> 
          <h3 className="text-xl font-semibold">{title} | {projet}</h3>
        </div>
        <div className="flex items-center">
          <span className="text-lg mr-4 font-medium">{dates}</span>
          {isOpen ? 
            <Minus className="text-white transform transition-transform duration-300 rotate-0" /> 
            : 
            <Plus className="text-white transform transition-transform duration-300 rotate-90" />
          }
        </div>
      </button>

      <div
        className={`
          overflow-hidden transition-all duration-1000 ease-in-out
          ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <div className="p-6 bg-slate-800 text-slate-300">
          <div className="mb-4">
            {location && (
              <p className="flex items-center text-sm mb-1">
                <MapPin className="mr-2 text-blue-400" /> {location}
              </p>
            )}
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm text-blue-400 hover:underline">
                <LinkIcon className="mr-2" /> {url.replace(/^(https?:\/\/)?(www\.)?/, '')} 
              </a>
            )}
          </div>

          <ul className="list-disc list-inside space-y-2 mb-6">
            {description.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-slate-700 text-slate-200 text-sm rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkItem;