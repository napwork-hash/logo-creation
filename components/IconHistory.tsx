
import React from 'react';
import { GeneratedIcon } from '../types';

interface IconHistoryProps {
  history: GeneratedIcon[];
  onSelect: (icon: GeneratedIcon) => void;
}

const IconHistory: React.FC<IconHistoryProps> = ({ history, onSelect }) => {
  if (history.length === 0) return null;

  return (
    <section className="mt-16 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-900">Recent Creations</h3>
        <span className="text-sm text-slate-400 font-medium">{history.length} icons generated</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {history.map((icon) => (
          <button
            key={icon.id}
            onClick={() => onSelect(icon)}
            className="group relative aspect-square bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-purple-200 transition-all p-2"
          >
            <img
              src={icon.url}
              alt={icon.subject}
              className="w-full h-full object-contain rounded-lg transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center">
              <p className="text-[10px] text-white font-bold truncate w-full">{icon.subject}</p>
              <div 
                className="w-3 h-3 rounded-full mt-1 border border-white/20" 
                style={{ backgroundColor: icon.hex }}
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default IconHistory;
