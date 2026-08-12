import React, { useState } from 'react';
import { LocationData } from '../../types';
import { Compass, MapPin, Navigation, Search } from 'lucide-react';

interface Props {
  data: LocationData;
  onChange: (data: LocationData) => void;
}

export const LocationForm: React.FC<Props> = ({ data, onChange }) => {
  const [loadingGeo, setLoadingGeo] = useState(false);
  const [geoError, setGeoError] = useState('');

  const handleChange = (field: keyof LocationData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    setLoadingGeo(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLoadingGeo(false);
        onChange({
          ...data,
          mode: 'coordinates',
          latitude: pos.coords.latitude.toFixed(6),
          longitude: pos.coords.longitude.toFixed(6),
        });
      },
      (err) => {
        setLoadingGeo(false);
        setGeoError('Could not fetch location: ' + err.message);
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg max-w-xs">
        <button
          type="button"
          onClick={() => handleChange('mode', 'search')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium transition-all ${
            data.mode === 'search'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Search className="w-3.5 h-3.5" /> Address / Place
        </button>
        <button
          type="button"
          onClick={() => handleChange('mode', 'coordinates')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium transition-all ${
            data.mode === 'coordinates'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Compass className="w-3.5 h-3.5" /> Lat / Lng
        </button>
      </div>

      {data.mode === 'search' ? (
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Address or Business Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <MapPin className="w-5 h-5 text-indigo-500" />
            </div>
            <input
              type="text"
              placeholder="e.g. Eiffel Tower, Paris, France"
              value={data.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Scans will open this place directly in Google Maps or Apple Maps.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Latitude
              </label>
              <input
                type="text"
                placeholder="e.g. 48.8584"
                value={data.latitude}
                onChange={(e) => handleChange('latitude', e.target.value)}
                className="block w-full px-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Longitude
              </label>
              <input
                type="text"
                placeholder="e.g. 2.2945"
                value={data.longitude}
                onChange={(e) => handleChange('longitude', e.target.value)}
                className="block w-full px-3 py-2.5 text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleGetCurrentLocation}
            disabled={loadingGeo}
            className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 py-1"
          >
            <Navigation className={`w-3.5 h-3.5 ${loadingGeo ? 'animate-spin' : ''}`} />
            {loadingGeo ? 'Getting current location...' : 'Use My Current GPS Location'}
          </button>

          {geoError && <p className="text-xs text-rose-500">{geoError}</p>}
        </div>
      )}
    </div>
  );
};
