import React, { useEffect, useRef } from 'react';
import { Calendar, CheckCircle, Target, Building, Shield, Code, Rocket, Users } from 'lucide-react';

const Roadmap: React.FC = () => {
  const roadmapRef = useRef<HTMLDivElement>(null);

  const roadmapItems = [
    {
      period: "Fev – Mar 2025",
      title: "Constituição e Registro",
      icon: <Building className="w-6 h-6" />,
      content: [
        "Constituição jurídica",
        "Registro de patentes",
        "Registro da marca"
      ],
      color: "from-red-500 to-pink-600"
    },
    {
      period: "Abr – Mai 2025",
      title: "Estrutura Legal",
      icon: <Shield className="w-6 h-6" />,
      content: [
        "Estruturação jurídica",
        "Adequação à LGPD",
        "Políticas de compliance"
      ],
      color: "from-purple-500 to-indigo-600"
    },
    {
      period: "Jun – Ago 2025",
      title: "Arquitetura do Produto",
      icon: <Target className="w-6 h-6" />,
      content: [
        "Projeto da arquitetura técnica",
        "UX e design do produto",
        "Parcerias estratégicas"
      ],
      color: "from-blue-500 to-cyan-600"
    },
    {
      period: "Set – Nov 2025",
      title: "Captação e Desenvolvimento Técnico",
      icon: <Users className="w-6 h-6" />,
      content: [
        "Rodada de captação",
        "Parcerias com laboratórios credenciados (ANVISA)",
        "Montagem da equipe técnica"
      ],
      color: "from-cyan-500 to-teal-600"
    },
    {
      period: "Dez 2025 – Mar 2026",
      title: "Desenvolvimento da Solução",
      icon: <Code className="w-6 h-6" />,
      content: [
        "Desenvolvimento do App",
        "Construção da Plataforma e APIs",
        "Testes internos e validação técnica"
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      period: "Abril 2026",
      title: "Testes Beta",
      icon: <CheckCircle className="w-6 h-6" />,
      content: [
        "Testes com usuários reais",
        "Validação dos contratos biométricos em ambiente real"
      ],
      color: "from-yellow-500 to-orange-600"
    },
    {
      period: "Maio 2026",
      title: "Lançamento e Expansão",
      icon: <Rocket className="w-6 h-6" />,
      content: [
        "Lançamento oficial do produto",
        "Campanha nacional de divulgação",
        "Início do plano de expansão"
      ],
      color: "from-orange-500 to-red-600"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = roadmapRef.current?.querySelectorAll('.roadmap-item');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={roadmapRef}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-full px-6 py-3 backdrop-blur-sm mb-6">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold tracking-wide text-sm">
                CRONOGRAMA DE DESENVOLVIMENTO
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Roadmap do Projeto
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Nossa jornada para revolucionar a identidade digital no Brasil e América Latina
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line - Desktop */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-600 h-full rounded-full shadow-lg shadow-cyan-500/50" />
            
            {/* Vertical Line - Mobile */}
            <div className="lg:hidden absolute left-8 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-600 h-full rounded-full shadow-lg shadow-cyan-500/50" />

            {/* Timeline Items */}
            <div className="space-y-12 lg:space-y-16">
              {roadmapItems.map((item, index) => (
                <div
                  key={index}
                  className={`roadmap-item opacity-0 transition-all duration-700 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex flex-col lg:flex lg:items-center lg:gap-12`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 lg:left-1/2 lg:transform lg:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full border-4 border-black shadow-lg shadow-cyan-500/50 z-10 hover:scale-125 transition-transform duration-300 cursor-pointer" />

                  {/* Content Card */}
                  <div className={`ml-16 lg:ml-0 lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    {/* Period Badge */}
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 bg-gradient-to-r ${item.color} text-white shadow-lg`}>
                      <Calendar className="w-4 h-4" />
                      {item.period}
                    </div>

                    {/* Card */}
                    <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 shadow-xl">
                      <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${item.color} ${index % 2 === 0 ? 'lg:order-2' : ''}`}>
                          <div className="text-white">
                            {item.icon}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-white">
                          {item.title}
                        </h3>
                      </div>

                      <ul className="space-y-2">
                        {item.content.map((contentItem, contentIndex) => (
                          <li
                            key={contentIndex}
                            className="flex items-start gap-3 text-gray-300"
                          >
                            <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                            <span>{contentItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Spacer for desktop layout */}
                  <div className="hidden lg:block lg:w-5/12" />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16 pt-16 border-t border-gray-800">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full px-8 py-4">
              <Rocket className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-semibold text-white">
                Acompanhe nossa jornada rumo ao futuro da identidade digital
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-fade-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        
        .roadmap-item {
          transform: translateY(20px);
        }
      `}</style>
    </section>
  );
};

export default Roadmap;