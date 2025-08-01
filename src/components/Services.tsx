import React from 'react';

const Services = () => {
  const handleBooking = (serviceName: string) => {
    const message = `Olá! Gostaria de agendar o serviço: ${serviceName}`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(message)}`, '_blank');
  };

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
    <section id="servicos" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <div className="w-24 sm:w-32 h-1.5 bg-gradient-primary rounded-full mx-auto"></div>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            Transforme suas unhas com nossos serviços premium de nail art profissional.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <article 
              key={index} 
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-elegant hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 border border-primary/10 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
            >
              <div className="text-center space-y-4 sm:space-y-6">
                <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r ${service.color} rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto shadow-glow`}>
                  <span className="text-xl sm:text-2xl" role="img" aria-label={service.name}>{service.icon}</span>
                </div>
                
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {service.name}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2" role="list">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" aria-hidden="true"></span>
                        <span className="text-xs sm:text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-2 sm:pt-4">
                    <div className="text-2xl sm:text-3xl font-bold gradient-text mb-4 sm:mb-6">
                      {service.price}
                    </div>
                    
                    <button 
                      onClick={() => handleBooking(service.name)}
                      className="w-full bg-gradient-to-r from-primary to-primary-glow text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 text-sm sm:text-base"
                      aria-label={`Agendar serviço de ${service.name}`}
                    >
                      Agendar Agora
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16 lg:mt-20">
          <div className="card-premium max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Pronta para se <span className="gradient-luxury-text">surpreender</span>?
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
              Agende sua sessão e descubra por que mais de 500 clientes confiam na Camilly Nails.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button 
                className="btn-luxury text-sm sm:text-base px-6 sm:px-10 py-3 sm:py-5"
                onClick={() => handleBooking('Consulta Personalizada')}
                aria-label="Agendar consulta personalizada"
              >
                Agendar Agora 🎨
              </button>
              <button 
                className="btn-secondary text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Ver portfólio de trabalhos"
              >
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