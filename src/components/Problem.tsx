import React from 'react';
import { AlertTriangle, TrendingUp, Users, ShieldAlert } from 'lucide-react';

const Problem: React.FC = () => {
  const problems = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      stat: "+4 Milhões",
      description: "de tentativas de fraude de identidade em 2024"
    },
    {
      icon: <ShieldAlert className="w-8 h-8" />,
      stat: "Tokens clonados",
      description: "selfies manipuladas, senhas esquecidas"
    },
    {
      icon: <Users className="w-8 h-8" />,
      stat: "80%",
      description: "das empresas já sofreram acessos indevidos"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              As Fraudes Digitais Crescem.{' '}
              <span className="text-red-400">As Soluções Antigas Estão Morrendo.</span>
            </h2>
          </div>

          {/* Problems Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {problems.map((problem, index) => (
              <div 
                key={index}
                className="group bg-gray-900/50 border border-gray-800 rounded-xl p-8 hover:border-red-500/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className="text-red-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {problem.icon}
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {problem.stat}
                </div>
                <p className="text-gray-400 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>

          {/* Research Image and Alert */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://i.ibb.co/cS3bz6cx/pesquisa-falta-converter-png.png"
                alt="Pesquisa sobre fraudes digitais"
                className="w-full h-auto rounded-xl shadow-2xl"
              />
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-r from-red-500/20 to-yellow-500/20 border border-red-500/30 rounded-xl p-8">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl font-bold text-red-400 mb-4">
                      A identidade digital virou alvo.
                    </h3>
                    <p className="text-xl text-white font-semibold">
                      E você está vulnerável.
                    </p>
                    <p className="text-gray-300 mt-4 leading-relaxed">
                      Cada dia que passa, criminosos digitais se tornam mais sofisticados. 
                      As soluções tradicionais não conseguem acompanhar essa evolução.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;