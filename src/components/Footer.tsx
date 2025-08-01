
import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const handleCall = () => {
    window.open('tel:+5511999999999', '_self');
  };

  const handleEmail = () => {
    window.open('mailto:camilly@camillynails.com?subject=Contato%20-%20Camilly%20Nails', '_self');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Vim através do site e gostaria de mais informações.', '_blank');
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
                <span className="text-white font-bold text-lg sm:text-xl" aria-hidden="true">C</span>
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-bold">Camilly Nails</h4>
                <p className="text-gray-300 text-sm">Arte em suas unhas</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
              Especialista em nail art com foco na qualidade e satisfação das clientes. 
              Cada unha é uma tela para criar arte única.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <button 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram da Camilly Nails"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook da Camilly Nails"
              >
                <Facebook className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h5 className="font-bold text-lg mb-4 sm:mb-6">Serviços</h5>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="#servicos" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Nail Art Premium</a></li>
              <li><a href="#servicos" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Manicure de Luxo</a></li>
              <li><a href="#servicos" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Pedicure Premium</a></li>
              <li><a href="#servicos" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Extensão de Unhas</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-lg mb-4 sm:mb-6">Links Rápidos</h5>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="#sobre" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Sobre Mim</a></li>
              <li><a href="#galeria" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Galeria</a></li>
              <li><a href="#servicos" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Serviços</a></li>
              <li><a href="#contato" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">Contato</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-bold text-lg mb-4 sm:mb-6">Contato</h5>
            <div className="space-y-3">
              <button 
                onClick={handleCall}
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors group"
                aria-label="Ligar para (11) 99999-9999"
              >
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="text-sm sm:text-base">(11) 99999-9999</span>
              </button>
              
              <button 
                onClick={handleEmail}
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors group"
                aria-label="Enviar email para camilly@camillynails.com"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="text-sm sm:text-base break-all">camilly@camillynails.com</span>
              </button>
              
              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="text-sm sm:text-base">
                  <p>Rua das Flores, 123</p>
                  <p>São Paulo - SP</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={handleWhatsApp}
              className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              WhatsApp
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-sm sm:text-base text-center sm:text-left">
              &copy; 2024 Camilly Nails. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm text-center sm:text-right">
              Desenvolvido com 💜 para beleza e arte
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
