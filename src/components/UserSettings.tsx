import React, { useState } from 'react';
import { User, Instagram, Sparkles, Bell, Shield, Globe, Moon, Palette, Save, Camera, Mail, Phone, MapPin } from 'lucide-react';

const UserSettings: React.FC = () => {
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'integrations', label: 'Integrações', icon: Instagram },
    { id: 'notifications', label: 'Notificações', icon: Bell },
    { id: 'privacy', label: 'Privacidade', icon: Shield },
    { id: 'appearance', label: 'Aparência', icon: Palette },
    { id: 'about', label: 'Sobre o App', icon: Sparkles },
  ];

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Configurações
          </h1>
          <p className="text-xl text-gray-400">
            Personalize sua experiência no CriaGram AI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-left ${
                      activeSection === section.id
                        ? 'bg-white text-black'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <section.icon className="h-5 w-5" />
                    <span className="font-medium">{section.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8">
              
              {activeSection === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Perfil do Usuário</h2>
                  
                  <div className="flex items-center space-x-6 mb-8">
                    <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center">
                      <Camera className="h-8 w-8 text-gray-400" />
                    </div>
                    <div>
                      <button className="bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                        Alterar Foto
                      </button>
                      <p className="text-gray-400 text-sm mt-2">JPG, PNG ou GIF. Máximo 5MB.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        placeholder="Seu nome"
                        className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="seu@email.com"
                        className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        placeholder="(11) 99999-9999"
                        className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Localização
                      </label>
                      <input
                        type="text"
                        placeholder="São Paulo, Brasil"
                        className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Bio
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Conte um pouco sobre você..."
                      className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex justify-end mt-8">
                    <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2">
                      <Save className="h-5 w-5" />
                      <span>Salvar Alterações</span>
                    </button>
                  </div>
                </div>
              )}

              {activeSection === 'integrations' && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Integrações</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-black border border-gray-700 rounded-xl p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                            <Instagram className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">Instagram</h3>
                            <p className="text-gray-400 text-sm">Conecte sua conta para publicações automáticas</p>
                          </div>
                        </div>
                        <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                          Conectar
                        </button>
                      </div>
                    </div>

                    <div className="bg-black border border-gray-700 rounded-xl p-6 opacity-60">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Globe className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">Facebook</h3>
                            <p className="text-gray-400 text-sm">Em breve</p>
                          </div>
                        </div>
                        <button className="bg-gray-700 text-gray-400 px-4 py-2 rounded-lg font-medium cursor-not-allowed">
                          Em Breve
                        </button>
                      </div>
                    </div>

                    <div className="bg-black border border-gray-700 rounded-xl p-6 opacity-60">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                            <Globe className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">YouTube</h3>
                            <p className="text-gray-400 text-sm">Em breve</p>
                          </div>
                        </div>
                        <button className="bg-gray-700 text-gray-400 px-4 py-2 rounded-lg font-medium cursor-not-allowed">
                          Em Breve
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Notificações</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-black border border-gray-700 rounded-lg">
                      <div>
                        <h3 className="text-white font-medium">Notificações Push</h3>
                        <p className="text-gray-400 text-sm">Receba notificações sobre posts agendados</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-black border border-gray-700 rounded-lg">
                      <div>
                        <h3 className="text-white font-medium">Email Marketing</h3>
                        <p className="text-gray-400 text-sm">Receba dicas e novidades por email</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'privacy' && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Privacidade & Segurança</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-black border border-gray-700 rounded-xl p-6">
                      <h3 className="text-white font-semibold mb-4">Dados da Conta</h3>
                      <div className="space-y-4">
                        <button className="w-full text-left bg-gray-800 hover:bg-gray-700 text-white p-4 rounded-lg transition-colors">
                          <div className="font-medium">Exportar Dados</div>
                          <div className="text-gray-400 text-sm">Baixe uma cópia dos seus dados</div>
                        </button>
                        <button className="w-full text-left bg-red-900 hover:bg-red-800 text-white p-4 rounded-lg transition-colors">
                          <div className="font-medium">Excluir Conta</div>
                          <div className="text-gray-400 text-sm">Remover permanentemente sua conta</div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'appearance' && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Aparência</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-black border border-gray-700 rounded-xl p-6">
                      <h3 className="text-white font-semibold mb-4">Tema</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <button className="bg-gray-800 border-2 border-white text-white p-4 rounded-lg">
                          <Moon className="h-6 w-6 mx-auto mb-2" />
                          <div className="font-medium">Escuro</div>
                        </button>
                        <button className="bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-lg transition-colors">
                          <div className="w-6 h-6 bg-white rounded-full mx-auto mb-2"></div>
                          <div className="font-medium">Claro</div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'about' && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Sobre o CriaGram AI</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-black border border-gray-700 rounded-xl p-6">
                      <div className="text-center mb-6">
                        <Sparkles className="h-16 w-16 text-white mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-2">CriaGram AI</h3>
                        <p className="text-gray-400">Versão 2.1.0</p>
                      </div>

                      <div className="space-y-4 text-center">
                        <p className="text-gray-300">
                          Sua plataforma de criação de conteúdo para Instagram powered by AI.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-4 mt-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-white">10k+</div>
                            <div className="text-gray-400 text-sm">Posts Criados</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-white">5k+</div>
                            <div className="text-gray-400 text-sm">Usuários Ativos</div>
                          </div>
                        </div>

                        <div className="flex justify-center space-x-4 mt-8">
                          <button className="bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                            Verificar Atualizações
                          </button>
                          <button className="bg-gray-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors">
                            Termos de Uso
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSettings; 