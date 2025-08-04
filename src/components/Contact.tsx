import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const Contact = () => {
  const handleWhatsApp = () => {
    const message = "Olá! Gostaria de agendar um horário";
    window.open(`https://wa.me/5545988043342?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleCall = () => {
    window.open("tel:+5545988043342", "_self");
  };

  const handleEmail = () => {
    window.open("mailto:camillyvictoriaribas17@gmail.com?subject=Agendamento%20-%20Camilly%20Ribas%20Nails", "_self");
  };

  return (
    <section id="contato" className="py-16 sm:py-20 lg:py-24 bg-gradient-primary relative overflow-hidden">
      {/* Background decorative pattern */}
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
          {/* Informações de contato */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/20">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
              Informações de Contato
            </h3>

            <div className="space-y-6">
              {/* Telefone */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-base">(45) 98804-3342</p>
                  <button
                    onClick={handleCall}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                    aria-label="Clique para ligar"
                  >
                    Clique para ligar
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-base break-all">
                    camillyvictoriaribas17@gmail.com
                  </p>
                  <button
                    onClick={handleEmail}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                    aria-label="Clique para enviar email"
                  >
                    Clique para enviar email
                  </button>
                </div>
              </div>

              {/* Endereço */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-base">
                    Rua Genoveva Pizzatto, 109
                  </p>
                  <p className="text-white/70 text-sm">Toledo - PR</p>
                </div>
              </div>

              {/* Horário */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-base">
                    Seg-Sex: 13h às 19h
                  </p>
                  <p className="text-white/70 text-sm">Horários flexíveis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Horários de Funcionamento */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/20">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
              Horário de Funcionamento
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-white/20">
                <span className="text-white font-medium text-base">Segunda - Sexta</span>
                <span className="text-white/90 text-base">13h - 19h</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-white/20">
                <span className="text-white font-medium text-base">Sábado</span>
                <span className="text-white/90 text-base">8h - 15h</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-white font-medium text-base">Domingo</span>
                <span className="text-white/90 text-base">Fechado</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white/10 rounded-xl">
              <p className="text-white/90 text-sm text-center">
                💡 <strong>Dica:</strong> Agende com antecedência para garantir seu horário preferido!
              </p>
            </div>
          </div>
        </div>

        {/* Botão de ação */}
        <div className="flex justify-center mt-12">
          <Button
            onClick={handleWhatsApp}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-300"
            aria-label="Contatar via WhatsApp"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
