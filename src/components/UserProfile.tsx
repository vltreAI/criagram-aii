import React from 'react';
import { User, Target, MessageCircle, Calendar } from 'lucide-react';

interface UserProfileProps {
  userProfile: {
    niche: string;
    target_audience: string;
    objective: string;
    tone: string;
    posting_frequency: string;
  };
  setUserProfile: (profile: any) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ userProfile, setUserProfile }) => {
  const handleChange = (field: string, value: string) => {
    setUserProfile({ ...userProfile, [field]: value });
  };

  const objectives = [
    'Engajamento', 'Vendas', 'Autoridade', 'Educação', 'Entretenimento'
  ];

  const tones = [
    'Inspirador', 'Técnico', 'Descontraído', 'Profissional', 'Jovem', 'Empático'
  ];

  const frequencies = [
    '1x por semana', '3x por semana', 'Diário', '2x por dia'
  ];

  return (
    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
      <div className="flex items-center space-x-2 mb-6">
        <User className="h-5 w-5 text-white" />
        <h3 className="text-lg font-semibold text-white">Seu Perfil</h3>
      </div>

      <div className="space-y-4">
        {/* Niche */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Qual é o seu nicho ou tema?
          </label>
          <input
            type="text"
            value={userProfile.niche}
            onChange={(e) => handleChange('niche', e.target.value)}
            placeholder="Ex: Fitness, Culinária, Empreendedorismo..."
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
          />
        </div>

        {/* Target Audience */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Quem é o seu público-alvo?
          </label>
          <input
            type="text"
            value={userProfile.target_audience}
            onChange={(e) => handleChange('target_audience', e.target.value)}
            placeholder="Ex: Mulheres de 25-35 anos, Empreendedores iniciantes..."
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
          />
        </div>

        {/* Objective */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Target className="inline h-4 w-4 mr-1" />
            Qual é o seu objetivo?
          </label>
          <select
            value={userProfile.objective}
            onChange={(e) => handleChange('objective', e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gray-500 focus:outline-none"
          >
            <option value="">Selecione um objetivo</option>
            {objectives.map((obj) => (
              <option key={obj} value={obj}>{obj}</option>
            ))}
          </select>
        </div>

        {/* Tone */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <MessageCircle className="inline h-4 w-4 mr-1" />
            Tom desejado
          </label>
          <select
            value={userProfile.tone}
            onChange={(e) => handleChange('tone', e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gray-500 focus:outline-none"
          >
            <option value="">Selecione um tom</option>
            {tones.map((tone) => (
              <option key={tone} value={tone}>{tone}</option>
            ))}
          </select>
        </div>

        {/* Posting Frequency */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            <Calendar className="inline h-4 w-4 mr-1" />
            Frequência de postagem
          </label>
          <select
            value={userProfile.posting_frequency}
            onChange={(e) => handleChange('posting_frequency', e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gray-500 focus:outline-none"
          >
            <option value="">Selecione a frequência</option>
            {frequencies.map((freq) => (
              <option key={freq} value={freq}>{freq}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;