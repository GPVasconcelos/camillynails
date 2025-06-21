
import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-pink-50 to-rose-100 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
              Transforme suas unhas em
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500"> obras de arte</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Especialista em nail art com mais de 5 anos de experiência. 
              Cada design é único e personalizado para você, usando apenas 
              produtos de alta qualidade e técnicas inovadoras.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all transform hover:scale-105">
                Ver Portfólio
              </button>
              <button className="bg-white text-pink-500 border-2 border-pink-500 px-8 py-3 rounded-full hover:bg-pink-50 transition-colors">
                Agendar Horário
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Nail art profissional" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-500">500+</div>
                <div className="text-sm text-gray-600">Clientes Satisfeitos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
