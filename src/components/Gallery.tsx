import React from 'react';
import nailArt1 from '../assets/nail-art-1.jpg';
import nailArt2 from '../assets/nail-art-2.jpg';
import nailArt3 from '../assets/nail-art-3.jpeg';
import nailArt4 from '../assets/nail-art-4.jpg';
import nailArt5 from '../assets/nail-art-5.jpg';
import nailArt6 from '../assets/nail-art-6.jpg';
import nailArt7 from '../assets/nail-art-7.jpg';
import nailArt8 from '../assets/nail-art-8.jpg';



const Gallery = () => {
  const galleryItems = [
    { src: nailArt1 },
    { src: nailArt2 },
    { src: nailArt3 },
    { src: nailArt4 },
    { src: nailArt5 },
    { src: nailArt6 },
    { src: nailArt7 },
    { src: nailArt8 },
  ];

  return (
    <section id="galeria" className="py-24 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4">
        {/* Título e descrição */}
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground">
            Galeria de <span className="gradient-luxury-text">Arte</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-luxury rounded-full mx-auto" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Cada unha é única. Veja alguns dos trabalhos já realizados com muito carinho por mim.
          </p>
        </div>

        {/* Grid de imagens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-item group">
              <div className="aspect-square overflow-hidden rounded-xl shadow-md">
                <img
                  src={item.src}
                  alt={`Nail Art ${index + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Estatísticas */}
        <div className="flex justify-center">
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="card-elegant text-center p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">98%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Satisfação</div>
            </div>
            <div className="card-elegant text-center p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">24h</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Tempo Resposta</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
