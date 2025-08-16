import React, { useState } from 'react';
import { ArrowRight, Shield, Zap, ChevronDown, Download } from 'lucide-react';

const Hero: React.FC = () => {
  const [showAppPopup, setShowAppPopup] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }} 
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-60" />
        <div className="absolute top-40 right-32 w-1 h-1 bg-blue-400 rounded-full animate-pulse opacity-80" />
        <div className="absolute bottom-32 left-40 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-ping delay-1000 opacity-70" />
        <div className="absolute bottom-20 right-20 w-1 h-1 bg-blue-300 rounded-full animate-pulse delay-500 opacity-60" />
        <div className="absolute top-1/3 left-1/3 w-1 h-1 bg-cyan-500 rounded-full animate-ping delay-700 opacity-80" />
        <div className="absolute top-2/3 right-1/3 w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse delay-300 opacity-70" />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/90 to-black" />

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left space-y-8">
              
              {/* Tech Badge */}
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-full px-6 py-3 backdrop-blur-sm">
                <Shield className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-400 font-semibold tracking-wide text-sm">
                  TECNOLOGIA BLOCKCHAIN BRASILEIRA
                </span>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              </div>

              {/* Main Headline */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-white block mb-2">Sua Identidade</span>
                  <span className="text-white block mb-2">Digital</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500 block">
                    Agora é Sua.
                  </span>
                </h1>
              </div>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Proteção real contra fraudes digitais com{' '}
                <span className="text-cyan-400 font-semibold">biometria multifatorial</span>,{' '}
                <span className="text-blue-400 font-semibold">assinatura genética</span> e{' '}
                <span className="text-cyan-400 font-semibold">tecnologia blockchain</span> descentralizada.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-6">
                <button 
                  onClick={() => setShowAppPopup(true)}
                  className="group relative bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transform hover:-translate-y-1"
                >
                  <span className="relative flex items-center gap-3">
                    <Zap className="w-5 h-5" />
                    Experimente o App
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                
                <a 
                  href="https://wa.me/5596981045274?text=Olá! Gostaria de falar com a equipe da BlockMoney."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative border-2 border-cyan-400/40 hover:border-cyan-400 text-cyan-400 hover:text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:bg-cyan-400/10 backdrop-blur-sm inline-block"
                >
                  <span className="relative flex items-center gap-3">
                    <Shield className="w-5 h-5" />
                    Fale com nossa equipe
                  </span>
                </a>
              </div>
            </div>

            {/* Right Side - Hero Image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative max-w-md lg:max-w-lg w-full">
                {/* Main Image - sem glow effect */}
                <div className="relative z-10">
                  <img 
                    src="https://i.ibb.co/k6s9XwQw/novo-piloto-1.png"
                    alt="BlockMoney Technology"
                    className="w-full h-auto rounded-2xl hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl blur-2xl -z-10 opacity-40" />
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 pt-12 border-t border-gray-800/50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group cursor-pointer">
                <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                  100%
                </div>
                <div className="text-gray-400 font-medium">Tecnologia Brasileira</div>
                <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="text-center group cursor-pointer">
                <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                  0
                </div>
                <div className="text-gray-400 font-medium">Dados na Nuvem</div>
                <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="text-center group cursor-pointer">
                <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                  ∞
                </div>
                <div className="text-gray-400 font-medium">Segurança Real</div>
                <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
            <div className="flex flex-col items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer">
              <span className="text-sm font-medium">Descubra mais</span>
              <ChevronDown className="w-6 h-6 animate-bounce" />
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

export default Hero;