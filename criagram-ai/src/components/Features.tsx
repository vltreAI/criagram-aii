import React from 'react';
import { FileText, Video, Image, Calendar, Target, Users, MessageCircle, Sparkles } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'Ideias Criativas',
      description: 'Gere ideias infinitas de conteúdo adaptadas ao seu nicho e objetivos específicos.'
    },
    {
      icon: FileText,
      title: 'Legendas Virais',
      description: 'Crie legendas envolventes com gatilhos mentais e CTAs que convertem.'
    },
    {
      icon: Video,
      title: 'Roteiros para Reels',
      description: 'Scripts otimizados para vídeos de 15s, 30s e 60s que prendem a atenção.'
    },
    {
      icon: Image,
      title: 'Carrosséis Estruturados',
      description: 'Templates de carrosséis com estrutura de slides para máximo engajamento.'
    },
    {
      icon: Target,
      title: 'Tendências Virais',
      description: 'Sugestões de temas em alta adaptados para o seu público e nicho.'
    },
    {
      icon: Calendar,
      title: 'Calendário de Posts',
      description: 'Cronogramas semanais personalizados para manter consistência.'
    },
    {
      icon: Users,
      title: 'Identidade Visual',
      description: 'Sugestões para criar um feed coeso e atrativo no Instagram.'
    },
    {
      icon: MessageCircle,
      title: 'Tom Personalizado',
      description: 'Adapte o conteúdo ao seu tom de voz, público e frequência de postagem.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Tudo que você precisa para criar conteúdo de qualidade
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ferramentas poderosas de IA projetadas especificamente para criadores de conteúdo no Instagram.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-black border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors group"
            >
              <div className="mb-4">
                <feature.icon className="h-8 w-8 text-white group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;