import React from 'react';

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
      src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Nail Art Floral Premium",
      category: "Arte Floral",
      featured: true
    },
    {
      src: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Design Geométrico Luxo",
      category: "Geométrico"
    },
    {
      src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Francesinha Moderna",
      category: "Clássico"
    },
    {
      src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Nail Art com Brilhos",
      category: "Festa",
      featured: true
    },
    {
      src: "https://images.unsplash.com/photo-1583847973950-0d4a9fcd6f4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Design Minimalista",
      category: "Minimalista"
    },
    {
      src: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Arte Abstrata",
      category: "Abstrato"
    },
    {
      src: "https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Degradê Premium",
      category: "Degradê"
    },
    {
      src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {galleryItems.map((item, index) => (
            <div 
              key={index} 
              className={`gallery-item group ${item.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="card-elegant text-center">
            <div className="text-3xl font-bold gradient-text mb-2">200+</div>
            <div className="text-sm text-muted-foreground">Designs Criados</div>
          </div>
          <div className="card-elegant text-center">
            <div className="text-3xl font-bold gradient-text mb-2">50+</div>
            <div className="text-sm text-muted-foreground">Técnicas Dominadas</div>
          </div>
          <div className="card-elegant text-center">
            <div className="text-3xl font-bold gradient-text mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Satisfação</div>
          </div>
          <div className="card-elegant text-center">
            <div className="text-3xl font-bold gradient-text mb-2">24h</div>
            <div className="text-sm text-muted-foreground">Tempo Resposta</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="card-premium max-w-xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Quer criar algo <span className="gradient-luxury-text">único</span>?
            </h3>
            <p className="text-muted-foreground mb-6">
              Vamos juntas criar o design perfeito para você. Cada cliente é única, assim como sua nail art.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-luxury">
                Criar Meu Design ✨
              </button>
              <button className="btn-secondary">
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