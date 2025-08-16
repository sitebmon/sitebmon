import React from 'react';
import { FileSignature, Shield, Zap, CheckCircle } from 'lucide-react';

const BiometricContracts: React.FC = () => {
  const features = [
    {
      icon: <FileSignature className="w-6 h-6" />,
      text: "Cada assinatura é vinculada à sua BioSign Key exclusiva"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      text: "Prova de identidade: corpo, vida e comportamento"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      text: "Validade jurídica em constante evolução"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-white">Assine Com Quem Você É</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Não Com O Que Pode Ser Copiado.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Features */}
            <div>
              <div className="space-y-8">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="group flex items-start gap-4 p-4 rounded-xl hover:bg-green-500/10 transition-all duration-300"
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

              {/* CTA */}
              <div className="mt-12 p-6 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-cyan-400" />
                  <span className="text-xl font-semibold text-white">
                    Uma nova era de contratos inteligentes e intransferíveis.
                  </span>
                </div>
                <p className="text-gray-300">
                  Revolucione a forma como você assina documentos e estabelece acordos digitais.
                </p>
              </div>
            </div>

            {/* Right Side - Visual */}
            <div className="relative">
              <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="inline-flex p-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl mb-4">
                    <FileSignature className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Contrato Biométrico
                  </h3>
                  <p className="text-gray-400">
                    Assinatura Digital Genética
                  </p>
                </div>

                {/* Mock Contract Interface */}
                <div className="space-y-4">
                  <div className="bg-black/50 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
                      <span className="text-cyan-400 text-sm font-medium">Identidade Verificada</span>
                    </div>
                    <div className="text-gray-300 text-sm">
                      BioSign Key: Ativo • DNA Digital: Confirmado
                    </div>
                  </div>

                  <div className="bg-black/50 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                      <span className="text-blue-400 text-sm font-medium">Prova de Vida</span>
                    </div>
                    <div className="text-gray-300 text-sm">
                      Biometria Multifatorial: Confirmada
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg p-4">
                    <div className="text-center">
                      <CheckCircle className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                      <span className="text-white font-semibold">Contrato Assinado</span>
                    </div>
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

export default BiometricContracts;