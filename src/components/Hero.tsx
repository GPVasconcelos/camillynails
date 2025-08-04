
import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-hero py-24 lg:py-40 overflow-hidden">
      {/* Premium background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-luxury rounded-full blur-xl floating-element"></div>
        <div className="absolute top-40 right-20 w-20 h-20 bg-primary/30 rounded-full blur-lg floating-element" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-yellow-400/20 rounded-full blur-2xl floating-element" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-primary/20 rounded-full blur-lg floating-element" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10 animate-slide-up">
            {/* Premium badge */}
            <div className="inline-flex items-center space-x-2 glass-effect px-6 py-3 rounded-full">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-muted-foreground">Disponível para agendamentos</span>
            </div>
            
            {/* Main headline */}
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-8xl font-bold text-foreground leading-[0.9] tracking-tight">
                Suas unhas
                <span className="block gradient-luxury-text">merecem cuidado</span>
              </h1>
              <div className="w-32 h-1.5 bg-gradient-luxury rounded-full"></div>
            </div>
            
            
            {/* Value proposition */}
            <p className="text-2xl text-muted-foreground leading-relaxed max-w-xl font-light">
              Atendimento com carinho por
              <span className="font-semibold text-primary"> Camilly</span> —
              nail designer de 18 anos apaixonada por transformar unhas em arte.
              Cada detalhe feito com dedicação e amor.
            </p>
            
            
            {/* Social proof */}
            <div className="flex items-center justify-center gap-8 pt-10 flex-wrap">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">4.9★</div>
                <div className="text-sm text-muted-foreground font-medium">Avaliação</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">100%</div>
                <div className="text-sm text-muted-foreground font-medium">Satisfação</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{animationDelay: '0.3s'}}>
            {/* Premium glow effect */}
            <div className="absolute -inset-8 bg-gradient-luxury rounded-full opacity-20 blur-3xl floating-element"></div>
            <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-10 blur-xl pulse-luxury"></div>
            
            <div className="relative max-w-lg mx-auto lg:mx-0">
              {/* Main image */}
              <div className="aspect-square rounded-3xl overflow-hidden shadow-luxury bg-gradient-card p-3">
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Nail art profissional da Camilly Nails" 
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
              
              
              
              {/* Premium floating elements */}
              <div className="absolute -top-8 -right-8 glass-effect p-6 rounded-2xl pulse-luxury">
                <div className="text-center space-y-2">
                  <div className="text-2xl">💎</div>
                  <div className="text-xs text-muted-foreground font-semibold">Premium<br/>Quality</div>
                </div>
              </div>
              
              <div className="absolute top-1/2 -right-8 glass-effect p-4 rounded-xl floating-element" style={{animationDelay: '3s'}}>
                <div className="text-center">
                  <div className="text-lg">🎨</div>
                  <div className="text-xs text-muted-foreground font-medium">Arte Única</div>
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
