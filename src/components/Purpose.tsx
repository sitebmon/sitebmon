import React from 'react';
import { MapPin, Heart, Globe, Award, Building, Scale, Instagram } from 'lucide-react';

const Purpose: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Tecnologia Com Raízes Amazônicas.
              </span>
              <br />
              <span className="text-white">Visão Continental.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Story */}
            <div>
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-8">
                  <MapPin className="w-8 h-8 text-cyan-400" />
                  <span className="text-xl font-semibold text-cyan-400">Norte do Brasil</span>
                </div>

                <p className="text-lg text-gray-300 leading-relaxed">
                  A BlockMoney nasceu no Norte do Brasil, onde fraude, exclusão digital e insegurança 
                  são desafios diários. Aqui, entendemos na prática o que significa não ter acesso 
                  a serviços digitais seguros.
                </p>

                <p className="text-lg text-gray-300 leading-relaxed">
                  Levamos soberania digital para quem mais precisa, com uma proposta inclusiva, 
                  transparente e feita especialmente para a América Latina.
                </p>

                <div className="flex items-center gap-4 mt-8">
                  <Heart className="w-6 h-6 text-red-400" />
                  <span className="text-gray-300">
                    Tecnologia com propósito social e impacto real
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <Globe className="w-6 h-6 text-blue-400" />
                  <span className="text-gray-300">
                    Expandindo para toda a América Latina
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side - Badge and Values */}
            <div>
              {/* Main Badge */}
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/50 rounded-2xl p-8 mb-8 text-center transform hover:scale-105 transition-transform duration-300">
                <Award className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                <div className="text-2xl font-bold text-white mb-2">
                  100% Brasileira
                </div>
                <div className="text-lg text-cyan-400 font-semibold">
                  Pronta Para o Mundo
                </div>
              </div>

              {/* Values */}
              <div className="space-y-4">
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-cyan-500/50 transition-colors">
                  <h4 className="text-lg font-semibold text-white mb-2">Inclusão Digital</h4>
                  <p className="text-gray-400">
                    Tecnologia acessível para todos, independente da localização ou condição social.
                  </p>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-blue-500/50 transition-colors">
                  <h4 className="text-lg font-semibold text-white mb-2">Transparência</h4>
                  <p className="text-gray-400">
                    Código aberto e processos transparentes para construir confiança real.
                  </p>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors">
                  <h4 className="text-lg font-semibold text-white mb-2">Soberania</h4>
                  <p className="text-gray-400">
                    Você tem controle total sobre sua identidade e dados pessoais.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div id="empresa" className="mt-16 pt-16 border-t border-gray-800 text-center">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-8">Informações Corporativas</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Empresa */}
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Building className="w-6 h-6 text-cyan-400" />
                    <h4 className="text-xl font-semibold text-cyan-400">Empresa</h4>
                  </div>
                  <div className="text-center">
                    <p className="text-white font-semibold text-lg mb-2">
                      BLOCKMONEY SOLUÇÕES EM TECNOLOGIA E PAGAMENTOS LTDA
                    </p>
                    <p className="text-gray-400">
                      CNPJ: 59.469.856/0001-53
                    </p>
                  </div>
                </div>

                {/* Equipe Jurídica */}
                <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Scale className="w-6 h-6 text-blue-400" />
                    <h4 className="text-xl font-semibold text-blue-400">Equipe Jurídica</h4>
                  </div>
                  <div className="space-y-4">
                    {/* Antônio Deuzimar */}
                    <div className="text-center">
                      <p className="text-white font-semibold mb-1">
                        ANTÔNIO DEUZIMAR CARDOSO DE CASTRO JÚNIOR
                      </p>
                      <p className="text-cyan-400 text-sm mb-2">
                        OAB/CE nº 53.765
                      </p>
                      <a 
                        href="https://www.instagram.com/deuzimar_cardoso/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors text-sm"
                      >
                        <Instagram className="w-4 h-4" />
                        @deuzimar_cardoso
                      </a>
                    </div>

                    {/* Douglas Rodrigues */}
                    <div className="text-center pt-4 border-t border-gray-700">
                      <p className="text-white font-semibold mb-1">
                        DOUGLAS RODRIGUES RAMOS
                      </p>
                      <p className="text-cyan-400 text-sm mb-2">
                        OAB/CE nº 53.694
                      </p>
                      <a 
                        href="https://www.instagram.com/doug_rodgs?igsh=eDNjcWJmdng1Z2Rq" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors text-sm"
                      >
                        <Instagram className="w-4 h-4" />
                        @doug_rodgs
                      </a>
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

export default Purpose;