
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
                <span className="block gradient-luxury-text">merecem luxo</span>
              </h1>
              <div className="w-32 h-1.5 bg-gradient-luxury rounded-full"></div>
            </div>
            
            
            {/* Value proposition */}
            <p className="text-2xl text-muted-foreground leading-relaxed max-w-xl font-light">
              Nail art exclusiva e personalizada por 
              <span className="font-semibold text-primary"> Camilly</span> — 
              a especialista que transforma unhas em obras de arte únicas.
            </p>
            
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <button className="btn-luxury group">
                <span className="relative z-10">Agendar Agora</span>
                <span className="absolute right-4 transition-transform duration-300 group-hover:translate-x-1">✨</span>
              </button>
              <button className="btn-secondary group">
                <span>Ver Portfólio</span>
                <span className="inline-block transition-transform duration-300 group-hover:rotate-12 ml-2">💅</span>
              </button>
            </div>
            
            
            {/* Social proof */}
            <div className="flex items-center justify-between max-w-lg pt-10">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">500+</div>
                <div className="text-sm text-muted-foreground font-medium">Clientes Felizes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">5+</div>
                <div className="text-sm text-muted-foreground font-medium">Anos de Arte</div>
              </div>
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
              
              
              {/* Premium testimonial card */}
              <div className="absolute -bottom-8 -left-8 testimonial-card max-w-xs animate-scale-in" style={{animationDelay: '0.8s'}}>
                <div className="space-y-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    "Resultado incrível! Camilly é uma verdadeira artista. Minhas unhas nunca ficaram tão perfeitas!"
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-primary rounded-full"></div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">Maria Silva</p>
                      <p className="text-xs text-muted-foreground">Cliente VIP</p>
                    </div>
                  </div>
                </div>
              </div>
              
              
              {/* Premium floating elements */}
              <div className="absolute -top-8 -right-8 glass-effect p-6 rounded-2xl pulse-luxury">
                <div className="text-center space-y-2">
                  <div className="text-2xl">💎</div>
                  <div className="text-xs text-muted-foreground font-semibold">Premium<br/>Quality</div>
                </div>
              </div>
              
              <div className="absolute top-1/2 -right-12 glass-effect p-4 rounded-xl floating-element" style={{animationDelay: '3s'}}>
                <div className="text-center">
                  <div className="text-lg">🎨</div>
                  <div className="text-xs text-muted-foreground font-medium">Arte Única</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom CTA Section */}
        <div className="mt-20 text-center animate-fade-in" style={{animationDelay: '1s'}}>
          <div className="glass-effect inline-flex items-center space-x-4 px-8 py-4 rounded-2xl">
            <span className="text-sm text-muted-foreground">📞 Ligue agora:</span>
            <span className="font-bold text-primary text-lg">(11) 99999-9999</span>
            <span className="text-sm text-muted-foreground">ou</span>
            <button className="bg-green-500 text-white px-6 py-2 rounded-xl font-medium hover:bg-green-600 transition-colors">
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
