import React, { useState } from 'react';
import { Calendar, Plus, Clock, Image, Video, FileText, Eye, Edit3, Trash2, ChevronLeft, ChevronRight, X, Save, Hash, Type, Film } from 'lucide-react';

interface Post {
  id: string;
  date: string;
  time: string;
  type: 'image' | 'video' | 'carousel' | 'reel';
  title: string;
  caption: string;
  status: 'scheduled' | 'published' | 'draft';
  hashtags: string[];
}

interface NewPost {
  date: string;
  time: string;
  type: 'image' | 'video' | 'carousel' | 'reel';
  title: string;
  caption: string;
  hashtags: string;
}

const PostingCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isAddingPost, setIsAddingPost] = useState(false);
  const [newPost, setNewPost] = useState<NewPost>({
    date: '',
    time: '09:00',
    type: 'image',
    title: '',
    caption: '',
    hashtags: ''
  });
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      date: '2024-01-15',
      time: '09:00',
      type: 'image',
      title: '5 Dicas de Produtividade',
      caption: 'Transforme seu dia com essas dicas simples...',
      status: 'scheduled',
      hashtags: ['#produtividade', '#dicas', '#motivacao']
    },
    {
      id: '2',
      date: '2024-01-15',
      time: '18:00',
      type: 'reel',
      title: 'Rotina Matinal',
      caption: 'Como começar o dia com energia...',
      status: 'scheduled',
      hashtags: ['#rotina', '#manha', '#energia']
    },
    {
      id: '3',
      date: '2024-01-17',
      time: '12:00',
      type: 'carousel',
      title: 'Guia Completo de Marketing',
      caption: 'Tudo que você precisa saber sobre marketing digital...',
      status: 'draft',
      hashtags: ['#marketing', '#digital', '#guia']
    }
  ]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    // Ensure we always have exactly 42 cells (6 rows x 7 days) for consistent height
    while (days.length < 42) {
      days.push(null);
    }
    
    return days;
  };

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getPostsForDate = (dateString: string) => {
    return posts.filter(post => post.date === dateString);
  };

  const getPostTypeIcon = (type: string) => {
    const icons = {
      'image': Image,
      'video': Video,
      'carousel': FileText,
      'reel': Video
    };
    const Icon = icons[type as keyof typeof icons];
    return <Icon className="h-3 w-3" />;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'scheduled': 'bg-blue-500',
      'published': 'bg-green-500',
      'draft': 'bg-yellow-500'
    };
    return colors[status as keyof typeof colors];
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const handleAddPost = () => {
    if (!newPost.title || !newPost.caption || !newPost.date) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    const post: Post = {
      id: Date.now().toString(),
      date: newPost.date,
      time: newPost.time,
      type: newPost.type,
      title: newPost.title,
      caption: newPost.caption,
      status: 'scheduled',
      hashtags: newPost.hashtags.split(' ').filter(tag => tag.startsWith('#'))
    };

    setPosts([...posts, post]);
    setIsAddingPost(false);
    setNewPost({
      date: '',
      time: '09:00',
      type: 'image',
      title: '',
      caption: '',
      hashtags: ''
    });
    setSelectedDate(newPost.date);
  };

  const openAddPost = (dateString?: string) => {
    setNewPost({
      ...newPost,
      date: dateString || selectedDate || ''
    });
    setIsAddingPost(true);
  };

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const days = getDaysInMonth(currentDate);
  const today = new Date();
  const isToday = (day: number) => {
    return today.getFullYear() === currentDate.getFullYear() &&
           today.getMonth() === currentDate.getMonth() &&
           today.getDate() === day;
  };

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Calendar className="h-16 w-16 text-white mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-white mb-4">
            Calendário de Postagens
          </h1>
          <p className="text-xl text-gray-400">
            Organize e agende seus conteúdos para Instagram de forma visual e intuitiva
          </p>
        </div>

        {!isAddingPost ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => navigateMonth('prev')}
                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => navigateMonth('next')}
                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Day Names */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((dayName) => (
                  <div key={dayName} className="p-3 text-center text-gray-400 text-sm font-medium">
                    {dayName}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 grid-rows-6 gap-1 h-[576px]">
                {days.map((day, index) => {
                  if (day === null) {
                    return <div key={index} className="p-2 h-24"></div>;
                  }

                  const dateString = formatDate(currentDate.getFullYear(), currentDate.getMonth(), day);
                  const dayPosts = getPostsForDate(dateString);
                  const isSelected = selectedDate === dateString;
                  const isTodayDate = isToday(day);

                  return (
                    <div
                      key={`${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`}
                      onClick={() => setSelectedDate(dateString)}
                      className={`p-2 h-24 border border-gray-800 rounded-lg cursor-pointer transition-colors hover:border-gray-600 ${
                        isSelected ? 'bg-gray-800 border-gray-600' : 'bg-black'
                      } ${isTodayDate ? 'ring-2 ring-white ring-opacity-50' : ''}`}
                    >
                      <div className={`text-sm font-medium mb-1 ${isTodayDate ? 'text-white' : 'text-gray-300'}`}>
                        {day}
                      </div>
                      <div className="space-y-1">
                        {dayPosts.slice(0, 2).map((post) => (
                          <div
                            key={post.id}
                            className="flex items-center space-x-1 text-xs"
                          >
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(post.status)}`}></div>
                            <div className="text-gray-400 truncate flex-1">
                              {post.time}
                            </div>
                            {getPostTypeIcon(post.type)}
                          </div>
                        ))}
                        {dayPosts.length > 2 && (
                          <div className="text-xs text-gray-500">
                            +{dayPosts.length - 2} mais
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Estatísticas</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Posts Agendados</span>
                  <span className="text-white font-semibold">
                    {posts.filter(p => p.status === 'scheduled').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Rascunhos</span>
                  <span className="text-white font-semibold">
                    {posts.filter(p => p.status === 'draft').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Publicados</span>
                  <span className="text-white font-semibold">
                    {posts.filter(p => p.status === 'published').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Add New Post */}
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <button
                onClick={() => openAddPost()}
                className="w-full bg-white text-black px-4 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>Novo Post</span>
              </button>
            </div>

            {/* Selected Date Posts */}
            {selectedDate && (
              <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Posts para {new Date(selectedDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                </h3>
                <div className="space-y-3">
                  {getPostsForDate(selectedDate).map((post) => (
                    <div
                      key={post.id}
                      className="bg-black border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getPostTypeIcon(post.type)}
                          <span className="text-white font-medium text-sm">{post.title}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <button className="p-1 text-gray-400 hover:text-white transition-colors">
                            <Eye className="h-3 w-3" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-white transition-colors">
                            <Edit3 className="h-3 w-3" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-red-400 transition-colors">
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="h-3 w-3 text-gray-400" />
                        <span className="text-gray-400 text-xs">{post.time}</span>
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(post.status)}`}></div>
                        <span className="text-gray-400 text-xs capitalize">{post.status}</span>
                      </div>
                      <p className="text-gray-300 text-xs mb-2 line-clamp-2">{post.caption}</p>
                      <div className="flex flex-wrap gap-1">
                        {post.hashtags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                        {post.hashtags.length > 3 && (
                          <span className="text-xs text-gray-500">+{post.hashtags.length - 3}</span>
                        )}
                      </div>
                    </div>
                  ))}
                  {getPostsForDate(selectedDate).length === 0 && (
                    <div className="text-center py-8">
                      <div className="text-gray-500 mb-2">Nenhum post agendado</div>
                      <button
                        onClick={() => openAddPost(selectedDate)}
                        className="text-white hover:text-gray-300 transition-colors text-sm"
                      >
                        Adicionar post para este dia
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          </div>
        ) : (
          /* Add New Post Form */
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white">Criar Novo Post</h2>
                <button
                  onClick={() => setIsAddingPost(false)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form */}
                <div className="space-y-6">
                  {/* Date and Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Data
                      </label>
                      <input
                        type="date"
                        value={newPost.date}
                        onChange={(e) => setNewPost({...newPost, date: e.target.value})}
                        className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gray-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Horário
                      </label>
                      <input
                        type="time"
                        value={newPost.time}
                        onChange={(e) => setNewPost({...newPost, time: e.target.value})}
                        className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-gray-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  {/* Post Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tipo de Conteúdo
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { type: 'image', label: 'Foto', icon: Image },
                        { type: 'video', label: 'Vídeo', icon: Video },
                        { type: 'carousel', label: 'Carrossel', icon: FileText },
                        { type: 'reel', label: 'Reel', icon: Film }
                      ].map(({ type, label, icon: Icon }) => (
                        <button
                          key={type}
                          onClick={() => setNewPost({...newPost, type: type as any})}
                          className={`flex flex-col items-center space-y-2 p-3 rounded-lg border transition-colors ${
                            newPost.type === type
                              ? 'bg-white text-black border-white'
                              : 'bg-black text-gray-400 border-gray-700 hover:border-gray-600 hover:text-white'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                          <span className="text-xs font-medium">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Type className="inline h-4 w-4 mr-1" />
                      Título do Post
                    </label>
                    <input
                      type="text"
                      value={newPost.title}
                      onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                      className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                      placeholder="Ex: 5 Dicas de Produtividade"
                      required
                    />
                  </div>

                  {/* Caption */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Legenda
                    </label>
                    <textarea
                      value={newPost.caption}
                      onChange={(e) => setNewPost({...newPost, caption: e.target.value})}
                      rows={6}
                      className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none resize-none"
                      placeholder="Escreva a legenda do seu post..."
                      required
                    />
                    <div className="text-right text-gray-500 text-xs mt-1">
                      {newPost.caption.length}/2200 caracteres
                    </div>
                  </div>

                  {/* Hashtags */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Hash className="inline h-4 w-4 mr-1" />
                      Hashtags
                    </label>
                    <input
                      type="text"
                      value={newPost.hashtags}
                      onChange={(e) => setNewPost({...newPost, hashtags: e.target.value})}
                      className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                      placeholder="#produtividade #dicas #motivacao"
                    />
                    <div className="text-gray-500 text-xs mt-1">
                      Separe as hashtags com espaços
                    </div>
                  </div>
                </div>

                {/* Preview */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Preview do Post</h3>
                    <div className="bg-black border border-gray-700 rounded-2xl p-6">
                      {/* Post Header */}
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                          {getPostTypeIcon(newPost.type)}
                        </div>
                        <div>
                          <div className="text-white font-semibold text-sm">Seu Perfil</div>
                          <div className="text-gray-400 text-xs">
                            {newPost.date && new Date(newPost.date + 'T00:00:00').toLocaleDateString('pt-BR')} às {newPost.time}
                          </div>
                        </div>
                      </div>

                      {/* Post Content */}
                      <div className="mb-4">
                        <div className="w-full h-48 bg-gray-800 rounded-lg flex items-center justify-center mb-3">
                          {getPostTypeIcon(newPost.type)}
                          <span className="ml-2 text-gray-400 text-sm capitalize">{newPost.type}</span>
                        </div>
                        
                        {newPost.title && (
                          <h4 className="text-white font-semibold mb-2">{newPost.title}</h4>
                        )}
                        
                        {newPost.caption && (
                          <p className="text-gray-300 text-sm leading-relaxed mb-3 whitespace-pre-wrap">
                            {newPost.caption.slice(0, 150)}
                            {newPost.caption.length > 150 && '...'}
                          </p>
                        )}
                        
                        {newPost.hashtags && (
                          <div className="flex flex-wrap gap-1">
                            {newPost.hashtags.split(' ').filter(tag => tag.startsWith('#')).slice(0, 5).map((tag, index) => (
                              <span key={index} className="text-blue-400 text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={handleAddPost}
                      className="w-full bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Save className="h-5 w-5" />
                      <span>Agendar Post</span>
                    </button>
                    
                    <button
                      onClick={() => setIsAddingPost(false)}
                      className="w-full bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                    >
                      Cancelar
                    </button>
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

export default PostingCalendar;