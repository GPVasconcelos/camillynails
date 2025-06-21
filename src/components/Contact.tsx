
import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-pink-500 to-rose-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
          Pronta para transformar suas unhas?
        </h3>
        <p className="text-pink-100 text-lg mb-8 max-w-2xl mx-auto">
          Entre em contato comigo e vamos criar algo incrível juntas! 
          Atendo de segunda a sábado, com horários flexíveis.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 text-white">
            <h4 className="font-bold text-xl mb-4">Informações de Contato</h4>
            <div className="space-y-3 text-pink-100">
              <p>📱 (11) 99999-9999</p>
              <p>📧 bella@bellannails.com</p>
              <p>📍 Rua das Flores, 123 - São Paulo</p>
              <p>🕒 Seg-Sáb: 9h às 18h</p>
            </div>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 text-white">
            <h4 className="font-bold text-xl mb-4">Horário de Funcionamento</h4>
            <div className="space-y-2 text-pink-100">
              <div className="flex justify-between">
                <span>Segunda - Sexta</span>
                <span>9h - 18h</span>
              </div>
              <div className="flex justify-between">
                <span>Sábado</span>
                <span>9h - 16h</span>
              </div>
              <div className="flex justify-between">
                <span>Domingo</span>
                <span>Fechado</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="flex items-center justify-center space-x-3 bg-white text-pink-600 px-8 py-4 rounded-full font-bold hover:bg-pink-50 transition-colors">
            <Phone className="w-5 h-5" />
            <span>Ligar Agora</span>
          </button>
          <button className="flex items-center justify-center space-x-3 bg-green-500 text-white px-8 py-4 rounded-full font-bold hover:bg-green-600 transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
