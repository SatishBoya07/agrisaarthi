import React from 'react';
import { Moon, Sun, Type, Wifi, Download, Info, Shield, HelpCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const SettingsPanel: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const fontSizes = [
    { label: t('small'), value: 'small' },
    { label: t('medium'), value: 'medium' },
    { label: t('large'), value: 'large' },
  ];

  const settingsGroups = [
    {
      title: t('appearance'),
      settings: [
        {
          id: 'theme',
          label: t('darkMode'),
          description: t('darkModeDescription'),
          icon: theme === 'dark' ? Moon : Sun,
          type: 'toggle',
          value: theme === 'dark',
          onChange: toggleTheme,
        },
        {
          id: 'fontSize',
          label: t('fontSize'),
          description: t('fontSizeDescription'),
          icon: Type,
          type: 'select',
          options: fontSizes,
        },
      ],
    },
    {
      title: t('connectivity'),
      settings: [
        {
          id: 'offlineMode',
          label: t('offlineMode'),
          description: t('offlineModeDescription'),
          icon: Wifi,
          type: 'toggle',
          value: false,
        },
        {
          id: 'dataUsage',
          label: t('lowDataMode'),
          description: t('lowDataModeDescription'),
          icon: Download,
          type: 'toggle',
          value: false,
        },
      ],
    },
    {
      title: t('about'),
      settings: [
        {
          id: 'version',
          label: t('version'),
          description: 'AgriSaarthi v1.0.0',
          icon: Info,
          type: 'info',
        },
        {
          id: 'privacy',
          label: t('privacy'),
          description: t('privacyDescription'),
          icon: Shield,
          type: 'link',
        },
        {
          id: 'help',
          label: t('help'),
          description: t('helpDescription'),
          icon: HelpCircle,
          type: 'link',
        },
      ],
    },
  ];

  const renderSetting = (setting: any) => {
    const Icon = setting.icon;

    return (
      <div key={setting.id} className="flex items-center justify-between py-4">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center">
            <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">{setting.label}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">{setting.description}</p>
          </div>
        </div>

        <div className="flex-shrink-0">
          {setting.type === 'toggle' && (
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={setting.value}
                onChange={setting.onChange}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
            </label>
          )}

          {setting.type === 'select' && setting.options && (
            <select className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-green-500 focus:outline-none">
              {setting.options.map((option: any) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}

          {setting.type === 'link' && (
            <button className="text-green-600 dark:text-green-400 text-sm font-medium hover:underline">
              {t('learn')}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t('settings')}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {t('settingsDescription')}
        </p>
      </div>

      {/* Settings Groups */}
      {settingsGroups.map((group) => (
        <div key={group.title} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {group.title}
            </h3>
            
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {group.settings.map(renderSetting)}
            </div>
          </div>
        </div>
      ))}

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {t('quickActions')}
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          <button className="p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl font-medium hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors">
            {t('clearCache')}
          </button>
          
          <button className="p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-xl font-medium hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
            {t('exportData')}
          </button>
          
          <button className="p-4 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-xl font-medium hover:bg-orange-200 dark:hover:bg-orange-900/50 transition-colors">
            {t('resetSettings')}
          </button>
          
          <button className="p-4 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl font-medium hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors">
            {t('feedback')}
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {t('madeWith')} ❤️ {t('forFarmers')}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          © 2025 AgriSaarthi. {t('allRightsReserved')}
        </p>
      </div>
    </div>
  );
};

export default SettingsPanel;