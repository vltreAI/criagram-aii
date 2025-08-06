import React from 'react';
import { ArrowRight, Instagram } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveTab }) => {
  return (
    <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <Instagram className="h-16 w-16 text-white mx-auto mb-6" />
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Crie conteúdo que{' '}
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              vira viral
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            IA especializada em Instagram para criadores de conteúdo. Gere ideias, legendas, 
            roteiros e calendários personalizados para o seu nicho em segundos.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => setActiveTab('generator')}
            className="bg-white text-black px-8 py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors shadow-lg"
          >
            <span>Começar Gratuitamente</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button className="border border-gray-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-900 transition-colors">
            Ver Demonstração
          </button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-white mb-1">500K+</div>
            <div className="text-gray-400 text-sm">Conteúdos gerados</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">15K+</div>
            <div className="text-gray-400 text-sm">Criadores ativos</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">98%</div>
            <div className="text-gray-400 text-sm">Taxa de satisfação</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">2.5x</div>
            <div className="text-gray-400 text-sm">Aumento no engajamento</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;