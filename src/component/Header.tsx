import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'A propos', to: '/About1' },
    { name: 'Expérience', to: '/work1' },
    { name: 'Projets', to: '/project1' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center mt-6 px-4">
      <div 
        className={`
          flex flex-row items-center justify-between px-6 py-3 rounded-full
          transition-all duration-300 max-w-3xl w-full
          ${
            isScrolled 
              ? 'bg-slate-900/80 backdrop-blur-xl border border-cyan-300/20 shadow-[0_0_25px_rgba(6,182,212,0.2)]'
              : 'bg-slate-900/70 backdrop-blur-xl border border-white/10'
          }
        `}
      >
        <NavLink
          to="/"
          className="text-lg font-bold tracking-tight text-white hover:text-cyan-300 transition-colors whitespace-nowrap inline-flex items-center gap-2"
        >

          Joris Brusa
        </NavLink>

        <div className="hidden md:flex flex-row items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors px-3 py-1 rounded-md whitespace-nowrap ${
                  isActive 
                    ? 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white'
                    : 'text-slate-300 hover:text-cyan-200 hover:bg-slate-800/70'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          <a
            href="mailto:joris.brusa@gmail.com"
            className="px-5 py-2 text-sm font-medium bg-gradient-to-r from-violet-500 to-cyan-400 text-white rounded-full transition-transform hover:scale-105 shadow-lg shadow-cyan-500/20 whitespace-nowrap"
          >
            Me contacter
          </a>
        </div>

        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-slate-900/90 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-cyan-300/20 md:hidden flex flex-col space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-2 px-3 block font-medium rounded-md transition ${
                  isActive 
                    ? 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white'
                    : 'text-slate-200 hover:text-cyan-200 hover:bg-slate-800'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          <a
            href="mailto:joris.brusa@gmail.com"
            onClick={() => setMobileMenuOpen(false)}
            className="text-cyan-300 py-2 px-3 block font-bold hover:bg-slate-800 rounded-md transition"
          >
            Me contacter
          </a>
        </div>
      )}
    </nav>
  );
};

export default Header;