import React from 'react';
import { Cloud, TrendingUp, Bug, Leaf, MapPin, Award, ArrowRight, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const weatherData = {
    temperature: '28°C',
    condition: 'Partly Cloudy',
    humidity: '65%',
    rainfall: '12mm expected',
  };

  const quickActions = [
    {
      id: 'weather',
      title: t('weather'),
      subtitle: weatherData.condition,
      icon: Cloud,
      color: 'bg-blue-500',
      onClick: () => onNavigate('chat'),
    },
    {
      id: 'crops',
      title: t('cropAdvice'),
      subtitle: t('getRecommendations'),
      icon: Leaf,
      color: 'bg-green-500',
      onClick: () => onNavigate('chat'),
    },
    {
      id: 'pests',
      title: t('pestControl'),
      subtitle: t('identifyPests'),
      icon: Bug,
      color: 'bg-red-500',
      onClick: () => onNavigate('chat'),
    },
    {
      id: 'market',
      title: t('marketPrices'),
      subtitle: t('latestPrices'),
      icon: TrendingUp,
      color: 'bg-yellow-500',
      onClick: () => onNavigate('chat'),
    },
    {
      id: 'mandi',
      title: t('nearbyMandis'),
      subtitle: t('findMandis'),
      icon: MapPin,
      color: 'bg-purple-500',
      onClick: () => onNavigate('map'),
    },
    {
      id: 'schemes',
      title: t('govSchemes'),
      subtitle: t('eligibleSchemes'),
      icon: Award,
      color: 'bg-indigo-500',
      onClick: () => onNavigate('chat'),
    },
  ];

  const alerts = [
    {
      id: 1,
      type: 'warning',
      message: t('pestAlert'),
      time: '2 hours ago',
    },
    {
      id: 2,
      type: 'info',
      message: t('weatherAlert'),
      time: '5 hours ago',
    },
  ];

  const marketPrices = [
    { crop: 'Wheat', price: '₹2,100', change: '+2.5%', trend: 'up' },
    { crop: 'Rice', price: '₹1,950', change: '-1.2%', trend: 'down' },
    { crop: 'Sugarcane', price: '₹350', change: '+0.8%', trend: 'up' },
  ];

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
        <h2 className="text-xl font-bold mb-2">{t('welcomeBack')}</h2>
        <p className="text-green-100 mb-4">{t('dashboardSubtitle')}</p>
        <button
          onClick={() => onNavigate('chat')}
          className="bg-white text-green-600 px-4 py-2 rounded-xl font-medium hover:bg-green-50 transition-colors flex items-center space-x-2"
        >
          <span>{t('askQuestion')}</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Weather Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('todayWeather')}</h3>
          <Cloud className="w-6 h-6 text-blue-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{weatherData.temperature}</p>
            <p className="text-gray-600 dark:text-gray-400">{weatherData.condition}</p>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">{t('humidity')}</span>
              <span className="text-gray-900 dark:text-white">{weatherData.humidity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">{t('rainfall')}</span>
              <span className="text-gray-900 dark:text-white">{weatherData.rainfall}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('quickActions')}</h3>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={action.onClick}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-200 text-left"
              >
                <div className={`w-10 h-10 ${action.color} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{action.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{action.subtitle}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Market Prices */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('marketPrices')}</h3>
          <TrendingUp className="w-6 h-6 text-green-500" />
        </div>
        <div className="space-y-3">
          {marketPrices.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-white font-medium">{item.crop}</span>
              <div className="flex items-center space-x-2">
                <span className="text-gray-900 dark:text-white font-semibold">{item.price}</span>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  item.trend === 'up' 
                    ? 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30' 
                    : 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
                }`}>
                  {item.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('alerts')}</h3>
          <AlertCircle className="w-6 h-6 text-orange-500" />
        </div>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                alert.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
              }`} />
              <div className="flex-1">
                <p className="text-sm text-gray-900 dark:text-white">{alert.message}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;