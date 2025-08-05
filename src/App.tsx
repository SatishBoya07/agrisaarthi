import React, { useState, useEffect } from 'react';
import { Sprout, MessageCircle, User, MapPin, Settings, Wifi, WifiOff, Home, TrendingUp } from 'lucide-react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import Dashboard from './components/Dashboard';
import UserProfile from './components/UserProfile';
import MapView from './components/MapView';
import SettingsPanel from './components/SettingsPanel';
import OfflineIndicator from './components/OfflineIndicator';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { UserProvider } from './contexts/UserContext';

type ActiveView = 'dashboard' | 'chat' | 'profile' | 'map' | 'settings';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const navigationItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', labelHi: 'डैशबोर्ड' },
    { id: 'chat', icon: MessageCircle, label: 'AI Chat', labelHi: 'AI चैट' },
    { id: 'map', icon: MapPin, label: 'Map', labelHi: 'नक्शा' },
    { id: 'profile', icon: User, label: 'Profile', labelHi: 'प्रोफ़ाइल' },
    { id: 'settings', icon: Settings, label: 'Settings', labelHi: 'सेटिंग्स' },
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveView} />;
      case 'chat':
        return <ChatInterface />;
      case 'profile':
        return <UserProfile />;
      case 'map':
        return <MapView />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <Dashboard onNavigate={setActiveView} />;
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <UserProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Header />
            <OfflineIndicator isOnline={isOnline} />
            
            <main className="pb-20 pt-16">
              {renderActiveView()}
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2 z-50">
              <div className="flex justify-around items-center max-w-md mx-auto">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveView(item.id as ActiveView)}
                      className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
                          : 'text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="text-xs mt-1 font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        </UserProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;