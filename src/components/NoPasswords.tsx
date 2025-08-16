import React from 'react';
import { X, Eye, Fingerprint, Zap } from 'lucide-react';

const NoPasswords: React.FC = () => {
  const oldWay = [
    { icon: <X className="w-6 h-6" />, text: "Senhas complexas" },
    { icon: <X className="w-6 h-6" />, text: "Tokens físicos" },
    { icon: <X className="w-6 h-6" />, text: "Autenticações frágeis" }
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-red-400">Adeus Senhas.</span>{' '}
              <span className="text-red-400">Adeus Medo.</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Sua Identidade é Viva. E Está Só Com Você.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Old Way (What to forget) */}
            <div>
              <h3 className="text-2xl font-bold text-red-400 mb-8 flex items-center gap-3">
                <X className="w-8 h-8" />
                Esqueça Para Sempre:
              </h3>
              
              <div className="space-y-6">
                {oldWay.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg"
                  >
                    <div className="text-red-400">
                      {item.icon}
                    </div>
                    <span className="text-gray-300 text-lg line-through">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gray-900/50 border border-gray-700 rounded-xl">
                <p className="text-gray-400 italic">
                  "Não consigo mais lembrar de todas as minhas senhas... 
                  E tenho medo de que alguém acesse minhas contas."
                </p>
                <div className="text-red-400 text-sm mt-2">— Usuário típico em 2024</div>
              </div>
            </div>

            {/* Right Side - New Way */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-400 mb-8 flex items-center gap-3">
                <Zap className="w-8 h-8" />
                A Nova Realidade:
              </h3>

              <div className="space-y-6">
                <div className="group bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-6 hover:bg-cyan-500/20 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <Fingerprint className="w-8 h-8 text-cyan-400" />
                    <h4 className="text-xl font-semibold text-white">Biometria Contínua</h4>
                  </div>
                  <p className="text-gray-300">
                    Autenticação em tempo real baseada em quem você é, não no que você lembra.
                  </p>
                </div>

                <div className="group bg-blue-500/10 border border-blue-500/30 rounded-xl p-6 hover:bg-blue-500/20 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <Eye className="w-8 h-8 text-blue-400" />
                    <h4 className="text-xl font-semibold text-white">Prova de Vida</h4>
                  </div>
                  <p className="text-gray-300">
                    Verificação ativa que confirma sua presença e intenção real.
                  </p>
                </div>

                <div className="group bg-purple-500/10 border border-purple-500/30 rounded-xl p-6 hover:bg-purple-500/20 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <Zap className="w-8 h-8 text-purple-400" />
                    <h4 className="text-xl font-semibold text-white">Identidade Dinâmica</h4>
                  </div>
                  <p className="text-gray-300">
                    Nada fixo. Nada reutilizado. Nada vulnerável.
                  </p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl">
                <div className="text-center">
                  <Zap className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <h4 className="text-xl font-semibold text-white mb-2">
                    Segurança de verdade, todos os dias.
                  </h4>
                  <p className="text-gray-300">
                    Sua identidade evolui com você, mantendo-se sempre protegida.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoPasswords;