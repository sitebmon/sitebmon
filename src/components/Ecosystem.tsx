import React from 'react';
import { Smartphone, Globe, Shield, Zap, Users, Building, HeartHandshake, GraduationCap, CreditCard, DollarSign, Plane, UserCheck, Truck, Wheat, Gamepad2, Banknote, Car, ShoppingBag, MapPin, Phone, Scale } from 'lucide-react';

const Ecosystem: React.FC = () => {
  const [showAppPopup, setShowAppPopup] = React.useState(false);

  const appFeatures = [
    { icon: <Shield className="w-6 h-6" />, text: "Identidade soberana no bolso" },
    { icon: <CreditCard className="w-6 h-6" />, text: "Conta digital" },
    { icon: <DollarSign className="w-6 h-6" />, text: "Câmbio" },
    { icon: <Plane className="w-6 h-6" />, text: "Transferência internacional" },
    { icon: <CreditCard className="w-6 h-6" />, text: "Cartão digital" },
    { icon: <UserCheck className="w-6 h-6" />, text: "Proteção de redes sociais" },
    { icon: <Zap className="w-6 h-6" />, text: "Pagamentos multimoeda (BRL, USD, BTC, ETH)" },
    { icon: <Shield className="w-6 h-6" />, text: "Cofre biométrico e contratos invioláveis" },
    { icon: <Users className="w-6 h-6" />, text: "Painel antifraude pessoal com alertas" }
  ];

  const platformFeatures = [
    { icon: <Building className="w-6 h-6" />, text: "Integração com ERPs, bancos, marketplaces" },
    { icon: <Truck className="w-6 h-6" />, text: "Logística" },
    { icon: <Wheat className="w-6 h-6" />, text: "Agronegócio" },
    { icon: <Gamepad2 className="w-6 h-6" />, text: "Jogos" },
    { icon: <Banknote className="w-6 h-6" />, text: "Serviços financeiros" },
    { icon: <Car className="w-6 h-6" />, text: "Mobilidade" },
    { icon: <ShoppingBag className="w-6 h-6" />, text: "Varejo" },
    { icon: <MapPin className="w-6 h-6" />, text: "Turismo" },
    { icon: <Phone className="w-6 h-6" />, text: "Telecomunicações" },
    { icon: <Scale className="w-6 h-6" />, text: "Setor jurídico" },
    { icon: <HeartHandshake className="w-6 h-6" />, text: "Aplicações em saúde e educação" },
    { icon: <Globe className="w-6 h-6" />, text: "API de autenticação multifatorial" },
    { icon: <GraduationCap className="w-6 h-6" />, text: "Conformidade com LGPD, GDPR, ISO" },
    { icon: <Shield className="w-6 h-6" />, text: "Score de crédito Biométricos/Biogenético" },
    { icon: <Zap className="w-6 h-6" />, text: "BioKYC para Criptomoedas e Defi" }
  ];

  return (
    <section id="app" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                O Ecossistema BlockMoney
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Um App Para Você. Uma Infraestrutura Para o Mundo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* App BlockMoney (PF e PJ) */}
            <div className="group bg-gray-900/50 border border-gray-700 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="inline-flex p-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  App BlockMoney
                </h3>
                <p className="text-gray-400">Para Pessoas Físicas e Jurídicas</p>
              </div>

              <div className="space-y-4">
                {appFeatures.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-500/10 transition-colors"
                  >
                    <div className="text-green-400">
                      {feature.icon}
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-semibold py-3 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 shadow-lg shadow-cyan-500/25">
                <span onClick={() => setShowAppPopup(true)}>
                  Baixar o App
                </span>
              </button>
            </div>

            {/* Plataforma Web + API Aberta */}
            <div className="group bg-gray-900/50 border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="inline-flex p-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Plataforma Web + API Aberta
                </h3>
                <p className="text-gray-400">Para Empresas e Governos</p>
              </div>

              <div className="space-y-4">
                {platformFeatures.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-500/10 transition-colors"
                  >
                    <div className="text-blue-400">
                      {feature.icon}
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:transform hover:-translate-y-1 shadow-lg shadow-blue-500/25">
                <a 
                  href="https://wa.me/5596981045274?text=Olá! Gostaria de solicitar integração com a API da BlockMoney para minha empresa." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  Solicitar Integração
                </a>
              </button>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full px-8 py-4">
              <Shield className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-semibold text-white">
                Para quem precisa de segurança, privacidade e autonomia real.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* App Development Popup */}
      {showAppPopup && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-md w-full relative">
            <button
              onClick={() => setShowAppPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
            
            <div className="text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl mb-6">
                <Smartphone className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                App em Desenvolvimento
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Nosso App está sendo desenvolvido, por favor aguarde!
              </p>
              
              <div className="flex items-center justify-center gap-2 text-cyan-400 mb-6">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-200"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-400"></div>
              </div>
              
              <button
                onClick={() => setShowAppPopup(false)}
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-semibold py-3 rounded-lg transition-all duration-300"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Ecosystem;