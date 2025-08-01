import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🎨',
      name: 'Nail Art Premium',
      description: 'Designs exclusivos e personalizados que transformam suas unhas em verdadeiras obras de arte. Técnicas avançadas com materiais de luxo.',
      price: 'A partir de R$ 120',
      features: ['Design personalizado', 'Base fortalecedora', 'Materiais premium'],
      color: 'from-primary to-primary-glow'
    },
    {
      icon: '💅',
      name: 'Manicure de Luxo',
      description: 'Cuidado completo das unhas com produtos premium importados. Inclui hidratação profunda e tratamento fortalecedor.',
      price: 'A partir de R$ 80',
      features: ['Cutilagem profissional', 'Esmaltação', 'Hidratação profunda'],
      color: 'from-pink-400 to-rose-500'
    },
    {
      icon: '🦶',
      name: 'Pedicure Premium',
      description: 'Tratamento completo dos pés com esfoliação, hidratação profunda e nail art especializada. Experiência relaxante única.',
      price: 'A partir de R$ 100',
      features: ['Esfoliação', 'Massagem', 'Esmaltação premium'],
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: '💎',
      name: 'Extensão de Unhas',
      description: 'Alongamento profissional com gel ou fibra de vidro. Resultado natural e duradouro por até 4 semanas.',
      price: 'Consulte valores',
      features: ['Aplicação profissional', 'Design incluído', 'Selante premium'],
      color: 'from-indigo-400 to-purple-500'
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-primary rounded-full mx-auto"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Transforme suas unhas com nossos serviços premium de nail art profissional.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 shadow-elegant hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 border border-primary/10">
              <div className="text-center space-y-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto shadow-glow`}>
                  <span className="text-2xl">{service.icon}</span>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    {service.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center justify-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-4">
                    <div className="text-3xl font-bold gradient-text mb-6">
                      {service.price}
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-primary to-primary-glow text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-glow">
                      Agendar Agora
                    </button>
                  </div>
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