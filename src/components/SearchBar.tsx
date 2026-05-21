import { MapPin, Search } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Location } from '../types';
import { searchLocations } from '../api';

type Props = {
  onSelect: (loc: Location) => void;
  onLocateMe: () => void;
  unit: 'C' | 'F';
  onToggleUnit: () => void;
};

export default function SearchBar({ onSelect, onLocateMe, unit, onToggleUnit }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const delayDebounceFn = setTimeout(() => {
      setLoading(true);
      searchLocations(query)
        .then((res) => {
          setResults(res);
          setShowDropdown(true);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="sticky top-0 z-50 p-4 bg-white/80 dark:bg-[#0F1117]/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 flex gap-2 items-center">
      <div ref={wrapperRef} className="relative flex-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Cari kota..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-blue-500 transition-shadow text-sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => { if (results.length > 0) setShowDropdown(true); }}
          />
          {loading ? (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <button 
              onClick={onLocateMe}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors"
              aria-label="Gunakan lokasi saya"
            >
              <MapPin className="w-4 h-4" />
            </button>
          )}
        </div>

        {showDropdown && results.length > 0 && (
          <ul className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl shadow-lg overflow-hidden z-50">
            {results.map((loc) => (
              <li key={loc.id}>
                <button
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 text-sm text-gray-800 dark:text-gray-200"
                  onClick={() => {
                    onSelect(loc);
                    setShowDropdown(false);
                    setQuery('');
                  }}
                >
                  <span className="font-medium">{loc.name}</span>
                  {loc.admin1 && <span className="text-gray-500 dark:text-gray-400 ml-1">, {loc.admin1}</span>}
                  <span className="text-gray-400 dark:text-gray-500 ml-1">({loc.country})</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={onToggleUnit}
        className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-200 font-medium text-sm hover:bg-gray-100 dark:hover:bg-slate-700 transition"
      >
        °{unit}
      </button>
    </div>
  );
}
