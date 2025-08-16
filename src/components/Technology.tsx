import React from 'react';
import { Brain, Shield, Cpu, Globe } from 'lucide-react';

const Technology: React.FC = () => {
  const technologies = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Nada armazenado na nuvem",
      description: "Todos os seus dados permanecem criptografados localmente no seu dispositivo."
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "IA que combina múltiplos fatores",
      description: "Inteligência artificial avançada analisa padrões biométricos únicos."
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Criptografia avançada local",
      description: "Processamento seguro sem exposição de dados sensíveis."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Validação por oráculos descentralizados",
      description: "Rede distribuída garante integridade e transparência."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Tecnologia Além da Promessa
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Privacidade Real. Inteligência Artificial. Identidade Inquebrável.
            </p>
          </div>

          {/* Technologies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {technologies.map((tech, index) => (
              <div 
                key={index}
                className="group bg-gray-900/50 border border-gray-700 rounded-xl p-8 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className="text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {tech.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                  {tech.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full px-8 py-4">
              <Shield className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-semibold text-white">
                Controle absoluto nas mãos do usuário.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;