import React from 'react';
import { Laptop, Code, Smartphone } from 'lucide-react'; // Icônes pour les sections


const About: React.FC = () => {
  return (
    <section id="About" className=" py-16 px-4 md:px-8 lg:px-16 text-white">
      <div className="max-w-260 mx-auto">
        <h2 className="text-[36px] md:text-[40px] font-bold mb-12 text-left text-white">
          Moi
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          
          {/* Carte 1: Développement Web */}
          <div 
            className="bg-gray-800 rounded-lg p-8 flex flex-col items-center text-center 
              **cursor-pointer transition duration-500 ease-in-out hover:bg-gray-700 hover:shadow-2xl hover:scale-[1.03] group**"
          >
            <div 
              className="bg-gray-800 p-6 rounded-full mb-6 
                **transition duration-500 group-hover:bg-gray700**" // Assombrit le cercle
            >
              <Laptop size={48} className="text-purple-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-3">Développement Web</h3>
            <p className="text-gray-300 text-sm text-left">
              Je maîtrise les langages HTML, CSS et JavaScript. 
              J'utilise également des frameworks comme Bootstrap, chartjs, Angular, React.js et TailwindCSS.</p>
          </div>

          
          {/* Carte 2: Conception UI/UX */}
          <div 
            className="bg-gray-800 rounded-lg p-8 flex flex-col items-center text-center 
              **cursor-pointer transition duration-500 ease-in-out hover:bg-gray-700 hover:shadow-2xl hover:scale-[1.03] group**"
          >
            <div 
              className="bg-gray-800 p-6 rounded-full mb-6 
                **transition duration-500 group-hover:bg-gray-600**" // Assombrit le cercle
            >
              <Code size={48} className="text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-3">Conception UI/UX</h3>
            <p className="text-gray-300 text-sm text-left">
              j'utilise des outils comme Figma pour créer des interfaces utilisateur intuitives. 
              J'ai des bases en modélisation 3D et je maîtrise les logiciels Adobe Photoshop et Premier Pro
            </p>
          </div>

          
          {/* Carte 3: Gestion de Projet */}
          <div 
            className="bg-gray-800 rounded-lg p-8 flex flex-col items-center text-center 
              **cursor-pointer transition duration-500 ease-in-out hover:bg-gray-700 hover:shadow-2xl hover:scale-[1.03] group**"
          >
            <div 
              className="bg-gray-800 p-6 rounded-full mb-6 
                **transition duration-500 group-hover:bg-gray-600**" // Assombrit le cercle
            >
              <Smartphone size={48} className="text-orange-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-3">Gestion de Projet</h3>
            <p className="text-gray-300 text-sm text-left">
              J'ai de l'expérience avec des outils de gestion de projet tels que GitHub et Trello. 
              Je suis familier avec la méthode agile et je suis capable de travailler en équipe.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;