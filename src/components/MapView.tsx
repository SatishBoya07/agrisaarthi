import React, { useState } from 'react';
import { MapPin, Navigation, Filter, Store, Truck, CloudRain } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface MapLocation {
  id: string;
  name: string;
  type: 'mandi' | 'store' | 'weather';
  distance: string;
  address: string;
  contact?: string;
  rating?: number;
}

const MapView: React.FC = () => {
  const { t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);

  const locations: MapLocation[] = [
    {
      id: '1',
      name: 'Central Mandi',
      type: 'mandi',
      distance: '2.5 km',
      address: 'Market Road, City Center',
      contact: '+91 98765 43210',
      rating: 4.5,
    },
    {
      id: '2',
      name: 'Agri Supply Store',
      type: 'store',
      distance: '1.8 km',
      address: 'Gandhi Nagar, Main Street',
      contact: '+91 98765 43211',
      rating: 4.2,
    },
    {
      id: '3',
      name: 'Weather Station',
      type: 'weather',
      distance: '3.2 km',
      address: 'Agricultural College Campus',
      contact: '+91 98765 43212',
    },
    {
      id: '4',
      name: 'Wholesale Mandi',
      type: 'mandi',
      distance: '5.1 km',
      address: 'Highway Bypass Road',
      contact: '+91 98765 43213',
      rating: 4.8,
    },
  ];

  const filters = [
    { id: 'all', label: t('all'), icon: MapPin },
    { id: 'mandi', label: t('mandis'), icon: Store },
    { id: 'store', label: t('stores'), icon: Truck },
    { id: 'weather', label: t('weather'), icon: CloudRain },
  ];

  const filteredLocations = selectedFilter === 'all' 
    ? locations 
    : locations.filter(loc => loc.type === selectedFilter);

  const getLocationIcon = (type: string) => {
    switch (type) {
      case 'mandi':
        return Store;
      case 'store':
        return Truck;
      case 'weather':
        return CloudRain;
      default:
        return MapPin;
    }
  };

  const getLocationColor = (type: string) => {
    switch (type) {
      case 'mandi':
        return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30';
      case 'store':
        return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30';
      case 'weather':
        return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30';
      default:
        return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/30';
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Filters */}
      <div className="p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2 overflow-x-auto">
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <Icon size={16} />
                <span className="text-sm font-medium">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="flex-1 bg-gray-100 dark:bg-gray-800 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">{t('mapComingSoon')}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              {t('mapDescription')}
            </p>
          </div>
        </div>

        {/* Current Location Button */}
        <button className="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
          <Navigation className="w-6 h-6 text-green-600 dark:text-green-400" />
        </button>
      </div>

      {/* Location List */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 max-h-80 overflow-y-auto">
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {t('nearbyLocations')} ({filteredLocations.length})
          </h3>
          
          <div className="space-y-3">
            {filteredLocations.map((location) => {
              const Icon = getLocationIcon(location.type);
              const colorClass = getLocationColor(location.type);
              
              return (
                <div
                  key={location.id}
                  onClick={() => setSelectedLocation(location)}
                  className="flex items-center space-x-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                    <Icon size={20} />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{location.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{location.address}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                        {location.distance}
                      </span>
                      {location.rating && (
                        <span className="text-sm text-yellow-600 dark:text-yellow-400">
                          ⭐ {location.rating}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <button className="p-2 text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                    <Navigation size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Location Details Modal */}
      {selectedLocation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50" onClick={() => setSelectedLocation(null)}>
          <div className="bg-white dark:bg-gray-800 w-full rounded-t-2xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-4" />
            
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getLocationColor(selectedLocation.type)}`}>
                {React.createElement(getLocationIcon(selectedLocation.type), { size: 24 })}
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {selectedLocation.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">{selectedLocation.address}</p>
                <p className="text-green-600 dark:text-green-400 font-semibold mb-4">
                  {selectedLocation.distance} away
                </p>
                
                {selectedLocation.contact && (
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    📞 {selectedLocation.contact}
                  </p>
                )}
                
                <div className="flex space-x-3">
                  <button className="flex-1 bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors">
                    {t('getDirections')}
                  </button>
                  <button className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    {t('call')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;