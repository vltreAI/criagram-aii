import React from 'react';
import { TrendingUp, Users, MessageCircle, DollarSign, Clock, Target } from 'lucide-react';

const Results: React.FC = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: "312%",
      label: "Aumento médio no engajamento",
      description: "Criadores que usam CriaGram AI veem crescimento exponencial em likes, comentários e shares"
    },
    {
      icon: Users,
      value: "2.8x",
      label: "Mais seguidores em 30 dias",
      description: "Conteúdo otimizado atrai e retém mais seguidores qualificados para seu nicho"
    },
    {
      icon: MessageCircle,
      value: "89%",
      label: "Taxa de resposta automática",
      description: "Agentes IA respondem comentários e DMs mantendo alta qualidade de atendimento"
    },
    {
      icon: DollarSign,
      value: "R$ 47k",
      label: "Faturamento médio mensal",
      description: "Criadores que monetizam com CriaGram AI aumentam significativamente sua receita"
    },
    {
      icon: Clock,
      value: "15h",
      label: "Tempo economizado por semana",
      description: "Automatização completa libera tempo para focar no que realmente importa"
    },
    {
      icon: Target,
      value: "94%",
      label: "Taxa de conversão de leads",
      description: "Qualificação automática de leads gera mais vendas com menos esforço"
    }
  ];

  const caseStudies = [
    {
      name: "Marina Silva",
      niche: "Fitness & Bem-estar",
      before: "2.3k seguidores",
      after: "47k seguidores",
      time: "4 meses",
      revenue: "R$ 23k/mês",
      image: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Carlos Mendes",
      niche: "Empreendedorismo",
      before: "890 seguidores",
      after: "28k seguidores",
      time: "3 meses",
      revenue: "R$ 31k/mês",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Ana Costa",
      niche: "Culinária Saudável",
      before: "1.1k seguidores",
      after: "35k seguidores",
      time: "5 meses",
      revenue: "R$ 18k/mês",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Resultados Reais de Criadores Reais
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Mais de 15.000 criadores já transformaram seus perfis com CriaGram AI
          </p>
        </div>
        
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-black border border-gray-800 rounded-2xl p-6 text-center hover:border-gray-700 transition-colors group"
            >
              <div className="mb-4">
                <metric.icon className="h-8 w-8 text-white mx-auto group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{metric.value}</div>
              <h3 className="text-lg font-semibold text-white mb-3">{metric.label}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{metric.description}</p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Casos de Sucesso
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={study.image}
                    alt={study.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-white">{study.name}</h4>
                    <p className="text-gray-400 text-sm">{study.niche}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Antes:</span>
                    <span className="text-red-400 font-semibold">{study.before}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Depois:</span>
                    <span className="text-green-400 font-semibold">{study.after}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Tempo:</span>
                    <span className="text-white font-semibold">{study.time}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Faturamento:</span>
                    <span className="text-white font-semibold">{study.revenue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-black border border-gray-800 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Pronto para ser o próximo caso de sucesso?
            </h3>
            <p className="text-gray-400 mb-6">
              Junte-se a milhares de criadores que já transformaram seus perfis
            </p>
            <button className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Começar Agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;