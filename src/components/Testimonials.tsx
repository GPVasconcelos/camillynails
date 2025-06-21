
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Ana Silva',
      text: 'Trabalho impecável! Minhas unhas ficaram lindíssimas e duradouras. Super recomendo!',
      rating: 5,
      service: 'Nail Art'
    },
    {
      name: 'Mariana Costa',
      text: 'Atendimento maravilhoso e ambiente super aconchegante. Já sou cliente fiel!',
      rating: 5,
      service: 'Manicure'
    },
    {
      name: 'Juliana Santos',
      text: 'Profissional incrível! Sempre entende exatamente o que eu quero. Perfeita!',
      rating: 5,
      service: 'Extensão'
    },
    {
      name: 'Carolina Oliveira',
      text: 'Melhor investimento! Minhas unhas sempre perfeitas e recebo elogios toda hora.',
      rating: 5,
      service: 'Pedicure'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">O que dizem minhas clientes</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A satisfação das minhas clientes é minha maior recompensa. 
            Confira alguns depoimentos de quem já teve a experiência Bella Nails.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-pink-50 rounded-2xl p-6 border border-pink-100">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">★</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mb-3">"{testimonial.text}"</p>
              <div className="text-sm text-pink-600 font-medium">
                Serviço: {testimonial.service}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
