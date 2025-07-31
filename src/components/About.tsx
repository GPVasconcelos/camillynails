import React from 'react';
import { Star, Award, Heart, Clock } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 bg-gradient-hero">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Conheça a
                <span className="gradient-text"> Camilly</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-primary rounded-full"></div>
            </div>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Olá! Sou a Camilly, apaixonada por nail art há mais de 5 anos. 
                Transformo unhas em verdadeiras obras de arte, criando designs únicos 
                e personalizados para cada cliente.
              </p>
              <p>
                Minha jornada começou como um hobby e se tornou minha paixão profissional. 
                Cada design é cuidadosamente pensado para refletir a personalidade e 
                estilo de quem o usa, utilizando sempre produtos de alta qualidade 
                e técnicas inovadoras.
              </p>
              <p>
                Acredito que unhas bem cuidadas são uma forma de autoexpressão e 
                confiança. Por isso, meu objetivo é fazer você se sentir única 
                e especial a cada visita.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="card-elegant text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl mx-auto mb-3">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Clientes Satisfeitas</div>
              </div>
              
              <div className="card-elegant text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl mx-auto mb-3">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">5+</div>
                <div className="text-sm text-muted-foreground">Anos de Experiência</div>
              </div>
            </div>

            {/* Values */}
            <div className="space-y-4 pt-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Meus Valores</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Heart className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-muted-foreground">Paixão em cada detalhe</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Star className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-muted-foreground">Qualidade sem compromisso</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-muted-foreground">Pontualidade e profissionalismo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-scale-in">
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl transform -rotate-3 opacity-10"></div>
              
              {/* Main image container */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-elegant">
                <img 
                  src="/lovable-uploads/730277bb-1f78-477a-9c25-fda824500543.png" 
                  alt="Camilly - Profissional de Nail Art" 
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                
                {/* Floating badge */}
                <div className="absolute top-6 right-6 glass-effect rounded-2xl p-4 animate-float">
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary">✨</div>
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