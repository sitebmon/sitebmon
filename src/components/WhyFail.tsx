import React from 'react';
import { X, Key, Eye, Cloud, ArrowRight } from 'lucide-react';

const WhyFail: React.FC = () => {
  const failures = [
    {
      icon: <Key className="w-8 h-8" />,
      title: "Senhas frágeis",
      description: "são esquecidas ou vazadas"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Tokens são clonáveis",
      description: "facilmente replicados por criminosos"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Biometrias isoladas",
      description: "podem ser burladas com tecnologia"
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Dados em nuvem",
      description: "expõem vulnerabilidades críticas"
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Tecnologias do Passado{' '}
              <span className="text-red-400">Não Protegem o Presente.</span>
            </h2>
          </div>

          {/* Failures Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {failures.map((failure, index) => (
              <div 
                key={index}
                className="group bg-black/50 border border-gray-700 rounded-xl p-6 hover:border-red-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <X className="w-6 h-6 text-red-400" />
                  <div className="text-red-400 group-hover:scale-110 transition-transform duration-300">
                    {failure.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {failure.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {failure.description}
                </p>
              </div>
            ))}
          </div>

          {/* Solution Teaser */}
          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-full px-8 py-4">
              <ArrowRight className="w-6 h-6 text-green-400" />
              <span className="text-xl font-semibold text-white">
                A BlockMoney substitui o sistema, em vez de apenas remendar.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyFail;