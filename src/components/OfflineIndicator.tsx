import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface OfflineIndicatorProps {
  isOnline: boolean;
}

const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ isOnline }) => {
  const { t } = useLanguage();

  if (isOnline) return null;

  return (
    <div className="fixed top-16 left-4 right-4 z-40">
      <div className="bg-orange-100 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200 px-4 py-3 rounded-xl shadow-sm flex items-center space-x-3">
        <WifiOff size={20} />
        <div className="flex-1">
          <p className="font-medium text-sm">{t('offlineMode')}</p>
          <p className="text-xs opacity-80">{t('offlineModeDescription')}</p>
        </div>
        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export default OfflineIndicator;