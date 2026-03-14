import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
// Suppression de useLocation, car il n'est plus utilisé dans ce composant.
import { NavLink } from 'react-router-dom'; 

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // La variable 'location' est maintenant supprimée, ce qui résout l'avertissement.

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ⚠️ L'ENTIER `useEffect` qui gérait le défilement par route a été supprimé ici.
  // La logique est maintenant uniquement dans App.tsx.

  const navLinks = [
    // Rétablissement des chemins d'URL pour la navigation par route
    { name: 'A propos', to: '/About1' },
    { name: 'Expérience', to: '/work1' },
    { name: 'Projets', to: '/project1' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center mt-8 px-4">
      <div 
        className={`
          flex flex-row items-center justify-between px-6 py-3 rounded-full 
          transition-all duration-300 max-w-2xl w-full
          ${
            isScrolled 
              ? 'bg-surface/80 backdrop-blur-md border border-slate-800 shadow-lg' 
              // ✅ CORRECTION DE VISIBILITÉ : Le Header est toujours visible (bg-surface/80)
              : 'bg-surface/80 backdrop-blur-md border border-slate-800' 
          }
        `}
      >
        {/* Logo */}
        <NavLink
          to="/" // Retour à la route de base
          className="text-lg font-bold tracking-tight text-white hover:text-primary transition-colors whitespace-nowrap"
        >
          Joris Brusa
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-row items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors px-3 py-1 rounded-md whitespace-nowrap ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-slate-300 hover:text-primary hover:bg-slate-800'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          <a
            href="mailto:joris.brusa@gmail.com"
            className="px-5 py-2 text-sm font-medium bg-primary text-white rounded-full hover:bg-primaryGlow transition-transform hover:scale-105 shadow-lg shadow-primary/20 whitespace-nowrap"
          >
            Me contacter
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-surfaceHighlight/95 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-slate-700 md:hidden flex flex-col space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-2 px-3 block font-medium rounded-md transition ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-slate-200 hover:text-primary hover:bg-slate-800'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          <a
            href="mailto:joris.brusa@gmail.com"
            onClick={() => setMobileMenuOpen(false)}
            className="text-primary py-2 px-3 block font-bold hover:bg-slate-800 rounded-md transition"
          >
            Me contacter
          </a>
        </div>
      )}
    </nav>
  );
};

export default Header;