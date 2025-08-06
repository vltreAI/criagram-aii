import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Copy, RefreshCw, MessageCircle, User, Bot, Info } from 'lucide-react';
import UserProfile from './UserProfile';
import ContentOutput from './ContentOutput';

interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const ContentGenerator: React.FC = () => {
  const [userProfile, setUserProfile] = useState({
    niche: '',
    target_audience: '',
    objective: '',
    tone: '',
    posting_frequency: ''
  });
  
  const [activeContentType, setActiveContentType] = useState('ideas');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: 'Olá! Sou sua assistente de IA para criação de conteúdo. Como posso ajudar você hoje?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatGenerating, setIsChatGenerating] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const contentTypes = [
    { id: 'ideas', label: 'Ideias de Conteúdo', icon: Sparkles },
    { id: 'captions', label: 'Legendas', icon: Send },
    { id: 'reels', label: 'Roteiros Reels', icon: RefreshCw },
    { id: 'carousel', label: 'Carrosséis', icon: Copy },
  ];

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatGenerating) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: chatInput,
      sender: 'user',
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsChatGenerating(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: generateAIResponse(chatInput),
        sender: 'ai',
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, aiResponse]);
      setIsChatGenerating(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const responses = [
      'Ótima pergunta! Para criar conteúdo envolvente, é importante conhecer bem seu público-alvo. Você já definiu seu nicho?',
      'Entendi! Vou ajudar você com isso. Aqui estão algumas ideias baseadas no que você mencionou...',
      'Essa é uma estratégia interessante! Para Instagram, recomendo focar em conteúdo visual impactante. Que tipo de formato você prefere?',
      'Perfeito! Com base no seu nicho, posso sugerir algumas abordagens que funcionam muito bem. Você gostaria de ideias para posts ou stories?',
      'Excelente direcionamento! Para engajamento, sugiro usar call-to-actions claros. Quer que eu gere algumas opções para você?'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleGenerate = async () => {
    if (!userProfile.niche || !userProfile.target_audience) {
      alert('Por favor, preencha pelo menos o nicho e público-alvo');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedContent(generateMockContent(activeContentType, userProfile));
      setIsGenerating(false);
    }, 2000);
  };

  const generateMockContent = (type: string, profile: any) => {
    const mockContent = {
      ideas: [
        `💡 5 dicas essenciais sobre ${profile.niche} que todo ${profile.target_audience} precisa saber`,
        `🔥 Mitos e verdades sobre ${profile.niche} - o que ninguém te conta`,
        `✨ Como ${profile.target_audience} pode começar em ${profile.niche} mesmo sem experiência`,
        `🚀 Tendências de ${profile.niche} para 2024 que você não pode ignorar`,
        `💪 Erros comuns em ${profile.niche} e como evitá-los`
      ],
      captions: [
        `🎯 Você sabia que ${profile.niche} pode transformar completamente a vida de ${profile.target_audience}?\n\nHoje vou compartilhar 3 segredos que aprendi ao longo da minha jornada...\n\n💬 Nos comentários, me conta: qual é o seu maior desafio?\n\n #${profile.niche.replace(/\s+/g, '').toLowerCase()} #dicas #transformacao`,
        `⚡ PARE TUDO e leia isso!\n\nSe você é ${profile.target_audience} e ainda não sabe sobre ${profile.niche}, este post é para você.\n\n👇 Salva este post e compartilha com quem precisa ver!\n\n🔥 Qual dica você vai aplicar primeiro?\n\n #${profile.niche.replace(/\s+/g, '').toLowerCase()} #mudança #crescimento`
      ],
      reels: [
        `🎬 ROTEIRO REEL (30s)\n\n📍 Hook (0-3s): "Se você é ${profile.target_audience}, precisa ver isso!"\n📍 Problema (3-10s): Mostra o problema comum em ${profile.niche}\n📍 Solução (10-25s): Apresenta 3 dicas rápidas\n📍 CTA (25-30s): "Salva este post e me segue para mais!"\n\n🎵 Música sugerida: Trending no Instagram\n📱 Formato: Vertical 9:16`,
        `🎬 ROTEIRO REEL (15s)\n\n📍 Hook (0-2s): "Isso mudou tudo para mim em ${profile.niche}"\n📍 Revelação (2-12s): Compartilha insight valioso\n📍 CTA (12-15s): "Você faz isso também?"\n\n💡 Dica: Use transições rápidas para manter atenção\n🔥 Hashtags: #${profile.niche.replace(/\s+/g, '').toLowerCase()} #viral`
      ],
      carousel: [
        `🎨 CARROSSEL: "Guia Completo de ${profile.niche}"\n\nSlide 1: CAPA - "Tudo sobre ${profile.niche} para ${profile.target_audience}"\nSlide 2: "Por que isso importa?"\nSlide 3: "Benefício #1"\nSlide 4: "Benefício #2"\nSlide 5: "Benefício #3"\nSlide 6: "Como começar?"\nSlide 7: "Dica extra"\nSlide 8: "Me segue para mais conteúdo"\n\n🎨 Paleta sugerida: Preto, branco e um accent color\n📏 Formato: 1080x1080px`,
        `📊 CARROSSEL: "5 Erros em ${profile.niche}"\n\nSlide 1: CAPA - "5 erros que ${profile.target_audience} comete"\nSlide 2: "Erro #1 - [Descrever]"\nSlide 3: "Erro #2 - [Descrever]"\nSlide 4: "Erro #3 - [Descrever]"\nSlide 5: "Erro #4 - [Descrever]"\nSlide 6: "Erro #5 - [Descrever]"\nSlide 7: "Como evitar esses erros"\nSlide 8: "Salva este post!"\n\n💡 Use elementos visuais contrastantes`
      ]
    };

    return mockContent[type as keyof typeof mockContent] || [];
  };

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Gerador de Conteúdo IA
          </h1>
          <p className="text-xl text-gray-400">
            Converse com a IA e gere conteúdo otimizado para Instagram
          </p>
        </div>

        {/* Chat Interface */}
        <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden mb-8 shadow-lg">
          {/* Chat Header */}
          <div className="bg-gray-900 border-b border-gray-800 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-black" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">CriaGram AI</h2>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                  title="Sobre"
                >
                  <Info className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>


          
          {/* Chat Messages */}
          <div className="bg-gray-950 p-6 h-96 overflow-y-auto space-y-4" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
            {chatMessages.map((message) => (
              <div key={message.id} className="group">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-2">
                    {message.sender === 'ai' ? (
                      <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                        <Bot className="h-3 w-3 text-black" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 bg-gray-700 rounded-sm flex items-center justify-center">
                        <User className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-bold text-white">
                        {message.sender === 'ai' ? 'CriaGram AI' : 'Você'}
                      </span>
                    </div>
                    <div className="prose prose-sm max-w-none">
                      <p className="text-gray-200 leading-relaxed mb-0" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                        {message.content}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isChatGenerating && (
              <div className="group">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-2">
                    <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                      <Bot className="h-3 w-3 text-black" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-bold text-white">
                        CriaGram AI
                      </span>
                    </div>
                    <div className="prose prose-sm max-w-none">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <div className="bg-gray-900 border-t border-gray-800 p-4">
            <form onSubmit={handleChatSubmit} className="flex space-x-3">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Enviar uma mensagem..."
                className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-all"
                style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                disabled={isChatGenerating}
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isChatGenerating}
                className="bg-white hover:bg-gray-200 text-black px-4 py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-600"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Profile Section */}
          <div className="space-y-6">
            <UserProfile userProfile={userProfile} setUserProfile={setUserProfile} />
            
            {/* Content Type Selection */}
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Tipo de Conteúdo</h3>
              <div className="grid grid-cols-2 gap-3">
                {contentTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setActiveContentType(type.id)}
                    className={`flex items-center space-x-2 p-3 rounded-xl transition-colors ${
                      activeContentType === type.id
                        ? 'bg-white text-black'
                        : 'bg-gray-900 text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <type.icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-white text-black px-6 py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  <span>Gerando...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  <span>Gerar Conteúdo</span>
                </>
              )}
            </button>
          </div>

          {/* Content Output Section */}
          <ContentOutput 
            content={generatedContent}
            contentType={activeContentType}
            isGenerating={isGenerating}
          />
        </div>
      </div>
    </div>
  );
};

export default ContentGenerator;