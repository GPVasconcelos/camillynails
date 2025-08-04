import React from 'react';
import { MessageCircle, Instagram } from 'lucide-react';
import logo from '@/assets/camillypf.jpg';

const Header = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5545988043342?text=Olá! Gostaria de agendar um horário', '_blank');
  };

  const handleInstagram = () => {
    window.open('https://www.instagram.com/camillyribas.nails', '_blank');
  };

  return (
    <header className="glass-effect sticky top-0 z-50 border-b border-border/50 supports-backdrop-blur:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between py-4 gap-y-4">

          {/* Logo + Nome */}
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={logo}
              alt="Camilly"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
            />
            <div className="flex flex-col min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-foreground truncate">Camilly Ribas</h1>
              <p className="text-xs text-muted-foreground sm:text-sm">Nail Designer</p>
            </div>
          </div>

          {/* Navegação */}
          <nav className="hidden lg:flex space-x-6">
            <a href="#sobre" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Conheça a Camilly</a>
            <a href="#galeria" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Galeria de Arte</a>
            <a href="#servicos" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Nossos Serviços</a>
            <a href="#depoimentos" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">O que dizem</a>
            <a href="#contato" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contato</a>
          </nav>

          {/* Ações */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Instagram */}
            <button
              onClick={handleInstagram}
              className="flex items-center justify-center w-10 h-10 sm:px-4 sm:py-2 sm:w-auto bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 text-white rounded-full shadow-md hover:scale-105 transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
              <span className="hidden sm:inline ml-2 text-sm font-medium">Instagram</span>
            </button>

            {/* WhatsApp */}
            <button
              onClick={handleWhatsApp}
              className="flex items-center justify-center w-10 h-10 sm:px-4 sm:py-2 sm:w-auto bg-green-500 text-white rounded-full shadow-md hover:bg-green-600 hover:scale-105 transition-all"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="hidden sm:inline ml-2 text-sm font-medium">WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;