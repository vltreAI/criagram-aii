import React, { useState } from 'react';
import { Sparkles, Instagram, Calendar, FileText, Video, Image, Target, Users, MessageCircle, Bot, CalendarDays, CreditCard, LogIn } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ContentGenerator from './components/ContentGenerator';
import Features from './components/Features';
import ObjectionBreaker from './components/ObjectionBreaker';
import Pricing from './components/Pricing';
import Login from './components/Login';
import AgentsManager from './components/AgentsManager';
import PostingCalendar from './components/PostingCalendar';
import UserSettings from './components/UserSettings';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-black text-gray-100">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {activeTab === 'home' && (
        <>
          <Hero setActiveTab={setActiveTab} />
          <Features />
          <ObjectionBreaker />
          <Pricing setActiveTab={setActiveTab} />
        </>
      )}
      
      {activeTab === 'generator' && <ContentGenerator />}
      
      {activeTab === 'agents' && <AgentsManager />}
      
      {activeTab === 'calendar' && <PostingCalendar />}
      
      {activeTab === 'pricing' && <Pricing setActiveTab={setActiveTab} />}
      
      {activeTab === 'settings' && <UserSettings />}
      
      {activeTab === 'login' && <Login />}
    </div>
  );
}

export default App;