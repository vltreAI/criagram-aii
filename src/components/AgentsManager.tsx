import React, { useState } from 'react';
import { Bot, MessageCircle, Users, Settings, Plus, Edit3, Play, Pause, Trash2, Eye, ChevronRight } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  type: 'comments' | 'dm' | 'qualification';
  status: 'active' | 'paused';
  prompt: string;
  messageFlow: string[];
  stats: {
    interactions: number;
    conversions: number;
    responseRate: number;
  };
}

const AgentsManager: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: '1',
      name: 'Agente de Comentários',
      type: 'comments',
      status: 'active',
      prompt: 'Responda aos comentários de forma amigável e engajadora. Sempre agradeça e faça uma pergunta para manter a conversa.',
      messageFlow: [
        'Obrigado pelo comentário! 😊',
        'Que bom que você gostou do conteúdo!',
        'Tem alguma dúvida específica sobre o tema?'
      ],
      stats: { interactions: 1247, conversions: 89, responseRate: 94.2 }
    },
    {
      id: '2',
      name: 'Qualificador de Leads',
      type: 'qualification',
      status: 'active',
      prompt: 'Qualifique leads através de perguntas estratégicas. Identifique necessidades e direcione para a solução adequada.',
      messageFlow: [
        'Olá! Vi que você tem interesse no nosso conteúdo 👋',
        'Para te ajudar melhor, qual é o seu maior desafio atual?',
        'Baseado no que você me contou, tenho uma sugestão perfeita!'
      ],
      stats: { interactions: 892, conversions: 156, responseRate: 87.5 }
    }
  ]);

  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  const getAgentTypeLabel = (type: string) => {
    const labels = {
      'comments': 'Comentários',
      'dm': 'Mensagens Diretas',
      'qualification': 'Qualificação de Leads'
    };
    return labels[type as keyof typeof labels];
  };

  const getAgentIcon = (type: string) => {
    const icons = {
      'comments': MessageCircle,
      'dm': MessageCircle,
      'qualification': Users
    };
    const Icon = icons[type as keyof typeof icons];
    return <Icon className="h-5 w-5" />;
  };

  const toggleAgentStatus = (agentId: string) => {
    setAgents(agents.map(agent => 
      agent.id === agentId 
        ? { ...agent, status: agent.status === 'active' ? 'paused' : 'active' }
        : agent
    ));
  };

  const openAgentConfig = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsConfigOpen(true);
  };

  const saveAgentConfig = () => {
    if (selectedAgent) {
      setAgents(agents.map(agent => 
        agent.id === selectedAgent.id ? selectedAgent : agent
      ));
      setIsConfigOpen(false);
      setSelectedAgent(null);
    }
  };

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Bot className="h-16 w-16 text-white mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-white mb-4">
            Agentes de Atendimento IA
          </h1>
          <p className="text-xl text-gray-400">
            Automatize respostas e qualifique leads no Instagram com inteligência artificial
          </p>
        </div>

        {!isConfigOpen ? (
          <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Interações Hoje</h3>
                  <MessageCircle className="h-6 w-6 text-gray-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">2,139</div>
                <div className="text-sm text-green-400">+12% vs ontem</div>
              </div>

              <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Leads Qualificados</h3>
                  <Users className="h-6 w-6 text-gray-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">245</div>
                <div className="text-sm text-green-400">+8% vs ontem</div>
              </div>

              <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Taxa de Resposta</h3>
                  <Bot className="h-6 w-6 text-gray-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">91.2%</div>
                <div className="text-sm text-green-400">+3% vs ontem</div>
              </div>
            </div>

            {/* Agents List */}
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Seus Agentes</h2>
                <button className="bg-white text-black px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-gray-100 transition-colors">
                  <Plus className="h-4 w-4" />
                  <span>Novo Agente</span>
                </button>
              </div>

              <div className="space-y-4">
                {agents.map((agent) => (
                  <div
                    key={agent.id}
                    className="bg-black border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-gray-800 rounded-xl">
                          {getAgentIcon(agent.type)}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                          <p className="text-gray-400 text-sm">{getAgentTypeLabel(agent.type)}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm text-gray-400">Interações</div>
                          <div className="text-lg font-semibold text-white">{agent.stats.interactions.toLocaleString()}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-400">Conversões</div>
                          <div className="text-lg font-semibold text-white">{agent.stats.conversions}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-400">Taxa Resposta</div>
                          <div className="text-lg font-semibold text-white">{agent.stats.responseRate}%</div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'bg-green-400' : 'bg-gray-500'}`}></div>
                        <span className={`text-sm ${agent.status === 'active' ? 'text-green-400' : 'text-gray-500'}`}>
                          {agent.status === 'active' ? 'Ativo' : 'Pausado'}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => toggleAgentStatus(agent.id)}
                          className="p-2 text-gray-400 hover:text-white transition-colors"
                        >
                          {agent.status === 'active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </button>
                        <button
                          onClick={() => openAgentConfig(agent)}
                          className="p-2 text-gray-400 hover:text-white transition-colors"
                        >
                          <Settings className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-white transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-400 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Agent Configuration Modal */
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsConfigOpen(false)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <ChevronRight className="h-5 w-5 rotate-180" />
                </button>
                <h2 className="text-2xl font-bold text-white">Configurar {selectedAgent?.name}</h2>
              </div>
              <button
                onClick={saveAgentConfig}
                className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Salvar Configurações
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Prompt Configuration */}
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-semibold text-white mb-4">
                    <Edit3 className="inline h-5 w-5 mr-2" />
                    Prompt do Agente
                  </label>
                  <textarea
                    value={selectedAgent?.prompt || ''}
                    onChange={(e) => setSelectedAgent(prev => prev ? {...prev, prompt: e.target.value} : null)}
                    rows={6}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none resize-none"
                    placeholder="Descreva como o agente deve se comportar e responder..."
                  />
                </div>

                <div>
                  <label className="block text-lg font-semibold text-white mb-4">
                    <MessageCircle className="inline h-5 w-5 mr-2" />
                    Configurações Avançadas
                  </label>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-black border border-gray-700 rounded-lg">
                      <div>
                        <div className="text-white font-medium">Resposta Automática</div>
                        <div className="text-gray-400 text-sm">Responder automaticamente aos comentários</div>
                      </div>
                      <div className="w-12 h-6 bg-gray-600 rounded-full relative cursor-pointer">
                        <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 transition-transform"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-black border border-gray-700 rounded-lg">
                      <div>
                        <div className="text-white font-medium">Delay de Resposta</div>
                        <div className="text-gray-400 text-sm">Simular tempo humano de resposta</div>
                      </div>
                      <select className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-1 text-white text-sm">
                        <option>1-3 minutos</option>
                        <option>3-5 minutos</option>
                        <option>5-10 minutos</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Flow Configuration */}
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-semibold text-white mb-4">
                    <Bot className="inline h-5 w-5 mr-2" />
                    Fluxo de Mensagens
                  </label>
                  <div className="space-y-3">
                    {selectedAgent?.messageFlow.map((message, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {index + 1}
                        </div>
                        <input
                          type="text"
                          value={message}
                          onChange={(e) => {
                            if (selectedAgent) {
                              const newFlow = [...selectedAgent.messageFlow];
                              newFlow[index] = e.target.value;
                              setSelectedAgent({...selectedAgent, messageFlow: newFlow});
                            }
                          }}
                          className="flex-1 bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                          placeholder={`Mensagem ${index + 1}`}
                        />
                        <button className="p-2 text-gray-400 hover:text-red-400 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button className="w-full border-2 border-dashed border-gray-700 rounded-lg py-4 text-gray-400 hover:border-gray-600 hover:text-white transition-colors flex items-center justify-center space-x-2">
                      <Plus className="h-4 w-4" />
                      <span>Adicionar Mensagem</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-white mb-4">
                    Preview do Fluxo
                  </label>
                  <div className="bg-black border border-gray-700 rounded-lg p-4 max-h-64 overflow-y-auto">
                    {selectedAgent?.messageFlow.map((message, index) => (
                      <div key={index} className="mb-3 last:mb-0">
                        <div className="bg-gray-800 rounded-lg p-3 max-w-xs">
                          <div className="text-white text-sm">{message}</div>
                        </div>
                        {index < selectedAgent.messageFlow.length - 1 && (
                          <div className="text-gray-500 text-xs mt-1 ml-2">↓ aguarda resposta</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentsManager;