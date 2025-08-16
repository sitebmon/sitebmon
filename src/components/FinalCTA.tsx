import React, { useState } from 'react';
import { ArrowRight, Download, Code, MessageCircle } from 'lucide-react';

const FinalCTA: React.FC = () => {
  const [showAppPopup, setShowAppPopup] = useState(false);

  return (
    <>
      <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <h2 className="text-3xl md:text-6xl font-bold mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Reconquiste o Controle
            </span>
            <br />
            <span className="text-white">da Sua Identidade Agora.</span>
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Não espere ser a próxima vítima. A revolução da identidade digital começou. 
            Seja parte dela.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button 
              onClick={() => setShowAppPopup(true)}
              className="group bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transform hover:-translate-y-1"
            >
              <span className="flex items-center gap-3">
                <Download className="w-6 h-6" />
                Baixar o App
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            
            <a 
              href="https://wa.me/5596981045274?text=Olá! Gostaria de solicitar integração via API da BlockMoney para minha empresa."
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:-translate-y-1 inline-block"
            >
              <span className="flex items-center gap-3">
                <Code className="w-6 h-6" />
                Solicitar integração via API
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            
            <a 
              href="https://wa.me/5596981045274?text=Olá! Gostaria de falar com um especialista da BlockMoney."
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-gray-600 hover:border-cyan-500 text-white hover:text-cyan-400 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:bg-cyan-500/10 inline-block"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="w-6 h-6" />
                Falar com um especialista
              </span>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Instantâneo</div>
              <div className="text-gray-400">Setup em minutos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">Seguro</div>
              <div className="text-gray-400">Criptografia militar</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Suporte</div>
              <div className="text-gray-400">Equipe especializada 24/7</div>
            </div>
          </div>
        </div>
      </div>
      </section>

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
                <Download className="w-12 h-12 text-white" />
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
    </>
  );
};

export default FinalCTA;