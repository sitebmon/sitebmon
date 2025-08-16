import React, { useState } from 'react';
import { Building, User, Mail, Phone, FileText, Send, Shield, CheckCircle } from 'lucide-react';

const BusinessForms: React.FC = () => {
  const [activeForm, setActiveForm] = useState<'business' | 'individual'>('business');
  const [businessForm, setBusinessForm] = useState({
    companyName: '',
    cnpj: '',
    segment: '',
    customSegment: '',
    companySize: '',
    representativeName: '',
    position: '',
    email: '',
    phone: '',
    description: '',
    agreeTerms: false
  });

  const [individualForm, setIndividualForm] = useState({
    name: '',
    email: '',
    whatsapp: ''
  });

  const segments = [
    'Agronegócio', 'Educação', 'E-commerce', 'Energia e Utilities', 'Bens de Consumo',
    'Banco', 'Finanças / Fintech', 'Governo', 'Imobiliária', 'Infoprodutor',
    'Hospital', 'Clínica', 'Logística', 'Indústria e Manufatura', 'Mineração',
    'Saúde', 'Seguradora', 'Varejo', 'Tecnologia', 'Transporte',
    'Jogos e Games', 'Telecomunicações', 'Laboratório', 'Outro'
  ];

  const companySizes = [
    'Até 10 colaboradores', 'Até 50 colaboradores', 'Até 100 colaboradores',
    'Até 200 colaboradores', 'Até 500 colaboradores', 'Até 1.000 colaboradores',
    'Até 5.000 colaboradores', 'Até 10.000 colaboradores', 'Até 50.000 colaboradores',
    'Até 100.000 colaboradores', 'Mais de 100.000 colaboradores'
  ];

  const handleBusinessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare email content
    const emailSubject = encodeURIComponent('Nova Proposta de Parceria - Empresa');
    const emailBody = encodeURIComponent(`
NOVA PROPOSTA DE PARCERIA - EMPRESA

INFORMAÇÕES DA EMPRESA:
Nome da Empresa: ${businessForm.companyName}
CNPJ: ${businessForm.cnpj}
Segmento de Atuação: ${businessForm.segment}${businessForm.segment === 'Outro' ? ` - ${businessForm.customSegment}` : ''}
Porte da Empresa: ${businessForm.companySize}

INFORMAÇÕES DO REPRESENTANTE:
Nome Completo: ${businessForm.representativeName}
Cargo/Função: ${businessForm.position}
Email: ${businessForm.email}
Telefone/WhatsApp: ${businessForm.phone}

COMO PODEMOS AJUDAR:
${businessForm.description}

CONFIRMAÇÃO:
Concordou com os termos: ${businessForm.agreeTerms ? 'Sim' : 'Não'}

Data/Hora: ${new Date().toLocaleString('pt-BR')}
    `);
    
    // Open email client
    window.open(`mailto:contatobmon@gmail.com?subject=${emailSubject}&body=${emailBody}`);
  };

  const handleIndividualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare email content
    const emailSubject = encodeURIComponent('Nova Solicitação - Pessoa Física');
    const emailBody = encodeURIComponent(`
NOVA SOLICITAÇÃO - PESSOA FÍSICA

INFORMAÇÕES PESSOAIS:
Nome Completo: ${individualForm.name}
Email: ${individualForm.email}
WhatsApp: ${individualForm.whatsapp}

Data/Hora: ${new Date().toLocaleString('pt-BR')}
    `);
    
    // Open email client
    window.open(`mailto:contatobmon@gmail.com?subject=${emailSubject}&body=${emailBody}`);
  };

  return (
    <section id="contato" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Traga a sua empresa para a BMon
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Junte-se à revolução da identidade digital. Escolha a opção que melhor se adequa ao seu perfil.
            </p>
          </div>

          {/* Form Toggle */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-2 flex">
              <button
                onClick={() => setActiveForm('business')}
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeForm === 'business'
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Building className="w-5 h-5 inline mr-2" />
                Empresas
              </button>
              <button
                onClick={() => setActiveForm('individual')}
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeForm === 'individual'
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <User className="w-5 h-5 inline mr-2" />
                Pessoa Física
              </button>
            </div>
          </div>

          {/* Business Form */}
          {activeForm === 'business' && (
            <div className="max-w-4xl mx-auto">
              <form onSubmit={handleBusinessSubmit} className="space-y-8">
                <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Building className="w-6 h-6 text-cyan-400" />
                    Informações da Empresa
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Nome da Empresa *
                      </label>
                      <input
                        type="text"
                        required
                        value={businessForm.companyName}
                        onChange={(e) => setBusinessForm({...businessForm, companyName: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="Digite o nome da empresa"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        CNPJ *
                      </label>
                      <input
                        type="text"
                        required
                        value={businessForm.cnpj}
                        onChange={(e) => setBusinessForm({...businessForm, cnpj: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="00.000.000/0000-00"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Segmento de Atuação *
                      </label>
                      <select
                        required
                        value={businessForm.segment}
                        onChange={(e) => setBusinessForm({...businessForm, segment: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      >
                        <option value="">Selecione um segmento</option>
                        {segments.map((segment) => (
                          <option key={segment} value={segment}>{segment}</option>
                        ))}
                      </select>
                    </div>

                    {businessForm.segment === 'Outro' && (
                      <div>
                        <label className="block text-white font-semibold mb-2">
                          Especifique o Segmento *
                        </label>
                        <input
                          type="text"
                          required
                          value={businessForm.customSegment}
                          onChange={(e) => setBusinessForm({...businessForm, customSegment: e.target.value})}
                          className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                          placeholder="Digite o segmento"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Porte da Empresa *
                      </label>
                      <select
                        required
                        value={businessForm.companySize}
                        onChange={(e) => setBusinessForm({...businessForm, companySize: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      >
                        <option value="">Selecione o porte</option>
                        {companySizes.map((size) => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <User className="w-6 h-6 text-blue-400" />
                    Informações do Representante
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={businessForm.representativeName}
                        onChange={(e) => setBusinessForm({...businessForm, representativeName: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="Digite o nome completo"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Cargo / Função *
                      </label>
                      <input
                        type="text"
                        required
                        value={businessForm.position}
                        onChange={(e) => setBusinessForm({...businessForm, position: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="Digite o cargo ou função"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={businessForm.email}
                        onChange={(e) => setBusinessForm({...businessForm, email: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="email@empresa.com"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Telefone com DDD / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={businessForm.phone}
                        onChange={(e) => setBusinessForm({...businessForm, phone: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <FileText className="w-6 h-6 text-purple-400" />
                    Como Podemos Ajudar Sua Empresa?
                  </h3>
                  
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Descreva brevemente como a BlockMoney pode apoiar sua operação, setor ou estratégia digital:
                    </label>
                    <textarea
                      value={businessForm.description}
                      onChange={(e) => setBusinessForm({...businessForm, description: e.target.value})}
                      rows={4}
                      className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                      placeholder="Conte-nos sobre seus desafios e como podemos ajudar..."
                    />
                  </div>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    Confirmação de Interesse
                  </h3>
                  
                  <div className="flex items-start gap-3 mb-6">
                    <input
                      type="checkbox"
                      id="agreeTerms"
                      required
                      checked={businessForm.agreeTerms}
                      onChange={(e) => setBusinessForm({...businessForm, agreeTerms: e.target.checked})}
                      className="mt-1 w-5 h-5 text-cyan-400 bg-black/50 border-gray-600 rounded focus:ring-cyan-400 focus:ring-2"
                    />
                    <label htmlFor="agreeTerms" className="text-gray-300 leading-relaxed">
                      <Shield className="w-4 h-4 inline mr-2 text-cyan-400" />
                      Ao enviar este formulário, declaro estar ciente de que a equipe da BlockMoney poderá entrar em contato para fins institucionais e comerciais. Os dados informados serão protegidos conforme a LGPD e não serão compartilhados com terceiros. *
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold py-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-cyan-500/25"
                  >
                    <Send className="w-5 h-5 inline mr-2" />
                    ENVIAR PROPOSTA DE PARCERIA
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Individual Form */}
          {activeForm === 'individual' && (
            <div className="max-w-2xl mx-auto">
              <form onSubmit={handleIndividualSubmit} className="space-y-8">
                <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <User className="w-6 h-6 text-cyan-400" />
                    Informações Pessoais
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={individualForm.name}
                        onChange={(e) => setIndividualForm({...individualForm, name: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="Digite seu nome completo"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={individualForm.email}
                        onChange={(e) => setIndividualForm({...individualForm, email: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="seu@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-semibold mb-2">
                        WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={individualForm.whatsapp}
                        onChange={(e) => setIndividualForm({...individualForm, whatsapp: e.target.value})}
                        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-8 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold py-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-cyan-500/25"
                  >
                    <Send className="w-5 h-5 inline mr-2" />
                    ENVIAR SOLICITAÇÃO
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BusinessForms;