
import React from 'react';
import { Phone, MessageCircle, Menu } from 'lucide-react';

const Header = () => {
  const handleCall = () => {
    window.open('tel:+5511999999999', '_self');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Gostaria de agendar um horário para nail art.', '_blank');
  };

  return (
    <header className="glass-effect sticky top-0 z-50 border-b border-border/50 supports-backdrop-blur:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-lg sm:text-xl" aria-hidden="true">C</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl lg:text-2xl font-bold text-foreground">Camilly Nails</h1>
              <p className="text-sm text-muted-foreground">Arte em suas unhas</p>
            </div>
            <div className="sm:hidden">
              <h1 className="text-lg font-bold text-foreground">Camilly</h1>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button 
              onClick={handleCall}
              className="btn-primary flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base"
              aria-label="Ligar para Camilly Nails"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Ligar</span>
            </button>
            <button 
              onClick={handleWhatsApp}
              className="bg-green-500 hover:bg-green-600 text-white flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95 text-sm sm:text-base"
              aria-label="Contatar via WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
