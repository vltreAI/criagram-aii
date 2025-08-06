import React from 'react';
import { Check, Zap, Crown, Rocket, ArrowRight } from 'lucide-react';

interface PricingProps {
  setActiveTab: (tab: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ setActiveTab }) => {
  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: "29",
      period: "mês",
      description: "Perfeito para criadores iniciantes",
      popular: false,
      features: [
        "50 conteúdos gerados por mês",
        "Legendas com gatilhos mentais",
        "Roteiros para Reels (15s, 30s)",
        "Ideias de conteúdo personalizadas",
        "Suporte por email",
        "1 agente de comentários"
      ],
      limitations: [
        "Sem agentes de DM",
        "Sem calendário avançado",
        "Sem análise de tendências"
      ]
    },
    {
      name: "Professional",
      icon: Crown,
      price: "59",
      period: "mês",
      description: "Para criadores que querem crescer rápido",
      popular: true,
      features: [
        "200 conteúdos gerados por mês",
        "Todos os recursos do Starter",
        "Carrosséis estruturados",
        "Calendário de postagens",
        "3 agentes IA (comentários + DM + leads)",
        "Análise de tendências virais",
        "Suporte prioritário",
        "Templates de identidade visual"
      ],
      limitations: []
    },
    {
      name: "Agency",
      icon: Rocket,
      price: "149",
      period: "mês",
      description: "Para agências e criadores profissionais",
      popular: false,
      features: [
        "Conteúdos ilimitados",
        "Todos os recursos do Professional",
        "5 perfis do Instagram",
        "Agentes IA ilimitados",
        "Automação completa de DM",
        "Relatórios de performance",
        "API para integrações",
        "Suporte dedicado",
        "Treinamento personalizado"
      ],
      limitations: []
    }
  ];

  const faqs = [
    {
      question: "Posso cancelar a qualquer momento?",
      answer: "Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas ou multas. Seu acesso continuará até o final do período pago."
    },
    {
      question: "Existe teste grátis?",
      answer: "Sim! Oferecemos 7 dias de teste grátis em todos os planos. Não é necessário cartão de crédito para começar."
    },
    {
      question: "Os agentes IA realmente funcionam?",
      answer: "Absolutamente! Nossos agentes são treinados com milhares de conversas reais e mantêm 94% de taxa de satisfação dos usuários."
    },
    {
      question: "Posso mudar de plano depois?",
      answer: "Claro! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. As mudanças são aplicadas no próximo ciclo de cobrança."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Escolha o plano perfeito para você
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comece gratuitamente e escale conforme seu crescimento no Instagram
          </p>
          
          <div className="flex items-center justify-center mt-8">
            <div className="bg-black border border-gray-800 rounded-xl p-1 flex">
              <button className="px-6 py-2 rounded-lg bg-white text-black font-medium text-sm">
                Mensal
              </button>
              <button className="px-6 py-2 rounded-lg text-gray-400 font-medium text-sm hover:text-white transition-colors">
                Anual (2 meses grátis)
              </button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-black border rounded-2xl p-8 relative hover:border-gray-600 transition-all duration-300 ${
                plan.popular 
                  ? 'border-white ring-2 ring-white ring-opacity-20' 
                  : 'border-gray-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-white text-black px-4 py-1 rounded-full text-sm font-semibold">
                    Mais Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <plan.icon className="h-12 w-12 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">R$ {plan.price}</span>
                  <span className="text-gray-400">/{plan.period}</span>
                </div>
                
                <button
                  onClick={() => setActiveTab('login')}
                  className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-gray-100'
                      : 'bg-gray-800 text-white hover:bg-gray-700'
                  }`}
                >
                  {plan.popular ? 'Começar Agora' : 'Escolher Plano'}
                </button>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-white font-semibold">Incluído:</h4>
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
                
                {plan.limitations.length > 0 && (
                  <>
                    <h4 className="text-gray-400 font-semibold mt-6">Limitações:</h4>
                    {plan.limitations.map((limitation, limitIndex) => (
                      <div key={limitIndex} className="flex items-start space-x-3">
                        <div className="h-5 w-5 flex-shrink-0 mt-0.5">
                          <div className="h-3 w-3 bg-gray-600 rounded-full mx-auto mt-1"></div>
                        </div>
                        <span className="text-gray-500 text-sm">{limitation}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Money Back Guarantee */}
        <div className="text-center mb-16">
          <div className="bg-black border border-gray-800 rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Garantia de 30 dias
            </h3>
            <p className="text-gray-400 mb-6">
              Se você não ficar 100% satisfeito com os resultados, devolvemos seu dinheiro. 
              Sem perguntas, sem complicações.
            </p>
            <button
              onClick={() => setActiveTab('login')}
              className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2 mx-auto"
            >
              <span>Começar Teste Grátis</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Perguntas Frequentes
          </h3>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors"
              >
                <h4 className="text-lg font-semibold text-white mb-3">
                  {faq.question}
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;