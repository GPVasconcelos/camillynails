
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const Contact = () => {
  const handleWhatsApp = () => {
    const message = "Olá! Gostaria de agendar um horário para nail art.";
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleCall = () => {
    window.open("tel:+5511999999999", "_self");
  };

  const handleEmail = () => {
    window.open("mailto:camilly@camillynails.com?subject=Agendamento%20-%20Camilly%20Nails", "_self");
  };

  return (
    <section id="contato" className="py-16 sm:py-20 lg:py-24 bg-gradient-primary relative overflow-hidden">
      {/* Background Effects */}
      <div 
        className="absolute inset-0 opacity-20 sm:opacity-30" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
        aria-hidden="true"
      ></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Pronta para transformar suas unhas?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed px-4">
            Entre em contato comigo e vamos criar algo incrível juntas! Atendo de 
            segunda a sábado, com horários flexíveis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/20">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
              Informações de Contato
            </h3>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">(11) 99999-9999</p>
                  <button 
                    onClick={handleCall}
                    className="text-white/70 hover:text-white text-xs sm:text-sm transition-colors"
                    aria-label="Clique para ligar"
                  >
                    Clique para ligar
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base break-all">camilly@camillynails.com</p>
                  <button 
                    onClick={handleEmail}
                    className="text-white/70 hover:text-white text-xs sm:text-sm transition-colors"
                    aria-label="Clique para enviar email"
                  >
                    Clique para enviar email
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">Rua das Flores, 123</p>
                  <p className="text-white/70 text-xs sm:text-sm">São Paulo - SP</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">Seg-Sáb: 9h às 18h</p>
                  <p className="text-white/70 text-xs sm:text-sm">Horários flexíveis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/20">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
              Horário de Funcionamento
            </h3>
            
            <div className="space-y-3 sm:space-y-4">
              <div className="flex justify-between items-center py-2 sm:py-3 border-b border-white/20">
                <span className="text-white font-medium text-sm sm:text-base">Segunda - Sexta</span>
                <span className="text-white/90 text-sm sm:text-base">9h - 18h</span>
              </div>
              
              <div className="flex justify-between items-center py-2 sm:py-3 border-b border-white/20">
                <span className="text-white font-medium text-sm sm:text-base">Sábado</span>
                <span className="text-white/90 text-sm sm:text-base">9h - 16h</span>
              </div>
              
              <div className="flex justify-between items-center py-2 sm:py-3">
                <span className="text-white font-medium text-sm sm:text-base">Domingo</span>
                <span className="text-white/90 text-sm sm:text-base">Fechado</span>
              </div>
            </div>
            
            <div className="mt-6 sm:mt-8 p-4 bg-white/10 rounded-xl">
              <p className="text-white/90 text-xs sm:text-sm text-center">
                💡 <strong>Dica:</strong> Agende com antecedência para garantir seu horário preferido!
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 sm:mt-12 max-w-md mx-auto">
          <Button
            onClick={handleCall}
            className="bg-white/20 hover:bg-white/30 text-white border border-white/30 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent active:scale-95"
            aria-label="Ligar para Camilly Nails"
          >
            <Phone className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            Ligar Agora
          </Button>
          
          <Button
            onClick={handleWhatsApp}
            className="bg-green-500 hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-sm sm:text-base lg:text-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-transparent active:scale-95"
            aria-label="Contatar via WhatsApp"
          >
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
