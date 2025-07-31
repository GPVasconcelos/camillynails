
import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const Header = () => {
  return (
    <header className="glass-effect sticky top-0 z-50 border-b border-border/50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Camilly Nails</h1>
              <p className="text-sm text-muted-foreground">Arte em suas unhas</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="btn-primary flex items-center space-x-2 px-4 py-2 rounded-full">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Ligar</span>
            </button>
            <button className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition-smooth">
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
