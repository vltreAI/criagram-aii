import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Juliana Santos",
      role: "Coach de Relacionamentos",
      followers: "89k seguidores",
      rating: 5,
      text: "O CriaGram AI revolucionou minha presença no Instagram. Em 3 meses, meu engajamento aumentou 400% e consegui monetizar meu conteúdo de forma consistente. As legendas são perfeitas e os agentes IA respondem meus seguidores melhor que eu mesma!",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400",
      results: "+400% engajamento"
    },
    {
      name: "Ricardo Oliveira",
      role: "Consultor de Marketing",
      followers: "156k seguidores",
      rating: 5,
      text: "Testei várias ferramentas de IA, mas nenhuma entende o Instagram como o CriaGram. Os roteiros de Reels são geniais e o calendário me ajuda a manter consistência. Meu faturamento triplicou desde que comecei a usar.",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      results: "3x mais faturamento"
    },
    {
      name: "Camila Ferreira",
      role: "Nutricionista",
      followers: "67k seguidores",
      rating: 5,
      text: "Como profissional da saúde, preciso de conteúdo técnico mas acessível. O CriaGram AI entende perfeitamente meu nicho e cria conteúdo educativo que engaja. Economizo 20 horas por semana e meus pacientes adoram as dicas!",
      image: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400",
      results: "20h economizadas/semana"
    },
    {
      name: "Bruno Costa",
      role: "Personal Trainer",
      followers: "234k seguidores",
      rating: 5,
      text: "Sou péssimo com palavras, mas o CriaGram AI transformou isso em minha maior força. Minhas legendas agora convertem seguidores em clientes. Os agentes IA qualificam leads automaticamente - é como ter uma equipe trabalhando 24/7.",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
      results: "Leads qualificados 24/7"
    },
    {
      name: "Fernanda Lima",
      role: "Arquiteta",
      followers: "45k seguidores",
      rating: 5,
      text: "O CriaGram AI me ajudou a encontrar minha voz no Instagram. Os carrosséis educativos sobre arquitetura fazem sucesso e atraem clientes ideais. A ferramenta entende meu público e cria conteúdo que realmente ressoa com eles.",
      image: "https://images.pexels.com/photos/3763152/pexels-photo-3763152.jpeg?auto=compress&cs=tinysrgb&w=400",
      results: "Clientes ideais atraídos"
    },
    {
      name: "Gabriel Mendes",
      role: "Empreendedor Digital",
      followers: "312k seguidores",
      rating: 5,
      text: "ROI absurdo! Pago menos de R$ 60/mês e gero mais de R$ 50k mensais através do Instagram. O CriaGram AI não é só uma ferramenta, é um investimento que se paga sozinho. Recomendo para qualquer criador sério.",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
      results: "ROI de 833x"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`}
      />
    ));
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            O que nossos criadores estão dizendo
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Mais de 15.000 criadores confiam no CriaGram AI para crescer no Instagram
          </p>
          
          <div className="flex items-center justify-center space-x-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">4.9/5</div>
              <div className="flex justify-center space-x-1 mt-1">
                {renderStars(5)}
              </div>
              <div className="text-gray-400 text-sm mt-1">Avaliação média</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">15.247</div>
              <div className="text-gray-400 text-sm mt-1">Criadores ativos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">98%</div>
              <div className="text-gray-400 text-sm mt-1">Recomendam</div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300 group relative"
            >
              <Quote className="h-8 w-8 text-gray-700 absolute top-4 right-4" />
              
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  <p className="text-gray-500 text-xs">{testimonial.followers}</p>
                </div>
              </div>
              
              <div className="flex space-x-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                "{testimonial.text}"
              </p>
              
              <div className="bg-black border border-gray-700 rounded-lg p-3">
                <div className="text-green-400 font-semibold text-sm">
                  📈 {testimonial.results}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Seja o próximo caso de sucesso
            </h3>
            <p className="text-gray-400 mb-6">
              Junte-se a milhares de criadores que já transformaram seus perfis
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

export default Testimonials;