import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import logo from '../assets/camillypf.jpg'; // ou novo: '1fb53216-4340-45b4-95fc-422c90488a9d.png'

const Footer = () => {
  const openLink = (url: string, target: '_blank' | '_self' = '_blank') => {
    window.open(url, target);
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Marca e redes sociais */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <img
                src={logo}
                alt="Camilly"
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
              />
              <div>
                <h4 className="text-xl sm:text-2xl font-bold leading-tight">Camilly Vitória | Nail Designer</h4>
                <p className="text-gray-300 text-sm">Arte em suas unhas</p>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
              Especialista em nail art com foco na qualidade e satisfação das clientes.
              Cada unha é uma tela para criar arte única.
            </p>

            <div className="flex space-x-4">
              <button
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram da Camilly Nails"
                onClick={() => openLink('https://www.instagram.com/camillyribas.nails')}
              >
                <Instagram className="w-5 h-5 text-white" />
              </button>
              <button
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook da Camilly Nails"
                onClick={() => openLink('https://www.facebook.com/camillyvictoria.ribasassuncao')}
              >
                <Facebook className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Serviços */}
          <div>
            <h5 className="font-bold text-lg mb-4 sm:mb-6">Serviços</h5>
            <ul className="space-y-2 sm:space-y-3">
              {[
                'Alongamento F1',
                'Esmaltação em Gel',
                'Blindagem de Unhas',
                'Manicure Tradicional',
                'Pedicure Tradicional'
              ].map((service, i) => (
                <li key={i}>
                  <a href="#servicos" className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links rápidos */}
          <div>
            <h5 className="font-bold text-lg mb-4 sm:mb-6">Links Rápidos</h5>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: 'Sobre Mim', href: '#sobre' },
                { label: 'Galeria', href: '#galeria' },
                { label: 'Serviços', href: '#servicos' },
                { label: 'Contato', href: '#contato' }
              ].map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h5 className="font-bold text-lg mb-4 sm:mb-6">Contato</h5>
            <div className="space-y-4">
              <button
                onClick={() => openLink('tel:+5545988043342', '_self')}
                className="flex items-center space-x-3 text-gray-300 hover:text-white group transition-colors"
              >
                <Phone className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                <span className="text-sm sm:text-base whitespace-nowrap">(45) 98804-3342</span>
              </button>

              <button
                onClick={() => openLink('mailto:camillyvictoriaribas17@gmail.com', '_self')}
                className="flex items-center space-x-3 text-gray-300 hover:text-white group transition-colors"
              >
                <Mail className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                <span className="text-sm sm:text-base whitespace-nowrap">camillyvictoriaribas17@gmail.com</span>
              </button>

              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 text-white mt-0.5" />
                <div className="text-sm sm:text-base">
                  <p>Rua Genoveva Pizzatto, 123</p>
                  <p>Toledo - PR</p>
                </div>
              </div>

              <button
                onClick={() =>
                  openLink('https://wa.me/5545988043342?text=Olá! Vim através do site e gostaria de mais informações.')
                }
                className="mt-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-gray-800"
              >
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Rodapé */}
        <div className="border-t border-gray-700 mt-12 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-sm sm:text-base">
              &copy; 2025 Camilly Ribas Nails. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm">
              Desenvolvido por{' '}
              <a
                href="https://github.com/GPVasconcelos"
                className="text-gray-300 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Guilherme Vasconcelos
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
