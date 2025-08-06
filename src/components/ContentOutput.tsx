import React, { useState } from 'react';
import { Copy, Download, RefreshCw, CheckCircle } from 'lucide-react';

interface ContentOutputProps {
  content: any;
  contentType: string;
  isGenerating: boolean;
}

const ContentOutput: React.FC<ContentOutputProps> = ({ content, contentType, isGenerating }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getContentTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      'ideas': 'Ideias de Conteúdo',
      'captions': 'Legendas',
      'reels': 'Roteiros para Reels',
      'carousel': 'Carrosséis'
    };
    return labels[type] || 'Conteúdo';
  };

  if (isGenerating) {
    return (
      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 text-white animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Gerando conteúdo personalizado...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Copy className="h-8 w-8 text-gray-600" />
            </div>
            <p className="text-gray-400 mb-2">Nenhum conteúdo gerado ainda</p>
            <p className="text-gray-500 text-sm">Preencha seu perfil e clique em "Gerar Conteúdo"</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">
          {getContentTypeLabel(contentType)}
        </h3>
        <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
          <Download className="h-4 w-4" />
          <span className="text-sm">Exportar</span>
        </button>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {content.map((item: string, index: number) => (
          <div
            key={index}
            className="bg-black border border-gray-700 rounded-lg p-4 group hover:border-gray-600 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <pre className="text-gray-100 text-sm whitespace-pre-wrap font-mono leading-relaxed">
                  {item}
                </pre>
              </div>
              <button
                onClick={() => copyToClipboard(item, index)}
                className="ml-4 p-2 text-gray-400 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
              >
                {copiedIndex === index ? (
                  <CheckCircle className="h-4 w-4 text-green-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentOutput;