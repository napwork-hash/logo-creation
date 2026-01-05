
import React, { useState } from 'react';
import { PRESET_COLORS, SUGGESTED_SUBJECTS } from '../constants';
import { IconSettings } from '../types';

interface IconGeneratorProps {
  onGenerate: (settings: IconSettings) => void;
  isGenerating: boolean;
}

const IconGenerator: React.FC<IconGeneratorProps> = ({ onGenerate, isGenerating }) => {
  const [subject, setSubject] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    onGenerate({
      subject: subject.trim(),
      colorName: selectedColor.name,
      colorHex: selectedColor.hex
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-8">
      <div>
        <h2 className="text-lg font-semibold mb-1">Custom Icon</h2>
        <p className="text-sm text-slate-500">Define your subject and pick a theme.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">What's the subject?</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Apple, DNA Strand, Rocket Ship..."
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            required
          />
          <div className="flex flex-wrap gap-2 mt-2">
            {SUGGESTED_SUBJECTS.slice(0, 4).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Badge Background Color</label>
          <div className="grid grid-cols-4 gap-3">
            {PRESET_COLORS.map((color) => (
              <button
                key={color.hex}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`group relative aspect-square rounded-full flex items-center justify-center transition-all ${
                  selectedColor.hex === color.hex ? 'ring-4 ring-offset-2 ring-purple-400' : 'ring-1 ring-slate-200'
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {selectedColor.hex === color.hex && (
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {color.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isGenerating || !subject.trim()}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 ${
            isGenerating 
              ? 'bg-slate-300 cursor-not-allowed' 
              : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-purple-200 hover:-translate-y-0.5'
          }`}
        >
          {isGenerating ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin"></div>
              <span>Crafting Icon...</span>
            </div>
          ) : (
            'Generate Icon'
          )}
        </button>
      </form>
    </div>
  );
};

export default IconGenerator;
