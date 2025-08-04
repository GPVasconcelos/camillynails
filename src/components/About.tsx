import React from 'react';
import { Star, Award, Heart, Clock, Target } from 'lucide-react';
import logo from '@/assets/camillyBio.png';

const About = () => {
  return (
    <section id="sobre" className="py-16 sm:py-20 lg:py-24 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in order-1 lg:order-2">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Conheça a
                <span className="gradient-text"> Camilly</span>
              </h2>
              <div className="w-16 sm:w-20 h-1 bg-gradient-primary rounded-full"></div>
            </div>
            
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                Olá! Sou a Camilly, Desde pequena, sempre fui apaixonada por beleza, detalhe e cuidado.
                Foi no universo das unhas que descobri minha verdadeira vocação.
                Com apenas 18 anos, transformei esse amor em profissão.
                Mesmo começando do zero, com fé, coragem e muito estudo,
                dou agora meus primeiros passos como nail designer.
              </p>
              <p>
                Cada unha que faço carrega esforço, carinho e o desejo
                de fazer minhas clientes se sentirem ainda mais lindas e confiantes.
              </p>
              <p>
                📖 “Tudo o que fizerem, façam de todo o coração, como para o Senhor.”
                – Colossenses 3:23
              </p>
            </div>

            {/* Values */}
            <div className="space-y-3 sm:space-y-4 pt-4 sm:pt-6">
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Meus Valores</h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                  </div>
                  <span className="text-sm sm:text-base text-muted-foreground">Paixão em cada detalhe</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                  </div>
                  <span className="text-sm sm:text-base text-muted-foreground"> Atendimento com amor</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                  </div>
                  <span className="text-sm sm:text-base text-muted-foreground"> Determinação e Disciplina</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                  </div>
                  <span className="text-sm sm:text-base text-muted-foreground">Pontualidade e profissionalismo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-scale-in order-2 lg:order-1">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl sm:rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl sm:rounded-3xl transform -rotate-3 opacity-10"></div>
              
              {/* Main image container */}
              <div className="relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-elegant aspect-square">
                <img 
                  src={logo} 
                  alt="Camilly - Profissional de Nail Art especializada em designs únicos e personalizados"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                
                {/* Floating badge */}
                <div className="absolute top-4 sm:top-6 right-4 sm:right-6 glass-effect rounded-xl sm:rounded-2xl p-3 sm:p-4 animate-float">
                  <div className="text-center">
                    <div className="text-base sm:text-lg font-bold text-primary" aria-hidden="true">✨</div>
                    <div className="text-xs text-muted-foreground font-medium">Nail Artist</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;