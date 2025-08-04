import React from 'react';

const Services = () => {
  const handleBooking = (serviceName: string) => {
    const message = `Olá! Gostaria de agendar o serviço: ${serviceName}`;
    window.open(`https://wa.me/5545988043342?text=${encodeURIComponent(message)}`, '_blank');
  };

  const services = [
     {
    icon: '💅',
    name: 'Alongamento Molde F1',
    description: 'Unhas longas, elegantes e resistentes com acabamento profissional. Ideal para quem busca beleza duradoura.',
    price: 'R$ 87,90',
    features: ['Formato personalizado', 'Durabilidade prolongada', 'Acabamento natural'],
    color: 'from-rose-400 to-pink-500'
  },
  {
    icon: '💖',
    name: 'Esmaltação em Gel',
    description: 'Brilho intenso e longa duração para suas unhas. Perfeita para quem ama estar com as unhas sempre impecáveis.',
    price: 'R$ 59,97',
    features: ['Esmalte em gel', 'Secagem em cabine', 'Duração de até 3 semanas'],
    color: 'from-pink-400 to-fuchsia-500'
  },
  {
    icon: '🛡️',
    name: 'Blindagem em Gel',
    description: 'Proteção e fortalecimento para unhas naturais com acabamento transparente e resistente.',
    price: 'R$ 49,90',
    features: ['Reforço com gel', 'Proteção contra quebras', 'Aspecto natural'],
    color: 'from-purple-400 to-pink-500'
  },
  {
    icon: '🌸',
    name: 'Manicure Tradicional (mãos)',
    description: 'Cuidados essenciais com um toque de carinho. Unhas limpas, cuticuladas e bem esmaltadas.',
    price: 'R$ 25,00',
    features: ['Cutilagem', 'Esmaltação simples', 'Hidratação leve'],
    color: 'from-rose-300 to-pink-400'
  },
  {
    icon: '🦶',
    name: 'Pedicure Tradicional',
    description: 'Pés bem cuidados com remoção de cutículas e esmaltação. Conforto e beleza para o seu dia.',
    price: 'R$ 29,90',
    features: ['Corte e lixamento', 'Cutilagem dos pés', 'Esmaltação'],
    color: 'from-pink-300 to-rose-400'
  },
  {
    icon: '🌟',
    name: 'Pacote Mão + Pé',
    description: 'Experiência completa de cuidado para mãos e pés com desconto especial e atenção total.',
    price: 'R$ 55,00',
    features: ['Manicure + Pedicure', 'Cutilagem e esmaltação', 'Economia no combo'],
    color: 'from-pink-500 to-rose-600'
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
        
      </div>
    </section>
  );
};

export default Services;