
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <div>
                <h4 className="text-xl font-bold">Bella Nails</h4>
                <p className="text-gray-400 text-sm">Arte em suas unhas</p>
              </div>
            </div>
            <p className="text-gray-400">
              Especialista em nail art com foco na qualidade 
              e satisfação das clientes.
            </p>
          </div>

          <div>
            <h5 className="font-bold mb-4">Serviços</h5>
            <ul className="space-y-2 text-gray-400">
              <li>Nail Art</li>
              <li>Manicure</li>
              <li>Pedicure</li>
              <li>Extensão de Unhas</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4">Contato</h5>
            <ul className="space-y-2 text-gray-400">
              <li>(11) 99999-9999</li>
              <li>bella@bellannails.com</li>
              <li>Rua das Flores, 123</li>
              <li>São Paulo - SP</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Bella Nails. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
