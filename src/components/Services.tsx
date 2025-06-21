
import React from 'react';

const Services = () => {
  const services = [
    {
      name: 'Nail Art Personalizada',
      description: 'Designs únicos criados especialmente para você',
      price: 'A partir de R$ 80',
      duration: '2-3 horas'
    },
    {
      name: 'Manicure Completa',
      description: 'Cuidado completo das unhas e cutículas',
      price: 'R$ 45',
      duration: '1 hora'
    },
    {
      name: 'Pedicure Spa',
      description: 'Relaxamento e cuidado completo dos pés',
      price: 'R$ 60',
      duration: '1.5 horas'
    },
    {
      name: 'Extensão de Unhas',
      description: 'Alongamento com gel ou fibra de vidro',
      price: 'R$ 120',
      duration: '3 horas'
    },
    {
      name: 'Esmaltação Simples',
      description: 'Aplicação de esmalte comum ou gel',
      price: 'R$ 25',
      duration: '30 min'
    },
    {
      name: 'Manutenção',
      description: 'Retoque e manutenção de trabalhos anteriores',
      price: 'R$ 40',
      duration: '1 hora'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Serviços</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma ampla gama de serviços para cuidar da beleza das suas unhas 
            com qualidade e profissionalismo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-4">
                <h4 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h4>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-2xl font-bold text-pink-500">{service.price}</div>
                  <div className="text-sm text-gray-500">{service.duration}</div>
                </div>
                <button className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition-colors">
                  Agendar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
