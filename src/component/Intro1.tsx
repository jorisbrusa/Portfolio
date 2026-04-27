import React from 'react';

const Intro1: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative px-6 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-4xl w-full text-center z-10 space-y-8">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-white">
          Developpeur full stack <br/>
          en evolution vers <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">la Data & IA.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-textSecondary max-w-2xl mx-auto leading-relaxed">
          Etudiant en troisieme annee de BUT MMI, je consolide mon profil web avec Python, SQL et
          l'analyse de donnees pour construire des applications plus intelligentes et orientees decision.
        </p> 
      </div>

    </section>
  );
};

export default Intro1;