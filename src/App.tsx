import Work1 from './component/Work1';
import Project1 from "./component/Project1";
import About1 from "./component/About1";
import Footer from "./component/Footer";
import Header from "./component/Header";
import Intro1 from "./component/Intro1";
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// NOUVEAU COMPOSANT : Gère le défilement en écoutant le changement de CHEMIN (path)
const ScrollToPathElement = () => {
  const location = useLocation();

  // Mapping des chemins d'URL vers les IDs de section de la page
  const sectionMap: { [key: string]: string } = {
    '/': 'home',
    '/About1': 'about',
    '/work1': 'work',
    '/project1': 'project',
  };

  useEffect(() => {
    const sectionId = sectionMap[location.pathname];
    
    if (sectionId) {
      const element = document.getElementById(sectionId);

      if (element) {
        // Défilement fluide vers l'élément trouvé
        setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100); 
      }
    } else if (location.pathname === '/') {
        // Défilement vers le haut si on est sur la route de base sans ID spécifique
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname]); // Écoute le changement de chemin, pas l'objet location entier.

  return null;
};


// Page unique qui contient toutes les sections
const HomePage = () => {
  return (
    <>
      <section id="home">
        <Intro1 />
      </section>
      <section id="about">
        <About1 />
      </section>
      <section id="work">
        <Work1 />
      </section>
      <section id="project">
        <Project1 />
      </section>
    </>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans bg-[radial-gradient(circle_at_20%_10%,rgba(139,92,246,0.15),transparent_35%),radial-gradient(circle_at_80%_60%,rgba(34,211,238,0.1),transparent_35%)]">
      <BrowserRouter>
        <Header />
        {/* Ajout du gestionnaire de défilement par route */}
        <ScrollToPathElement /> 
        <Routes>
          {/* Les routes multiples pointent vers la même page, le composant ci-dessus gère le défilement */}
          <Route path="/" element={<HomePage />} />
          <Route path="/About1" element={<HomePage />} />
          <Route path="/work1" element={<HomePage />} />
          <Route path="/project1" element={<HomePage />} />
          <Route path="/contact" element={<HomePage />} />
          {/* Route de secours pour toutes les autres URL */}
          <Route path="/*" element={<HomePage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;