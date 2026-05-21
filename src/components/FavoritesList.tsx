import { Location } from '../types';
import { ChevronRight, Trash2 } from 'lucide-react';

type Props = {
  favorites: Location[];
  onSelect: (loc: Location) => void;
  onRemove: (id: number) => void;
};

export default function FavoritesList({ favorites, onSelect, onRemove }: Props) {
  if (favorites.length === 0) return null;

  return (
    <div className="px-4 pb-8">
      <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 px-1">Kota Tersimpan</h2>
      <div className="bg-white dark:bg-[#1C1F2A] rounded-2xl border border-gray-100 dark:border-slate-800/60 p-2 shadow-sm">
        {favorites.map((fav, i) => (
          <div 
            key={fav.id}
            className={`flex items-center group ${i !== favorites.length - 1 ? 'border-b border-gray-50 dark:border-slate-800/40' : ''}`}
          >
            <button
              className="flex-1 flex justify-between justify-items-center items-center py-3 px-3 hover:bg-gray-50 dark:hover:bg-slate-700/30 rounded-lg transition-colors text-left"
              onClick={() => onSelect(fav)}
            >
              <div>
                <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">{fav.name}</span>
                {fav.country && <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">{fav.country}</span>}
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            <button 
              onClick={() => onRemove(fav.id)}
              className="p-3 text-red-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Hapus"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
