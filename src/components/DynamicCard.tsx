import React from 'react';
import { CreditCard, RefreshCw, Fingerprint, Shield, Smartphone } from 'lucide-react';

const DynamicCard: React.FC = () => {
  const [showCardPopup, setShowCardPopup] = React.useState(false);

  const features = [
    {
      icon: <RefreshCw className="w-6 h-6" />,
      text: "Numeração rotativa a cada compra"
    },
    {
      icon: <Fingerprint className="w-6 h-6" />,
      text: "Confirmação biométrica em tempo real"
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      text: "Compatível com Apple Pay, Google Pay e Pix"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      text: "Dados sensíveis armazenados apenas no seu celular"
    }
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                O Cartão Que Se Protege Sozinho.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Card Image */}
            <div className="relative">
              <div className="relative group">
                <img 
                  src="https://i.ibb.co/chNv6LMP/imagem-cart-o-com-mulher-novo-1.png"
                  alt="Cartão Digital Dinâmico BlockMoney"
                  className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Animated Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 -z-10" />
              </div>
            </div>

            {/* Right Side - Features */}
            <div>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="group flex items-start gap-4 p-4 bg-gray-900/50 border border-gray-700 rounded-xl hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 p-2 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors">
                      <div className="text-cyan-400">
                        {feature.icon}
                      </div>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors">
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Security Badge */}
              <div className="mt-8 p-6 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <CreditCard className="w-8 h-8 text-cyan-400" />
                  <div>
                    <h4 className="text-xl font-semibold text-white">
                      Segurança Bancária Avançada
                    </h4>
                    <p className="text-gray-300">
                      Tecnologia que supera os padrões tradicionais do setor financeiro.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8">
                <button 
                  onClick={() => setShowCardPopup(true)}
                  className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-white font-semibold py-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-cyan-500/25"
                >
                  Solicitar Cartão Digital
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Development Popup */}
      {showCardPopup && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-md w-full relative">
            <button
              onClick={() => setShowCardPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
            
            <div className="text-center">
              <div className="inline-flex p-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl mb-6">
                <CreditCard className="w-12 h-12 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Cartão Virtual em Desenvolvimento
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Nosso cartão virtual está em desenvolvimento, por favor aguarde!
              </p>
              
              <div className="flex items-center justify-center gap-2 text-cyan-400 mb-6">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-200"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-400"></div>
              </div>
              
              <button
                onClick={() => setShowCardPopup(false)}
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

export default DynamicCard;