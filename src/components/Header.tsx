import React, { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAppPopup, setShowAppPopup] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-gray-800/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/1tjhCswt/nova-logo-converter.png" 
              alt="BlockMoney Logo" 
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-10">
            <a href="#app" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium tracking-wide">App</a>
            <a href="#app" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium tracking-wide">API</a>
            <a href="#empresa" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium tracking-wide">Empresa</a>
            <a href="#contato" className="text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium tracking-wide">Contato</a>
            <button 
              onClick={() => setShowAppPopup(true)}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transform hover:-translate-y-0.5"
            >
              Experimente o App
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">
            <div className="flex flex-col space-y-4">
              <a href="#app" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">App</a>
              <a href="#app" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">API</a>
              <a href="#empresa" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">Empresa</a>
              <a href="#contato" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">Contato</a>
              <button 
                onClick={() => setShowAppPopup(true)}
                className="bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black px-6 py-2 rounded-lg font-semibold transition-all duration-300 w-fit"
              >
                Experimente o App
              </button>
            </div>
          </nav>
        )}
      </div>
      </header>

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

export default Header;