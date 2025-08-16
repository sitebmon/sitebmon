import React, { useState } from 'react';
import { Shield, Dna, Wifi, CreditCard, FileText } from 'lucide-react';

const Solution: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const solutions = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Protocolo BAMP",
      description: "Biometria multifatorial (digital, rosto, íris, voz, selfie com prova de vida)",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <Dna className="w-8 h-8" />,
      title: "BioSign Key",
      description: "Assinatura digital genética com IA + DNA digital",
      color: "from-cyan-400 to-blue-500"
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Autenticação Offline",
      description: "Funciona mesmo sem internet",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Pagamentos Seguros",
      description: "Cartão com numeração rotativa e confirmação biométrica",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Contratos Inteligentes",
      description: "Assinados com seu corpo",
      color: "from-teal-500 to-green-600"
    }
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Tecnologia de Autenticação Biológica.
              </span>
              <br />
              <span className="text-white">Inviolável.</span>
            </h2>
          </div>

          {/* Solutions Grid */}
          <div className="mb-16">
            {/* First row - 3 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {solutions.slice(0, 3).map((solution, index) => (
                <div 
                  key={index}
                  className={`group bg-gray-900/50 border border-gray-700 rounded-xl p-8 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl ${
                    hoveredCard === index ? 'scale-105' : ''
                  }`}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${solution.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {solution.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                    {solution.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {solution.description}
                  </p>
                </div>
              ))}
            </div>
            
            {/* Second row - 2 cards centered */}
            <div className="flex justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
                {solutions.slice(3, 5).map((solution, index) => (
                  <div 
                    key={index + 3}
                    className={`group bg-gray-900/50 border border-gray-700 rounded-xl p-8 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl ${
                      hoveredCard === index + 3 ? 'scale-105' : ''
                    }`}
                    onMouseEnter={() => setHoveredCard(index + 3)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${solution.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <div className="text-white">
                        {solution.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                      {solution.title}
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {solution.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mascot Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="relative group cursor-pointer">
                <img 
                  src="https://i.ibb.co/Gfp2X2Sm/Foto-mascote-futur-stica-falta-converter-certa.png"
                  alt="Mascote Futurística BlockMoney"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Interactive Speech Bubble */}
                <div className="absolute -top-4 -right-4 bg-green-500 text-black px-4 py-2 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                  "Ei, você está seguro comigo aqui."
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Seu Guia de Segurança Digital
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Nossa IA avançada combina múltiplos fatores biométricos para criar 
                uma identidade digital única e intransferível. Cada interação é 
                protegida por camadas de segurança que evoluem constantemente.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 font-medium">Sistema Ativo e Protegendo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;