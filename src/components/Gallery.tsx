import React from 'react';
import nailArt1 from '../assets/nail-art-1.jpg';
import nailArt2 from '../assets/nail-art-2.jpg';
import nailArt3 from '../assets/nail-art-3.jpg';
import nailArt4 from '../assets/nail-art-4.jpg';
import nailArt5 from '../assets/nail-art-5.jpg';
import nailArt6 from '../assets/nail-art-6.jpg';
import nailArt7 from '../assets/nail-art-7.jpg';
import nailArt8 from '../assets/nail-art-8.jpg';

const Gallery = () => {
  const categories = [
    { name: 'Todos', active: true },
    { name: 'Nail Art', active: false },
    { name: 'Minimalista', active: false },
    { name: 'Festa', active: false },
    { name: 'Casamento', active: false }
  ];

  const galleryItems = [
    {
      src: nailArt1,
      title: "Nail Art Floral Premium",
      category: "Arte Floral",
      featured: true
    },
    {
      src: nailArt2,
      title: "Design Geométrico Luxo",
      category: "Geométrico"
    },
    {
      src: nailArt8,
      title: "Francesinha Moderna",
      category: "Clássico"
    },
    {
      src: nailArt3,
      title: "Nail Art com Brilhos",
      category: "Festa",
      featured: true
    },
    {
      src: nailArt4,
      title: "Design Minimalista",
      category: "Minimalista"
    },
    {
      src: nailArt5,
      title: "Arte Abstrata",
      category: "Abstrato"
    },
    {
      src: nailArt6,
      title: "Degradê Premium",
      category: "Degradê"
    },
    {
      src: nailArt7,
      title: "Design de Noiva",
      category: "Casamento",
      featured: true
    }
  ];

  return (
    <section className="py-24 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground">
            Galeria de <span className="gradient-luxury-text">Arte</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-luxury rounded-full mx-auto"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore nossa coleção de criações exclusivas. Cada unha é uma tela, 
            cada design é uma história única contada através da arte.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                category.active 
                  ? 'bg-gradient-primary text-white shadow-glow' 
                  : 'glass-effect text-muted-foreground hover:text-primary'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {galleryItems.map((item, index) => (
            <div 
              key={index} 
              className={`gallery-item group ${item.featured ? 'sm:col-span-2 lg:col-span-2 xl:col-span-2' : ''}`}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={item.src}
                  alt={`${item.title} - ${item.category} por Camilly Nails`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.category}</p>
                  
                  {/* Action buttons */}
                  <div className="flex space-x-3 mt-4">
                    <button className="glass-dark text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors">
                      👀 Ver
                    </button>
                    <button className="glass-dark text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors">
                      💖 Curtir
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Featured badge */}
              {item.featured && (
                <div className="absolute top-4 left-4 glass-effect px-3 py-1 rounded-full">
                  <span className="text-xs font-semibold text-primary">✨ Destaque</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          <div className="card-elegant text-center p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">200+</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Designs Criados</div>
          </div>
          <div className="card-elegant text-center p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">50+</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Técnicas Dominadas</div>
          </div>
          <div className="card-elegant text-center p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">98%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Satisfação</div>
          </div>
          <div className="card-elegant text-center p-4 sm:p-6">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">24h</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Tempo Resposta</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="card-premium max-w-xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Quer criar algo <span className="gradient-luxury-text">único</span>?
            </h3>
            <p className="text-muted-foreground mb-6 text-sm sm:text-base">
              Vamos juntas criar o design perfeito para você. Cada cliente é única, assim como sua nail art.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button 
                className="btn-luxury text-sm sm:text-base px-6 sm:px-10 py-3 sm:py-5"
                onClick={() => window.open('https://wa.me/5511999999999?text=Olá! Quero criar um design único para minhas unhas!', '_blank')}
              >
                Criar Meu Design ✨
              </button>
              <button className="btn-secondary text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4">
                Ver Mais Trabalhos 🎨
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;