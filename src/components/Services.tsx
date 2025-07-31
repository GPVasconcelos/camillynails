import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🎨',
      name: 'Nail Art Premium',
      description: 'Designs exclusivos e personalizados que transformam suas unhas em verdadeiras obras de arte. Técnicas avançadas com materiais de luxo.',
      price: 'A partir de R$ 120',
      features: ['Design personalizado', 'Base fortalecedora', 'Materiais premium'],
      gradient: 'bg-gradient-luxury'
    },
    {
      icon: '💅',
      name: 'Manicure de Luxo',
      description: 'Cuidado completo das unhas com produtos premium importados. Inclui hidratação profunda e tratamento fortalecedor.',
      price: 'A partir de R$ 80',
      features: ['Cutilagem profissional', 'Esmaltação', 'Hidratação profunda'],
      gradient: 'bg-gradient-primary'
    },
    {
      icon: '🦶',
      name: 'Pedicure Premium',
      description: 'Tratamento completo dos pés com esfoliação, hidratação profunda e nail art especializada. Experiência relaxante única.',
      price: 'A partir de R$ 100',
      features: ['Esfoliação', 'Massagem', 'Esmaltação premium'],
      gradient: 'bg-gradient-luxury'
    },
    {
      icon: '💎',
      name: 'Extensão de Unhas',
      description: 'Alongamento profissional com gel ou fibra de vidro. Resultado natural e duradouro por até 4 semanas.',
      price: 'A partir de R$ 150',
      features: ['Aplicação profissional', 'Design incluído', 'Selante premium'],
      gradient: 'bg-gradient-primary'
    },
    {
      icon: '✨',
      name: 'Tratamentos Especiais',
      description: 'Blindagem, fortalecimento e recuperação de unhas danificadas. Protocolos exclusivos para cada necessidade.',
      price: 'A partir de R$ 90',
      features: ['Diagnóstico', 'Tratamento personalizado', 'Acompanhamento'],
      gradient: 'bg-gradient-luxury'
    },
    {
      icon: '👰',
      name: 'Pacote Noiva VIP',
      description: 'O dia mais importante da sua vida merece unhas perfeitas. Atendimento exclusivo com teste prévia incluso.',
      price: 'A partir de R$ 300',
      features: ['Teste prévia', 'Mão + pé', 'Manutenção pós-casamento'],
      gradient: 'bg-gradient-luxury',
      featured: true
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground">
            Serviços <span className="gradient-luxury-text">Premium</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-luxury rounded-full mx-auto"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Descubra nossa gama completa de serviços de nail art premium, 
            cada um projetado para elevar sua beleza a um novo patamar.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className={`service-card group ${service.featured ? service.gradient + ' text-white' : ''}`}>
              <div className="space-y-6">
                <div className={`w-16 h-16 ${service.featured ? 'bg-white/20' : service.gradient} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500`}>
                  <span className={`text-2xl ${service.featured ? 'text-white' : 'text-white'}`}>{service.icon}</span>
                </div>
                
                <div className="text-center space-y-4">
                  <h3 className={`text-2xl font-bold ${service.featured ? 'text-white' : 'text-foreground group-hover:text-white'} transition-colors duration-500`}>
                    {service.name}
                  </h3>
                  <p className={`${service.featured ? 'text-white/90' : 'text-muted-foreground group-hover:text-white/90'} transition-colors duration-500 leading-relaxed`}>
                    {service.description}
                  </p>
                  
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center justify-center space-x-2">
                        <span className={`w-1.5 h-1.5 ${service.featured ? 'bg-white' : 'bg-primary'} rounded-full`}></span>
                        <span className={`text-sm ${service.featured ? 'text-white/80' : 'text-muted-foreground group-hover:text-white/80'} transition-colors duration-500`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-4">
                    <div className={`text-3xl font-bold ${service.featured ? 'text-white' : 'gradient-luxury-text group-hover:text-white'} transition-colors duration-500`}>
                      {service.price}
                    </div>
                  </div>
                  
                  <button className={`w-full mt-6 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    service.featured 
                      ? 'bg-white/20 text-white border border-white/30 hover:bg-white/30' 
                      : 'bg-primary text-white hover:scale-105 hover:shadow-glow'
                  }`}>
                    Agendar Agora
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className="card-premium max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Pronta para se <span className="gradient-luxury-text">surpreender</span>?
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Agende sua sessão e descubra por que mais de 500 clientes confiam na Camilly Nails.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-luxury">
                Agendar Agora 🎨
              </button>
              <button className="btn-secondary">
                Ver Portfólio 📱
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;