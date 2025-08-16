import React from 'react';
import { X, Check, Shield, Dna, Cloud, FileSignature, Zap } from 'lucide-react';

const Comparison: React.FC = () => {
  const comparisons = [
    {
      issue: "Fraudes crescentes",
      traditional: "Senhas frágeis",
      blockmoney: "BAMP com biometria combinada e contínua",
      icon: <Shield className="w-6 h-6" />
    },
    {
      issue: "Clonagem de identidade",
      traditional: "Selfies manipuladas",
      blockmoney: "BioSign Key com IA + DNA real (premium)",
      icon: <Dna className="w-6 h-6" />
    },
    {
      issue: "Dados vulneráveis",
      traditional: "Armazenados na nuvem",
      blockmoney: "Dados criptografados localmente no dispositivo",
      icon: <Cloud className="w-6 h-6" />
    },
    {
      issue: "Assinaturas frágeis",
      traditional: "Digitais ou cliques",
      blockmoney: "Assinatura biométrica com identidade real",
      icon: <FileSignature className="w-6 h-6" />
    },
    {
      issue: "Integração limitada",
      traditional: "APIs legadas e fechadas",
      blockmoney: "Plataforma com APIs abertas, rápidas e plugáveis",
      icon: <Zap className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                O Que Nos Torna Incomparáveis.
              </span>
            </h2>
          </div>

          {/* Comparison Table */}
          <div className="space-y-8">
            {/* Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Desafio</h3>
                <p className="text-gray-400">Problemas atuais do mercado</p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-red-400 mb-2">Soluções Tradicionais</h3>
                <p className="text-gray-400">Abordagens antigas e limitadas</p>
              </div>
              <div className="text-center lg:text-right">
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">BlockMoney</h3>
                <p className="text-gray-400">Tecnologia revolucionária</p>
              </div>
            </div>

            {/* Comparison Rows */}
            {comparisons.map((item, index) => (
              <div 
                key={index}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 bg-gray-900/30 border border-gray-800 rounded-xl hover:border-cyan-500/30 transition-all duration-300"
              >
                {/* Issue */}
                <div className="flex items-center gap-4">
                  <div className="text-blue-400">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">{item.issue}</h4>
                  </div>
                </div>

                {/* Traditional Solution */}
                <div className="flex items-center gap-4 lg:justify-center">
                  <X className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <span className="text-gray-300">{item.traditional}</span>
                </div>

                {/* BlockMoney Solution */}
                <div className="flex items-center gap-4 lg:justify-end lg:text-right">
                  <Check className="w-6 h-6 text-cyan-400 flex-shrink-0 lg:order-2" />
                  <span className="text-cyan-300 font-medium">{item.blockmoney}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-gray-800">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-400 mb-2">0%</div>
              <div className="text-gray-400">Eficácia das soluções antigas contra IA</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">99.9%</div>
              <div className="text-gray-400">Precisão da BlockMoney</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">∞</div>
              <div className="text-gray-400">Possibilidades de integração</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;