import React from 'react';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-slate-800 bg-background">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <span className="text-xl font-bold text-white mb-2">Joris Brusa</span>
          <p className="text-slate-500 text-sm">
            ©{currentYear} Joris Brusa. All rights reserved.
          </p>
        </div>

        <div className="flex items-center space-x-6">
          <a href="/public/joris_brusa_CV.pdf" 
          target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
            <FileText size={20} />
          </a>
          <a href="https://www.linkedin.com/in/joris-brusa-00376829b"
          target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
            <Linkedin size={20} />
          </a>
          <a href="https://github.com/jorisbrusa"
          target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
            <Github size={20} />
          </a>
          <a href="mailto:joris.brusa@gmail.com"
          target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer