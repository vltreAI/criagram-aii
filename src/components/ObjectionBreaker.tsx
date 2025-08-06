import React from 'react';
import { Shield, Clock, Zap, Target, TrendingUp, Users } from 'lucide-react';

const ObjectionBreaker: React.FC = () => {
  const objections = [
    {
      icon: Clock,
      objection: "Não tenho tempo para criar conteúdo",
      solution: "Gere 30 posts em menos de 5 minutos",
      description: "Nossa IA cria conteúdo completo enquanto você toma um café. Legendas, roteiros e ideias prontas para usar."
    },
    {
      icon: Target,
      objection: "Não sei o que postar no meu nicho",
      solution: "IA especializada no seu mercado",
      description: "Algoritmo treinado com milhares de posts virais. Sugestões personalizadas para o seu público específico."
    },
    {
      icon: TrendingUp,
      objection: "Meu conteúdo não gera engajamento",
      solution: "Gatilhos mentais comprovados",
      description: "Cada legenda usa técnicas de copywriting e psicologia para maximizar likes, comentários e shares."
    },
    {
      icon: Users,
      objection: "Não consigo responder todos os comentários",
      solution: "Agentes IA 24/7 no piloto automático",
      description: "Respostas automáticas inteligentes que mantêm o engajamento e qualificam leads enquanto você dorme."
    },
    {
      icon: Zap,
      objection: "É muito caro contratar uma agência",
      solution: "Menos de R$ 2 por dia",
      description: "O preço de um café te dá acesso a uma equipe completa de criação e atendimento com IA."
    },
    {
      icon: Shield,
      objection: "Tenho medo de parecer robótico",
      solution: "Tom de voz 100% personalizado",
      description: "A IA aprende o seu jeito de falar e adapta cada conteúdo à sua personalidade única."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            "Mas eu não sei se isso vai funcionar para mim..."
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Entendemos suas preocupações. Veja como o CriaGram AI resolve cada uma delas:
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {objections.map((item, index) => (
            <div
              key={index}
              className="bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300 group"
            >
              <div className="mb-4">
                <item.icon className="h-8 w-8 text-red-400 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-lg font-semibold text-red-400 mb-2">
                "{item.objection}"
              </h3>
              <h4 className="text-lg font-semibold text-white mb-3">
                ✅ {item.solution}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ainda tem dúvidas?
            </h3>
            <p className="text-gray-400 mb-6">
              Teste gratuitamente por 7 dias. Sem compromisso, sem cartão de crédito.
            </p>
            <button className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Começar Teste Grátis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ObjectionBreaker;