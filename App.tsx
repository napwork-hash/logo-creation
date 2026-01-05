
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import IconGenerator from './components/IconGenerator';
import IconPreview from './components/IconPreview';
import IconHistory from './components/IconHistory';
import { GeneratedIcon, IconSettings } from './types';
import { generateIcon } from './services/geminiService';

const App: React.FC = () => {
  const [history, setHistory] = useState<GeneratedIcon[]>([]);
  const [currentIcon, setCurrentIcon] = useState<GeneratedIcon | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (settings: IconSettings) => {
    setIsGenerating(true);
    setError(null);
    try {
      const url = await generateIcon(settings.subject, settings.colorName, settings.colorHex);
      
      const newIcon: GeneratedIcon = {
        id: crypto.randomUUID(),
        url,
        subject: settings.subject,
        color: settings.colorName,
        hex: settings.colorHex,
        timestamp: Date.now(),
      };
      
      setCurrentIcon(newIcon);
      setHistory(prev => [newIcon, ...prev].slice(0, 12)); // Keep last 12
    } catch (err: any) {
      setError(err.message || 'Failed to generate icon. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const handleSelectFromHistory = useCallback((icon: GeneratedIcon) => {
    setCurrentIcon(icon);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-purple-100 selection:text-purple-700 pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Controls - Left */}
          <div className="lg:col-span-5 space-y-8 sticky top-24">
            <div className="space-y-2">
              <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                Craft Brand Icons <br />
                <span className="text-purple-600">in Seconds.</span>
              </h2>
              <p className="text-slate-500 max-w-md">
                Generate high-quality, minimal silhouette icons with clean circular backgrounds. Perfect for web apps, branding, and UI design.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start space-x-3">
                <svg className="w-5 h-5 text-red-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-red-700">Generation Failed</p>
                  <p className="text-xs text-red-600 mt-1">{error}</p>
                </div>
                <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            <IconGenerator onGenerate={handleGenerate} isGenerating={isGenerating} />
          </div>

          {/* Preview - Right */}
          <div className="lg:col-span-7">
            <IconPreview icon={currentIcon} isGenerating={isGenerating} />
          </div>
        </div>

        {/* History Section */}
        <IconHistory history={history} onSelect={handleSelectFromHistory} />
        
        {/* Features/Trust Section */}
        <section className="mt-32 pt-20 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-900">Vector Aesthetic</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Crisp, geometric silhouettes that look like they were hand-crafted in Illustrator.</p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.172-1.172a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-900">Custom Colors</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Choose from curated palettes or your own brand hex codes to match your interface.</p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-900">AI Powered</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Leveraging Gemini Flash 2.5 Image for ultra-fast, high-fidelity icon generation.</p>
          </div>
        </section>
      </main>

      <footer className="mt-20 py-8 border-t border-slate-200 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} AuraIcon. Built for professional designers.</p>
      </footer>
    </div>
  );
};

export default App;
