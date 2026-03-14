import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; 

interface CarrouselProps {
  images: string[];
  // Rétabli en optionnel pour éviter le code 6133
  carouselIdPrefix?: string; 
}

const Carrousel: React.FC<CarrouselProps> = ({ images }) => { 
  if (!images || images.length === 0) {
    return null;
  }

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0); 
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const goToSlide = (newIndex: number) => {
    let nextIndex = newIndex;
    
    // Logique pour boucler (loop)
    if (nextIndex < 0) {
      nextIndex = images.length - 1; 
    } else if (nextIndex >= images.length) {
      nextIndex = 0; 
    }
    setCurrentSlideIndex(nextIndex);
  };
  
  const openModal = (imageSrc: string) => {
    setSelectedImage(imageSrc);
    setShowModal(true);
    // Empêche le défilement du corps derrière le modal
    document.body.style.overflow = 'hidden'; 
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
    // Restaure le défilement du corps
    document.body.style.overflow = 'unset';
  };

  // Gérer la touche Escape pour fermer le modal
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && showModal) {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showModal]);

  return (
    <div className="relative w-full overflow-hidden rounded-lg shadow-xl">
      
      {/* Conteneur des slides (Active le glissement avec transform: translateX) */}
      <div 
        className="flex transition-transform duration-500 ease-in-out" 
        style={{ 
          transform: `translateX(-${currentSlideIndex * 100}%)`,
        }}
      >
        {images.map((imageSrc, index) => (
          <div
            key={index}
            // Chaque slide prend 100% de la largeur du conteneur visible et ne rétrécit pas
            className="flex-shrink-0 w-full" 
          >
            <img
              src={imageSrc}
              className="w-full h-auto object-cover cursor-pointer"
              alt={`Slide ${index + 1}`}
              onClick={() => openModal(imageSrc)}
            />
          </div>
        ))}
      </div>
      
      {/* Boutons de navigation */}
      <div className="absolute left-0 right-0 top-1/2 flex -translate-y-1/2 transform justify-between px-4">
        <button
          onClick={() => goToSlide(currentSlideIndex - 1)}
          className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition duration-300"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => goToSlide(currentSlideIndex + 1)}
          className="bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition duration-300"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Indicateurs (points) */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlideIndex === index ? 'bg-white scale-110' : 'bg-gray-400 opacity-50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Modal / Lightbox (avec animation de fondu et zoom) */}
      {showModal && selectedImage && (
        <div
          // Fond avec transition d'opacité
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[9999] transition-opacity duration-300 ease-out" 
          onClick={closeModal}
        >
          {/* Conteneur de l'image (active le zoom/échelle) */}
          <div 
            className={`
              relative p-4 max-w-5xl max-h-[95vh] flex items-center justify-center
              transition-all duration-300 ease-out 
              ${showModal ? 'scale-100 opacity-100' : 'scale-90 opacity-0'} 
            `}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Full view"
              className="max-w-full max-h-full object-contain" 
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white text-3xl font-bold bg-gray-700/80 hover:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center transition"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Carrousel;