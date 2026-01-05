
import React from 'react';
import { GeneratedIcon } from '../types';

interface IconPreviewProps {
  icon: GeneratedIcon | null;
  isGenerating: boolean;
}

const IconPreview: React.FC<IconPreviewProps> = ({ icon, isGenerating }) => {
  const handleDownload = () => {
    if (!icon) return;
    const link = document.createElement('a');
    link.href = icon.url;
    link.download = `AuraIcon-${icon.subject.replace(/\s+/g, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className={`relative aspect-square w-full max-w-md rounded-3xl overflow-hidden shadow-2xl bg-white border border-slate-100 flex items-center justify-center ${isGenerating ? 'animate-pulse' : ''}`}>
        {!icon && !isGenerating ? (
          <div className="text-center p-12 space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center">
              <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="space-y-1">
              <p className="text-slate-500 font-medium">Ready to visualize</p>
              <p className="text-sm text-slate-400">Your generated icon will appear here</p>
            </div>
          </div>
        ) : isGenerating ? (
          <div className="text-center p-12 space-y-4">
            <div className="w-16 h-16 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin mx-auto"></div>
            <p className="text-slate-500 animate-pulse">Designing minimal silhouette...</p>
          </div>
        ) : (
          <img
            src={icon!.url}
            alt={icon!.subject}
            className="w-full h-full object-contain"
          />
        )}
      </div>

      {icon && !isGenerating && (
        <div className="flex space-x-4 w-full max-w-md">
          <button
            onClick={handleDownload}
            className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-6 rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Download PNG</span>
          </button>
          <button
            className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-6 rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-sm"
            onClick={() => {
              navigator.clipboard.writeText(icon.url);
              alert('Copied Base64 to clipboard!');
            }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
            <span>Copy Base64</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default IconPreview;
