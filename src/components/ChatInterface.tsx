import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Camera, Image, HelpCircle, Volume2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import VoiceInput from './VoiceInput';
import ImageUpload from './ImageUpload';
import ExplanationTooltip from './ExplanationTooltip';

interface Message {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  hasExplanation?: boolean;
  imageUrl?: string;
}

const ChatInterface: React.FC = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: t('welcomeMessage'),
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showVoiceInput, setShowVoiceInput] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputText),
        timestamp: new Date(),
        hasExplanation: true,
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const generateAIResponse = (query: string): string => {
    const responses = [
      "Based on your location and current weather conditions, I recommend planting wheat in the next 2 weeks. The soil moisture is optimal and temperature range is favorable.",
      "I detected symptoms of leaf blight in your uploaded image. Apply copper-based fungicide immediately and ensure proper drainage in your field.",
      "Current mandi prices in your area: Wheat ₹2,100/quintal, Rice ₹1,950/quintal, Sugarcane ₹350/quintal. Prices are expected to rise by 5% next week.",
      "Weather forecast shows light rain in next 3 days. Cover your harvested crops and postpone fertilizer application until after the rain stops.",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleVoiceResult = (text: string) => {
    setInputText(text);
    setShowVoiceInput(false);
  };

  const handleImageUpload = (imageUrl: string) => {
    const imageMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: t('imageUploaded'),
      timestamp: new Date(),
      imageUrl,
    };
    setMessages(prev => [...prev, imageMessage]);
    setShowImageUpload(false);
  };

  const quickSuggestions = [
    t('weatherQuery'),
    t('cropQuery'),
    t('pestQuery'),
    t('priceQuery'),
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-gray-50 dark:bg-gray-900">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.type === 'user'
                  ? 'bg-green-600 text-white'
                  : message.type === 'system'
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm border border-gray-200 dark:border-gray-700'
              }`}
            >
              {message.imageUrl && (
                <img
                  src={message.imageUrl}
                  alt="Uploaded"
                  className="w-full h-48 object-cover rounded-lg mb-2"
                />
              )}
              <p className="text-sm leading-relaxed">{message.content}</p>
              
              {message.hasExplanation && (
                <div className="flex items-center mt-2 space-x-2">
                  <ExplanationTooltip explanation="This recommendation is based on current weather patterns, soil conditions, and regional crop data analysis." />
                  <button className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 flex items-center space-x-1">
                    <Volume2 size={12} />
                    <span>Listen</span>
                  </button>
                </div>
              )}
              
              <span className="text-xs opacity-70 mt-1 block">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-gray-800 rounded-2xl px-4 py-3 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestions */}
      <div className="px-4 py-2">
        <div className="flex space-x-2 overflow-x-auto">
          {quickSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setInputText(suggestion)}
              className="whitespace-nowrap px-3 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 rounded-2xl px-4 py-3">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={t('chatPlaceholder')}
                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
              
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setShowImageUpload(true)}
                  className="p-2 text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  <Image size={20} />
                </button>
                
                <button
                  onClick={() => setShowVoiceInput(true)}
                  className="p-2 text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  <Mic size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isLoading}
            className="p-3 bg-green-600 text-white rounded-2xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      {/* Voice Input Modal */}
      {showVoiceInput && (
        <VoiceInput
          onResult={handleVoiceResult}
          onClose={() => setShowVoiceInput(false)}
        />
      )}

      {/* Image Upload Modal */}
      {showImageUpload && (
        <ImageUpload
          onUpload={handleImageUpload}
          onClose={() => setShowImageUpload(false)}
        />
      )}
    </div>
  );
};

export default ChatInterface;