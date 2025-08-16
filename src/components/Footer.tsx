import React from 'react';
import { Linkedin, MessageSquare, Youtube, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Logo and Description */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <img 
                  src="https://i.ibb.co/1tjhCswt/nova-logo-converter.png" 
                  alt="BlockMoney Logo" 
                  className="h-10 w-auto"
                />
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md">
                Tecnologia brasileira de identidade digital biométrica. 
                Segurança real para um mundo digital mais seguro.
              </p>
              <div className="flex items-center gap-4 mt-6">
                <a 
                  href="https://www.linkedin.com/company/blockmoney-web-30/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a 
                  href="https://www.instagram.com/blockmoneyweb3.0?igsh=MWR4cTI1Z3gxNGdicA==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <MessageSquare className="w-6 h-6" />
                </a>
                <a 
                  href="https://x.com/Blockmoneyweb3?t=zh66OqW2Oj2pl2FU1FNZng&s=09" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.facebook.com/share/1ECCMh8n8C/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Produto</h4>
              <ul className="space-y-3">
                <li><a href="#app" className="text-gray-400 hover:text-cyan-400 transition-colors">App</a></li>
                <li><a href="#api" className="text-gray-400 hover:text-cyan-400 transition-colors">API</a></li>
                <li><a href="#empresa" className="text-gray-400 hover:text-cyan-400 transition-colors">Empresa</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#termos" className="text-gray-400 hover:text-cyan-400 transition-colors">Termos</a></li>
                <li><a href="#privacidade" className="text-gray-400 hover:text-cyan-400 transition-colors">Privacidade</a></li>
                <li><a href="#contato" className="text-gray-400 hover:text-cyan-400 transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-400 text-sm">
                © 2024 BlockMoney. Todos os direitos reservados.
              </div>
              
              <div className="text-center">
                <p className="text-cyan-400 font-semibold text-lg">
                  "BlockMoney é segurança de verdade."
                </p>
                <p className="text-gray-400 text-sm">
                  Para quem não aceita mais fingir que está protegido.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;