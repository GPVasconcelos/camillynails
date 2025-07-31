
import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-hero py-20 lg:py-32 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/5 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
                Transforme suas unhas em
                <span className="gradient-text"> obras de arte</span>
              </h1>
              <div className="w-24 h-1 bg-gradient-primary rounded-full"></div>
            </div>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              Especialista em nail art com mais de 5 anos de experiência. 
              Cada design é único e personalizado para você, usando apenas 
              produtos de alta qualidade e técnicas inovadoras.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="btn-primary px-8 py-4 text-lg">
                Ver Portfólio
              </button>
              <button className="btn-secondary px-8 py-4 text-lg">
                Agendar Horário
              </button>
            </div>
            
            {/* Trust indicators */}
            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Clientes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Anos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4.9★</div>
                <div className="text-sm text-muted-foreground">Avaliação</div>
              </div>
            </div>
          </div>
          <div className="relative animate-fade-in" style={{animationDelay: '0.3s'}}>
            {/* Decorative background */}
            <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-20 blur-xl"></div>
            
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-elegant bg-white p-2">
                <img 
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Nail art profissional da Camilly Nails" 
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              
              {/* Floating testimonial */}
              <div className="absolute -bottom-6 -left-6 glass-effect p-6 rounded-2xl max-w-xs animate-scale-in" style={{animationDelay: '0.8s'}}>
                <div className="text-center space-y-2">
                  <div className="flex justify-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    "Trabalho excepcional! Sempre saio satisfeita"
                  </p>
                  <p className="text-xs text-muted-foreground font-medium">- Maria Silva</p>
                </div>
              </div>
              
              {/* Floating badge */}
              <div className="absolute -top-6 -right-6 glass-effect p-4 rounded-2xl animate-pulse-glow">
                <div className="text-center">
                  <div className="text-xl font-bold text-primary">💅</div>
                  <div className="text-xs text-muted-foreground font-medium">Nail Expert</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
