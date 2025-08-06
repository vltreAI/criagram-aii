import React from 'react';
import { Sparkles, Home, Zap, Bot, CalendarDays, CreditCard, LogIn, Settings } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="fixed top-0 w-full bg-black/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-white" />
            <h1 className="text-xl font-bold text-white">CriaGram AI</h1>
          </div>
          
          <nav className="flex items-center space-x-6">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                activeTab === 'home' 
                  ? 'bg-gray-800 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-900'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Início</span>
            </button>
            
            <button
              onClick={() => setActiveTab('generator')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                activeTab === 'generator'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-900'
              }`}
            >
              <Zap className="h-4 w-4" />
              <span>Gerar Conteúdo</span>
            </button>
            
            <button
              onClick={() => setActiveTab('agents')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                activeTab === 'agents'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-900'
              }`}
            >
              <Bot className="h-4 w-4" />
              <span>Agentes IA</span>
            </button>
            
            <button
              onClick={() => setActiveTab('calendar')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                activeTab === 'calendar'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-900'
              }`}
            >
              <CalendarDays className="h-4 w-4" />
              <span>Calendário</span>
            </button>
            
            <button
              onClick={() => setActiveTab('pricing')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                activeTab === 'pricing'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-900'
              }`}
            >
              <CreditCard className="h-4 w-4" />
              <span>Planos</span>
            </button>
            
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                activeTab === 'settings'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-900'
              }`}
            >
              <Settings className="h-4 w-4" />
              <span>Configurações</span>
            </button>
            
            <button
              onClick={() => setActiveTab('login')}
              className="bg-white text-black px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-gray-100 transition-colors text-sm"
            >
              <LogIn className="h-4 w-4" />
              <span>Entrar</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;