
import React, { useState, useEffect } from 'react';
import { CODING_LANGUAGES } from '../constants';
import { Terminal, Play, X, RotateCcw, Share2, Loader2, ExternalLink } from 'lucide-react';

const CodingPage: React.FC = () => {
  const [activeLanguage, setActiveLanguage] = useState<typeof CODING_LANGUAGES[0] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Reset loading state when language changes
  useEffect(() => {
    if (activeLanguage) {
      setIsLoading(true);
    }
  }, [activeLanguage]);

  return (
    <div className="min-h-screen bg-gray-900 py-20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-extrabold font-poppins mb-6">BrightX Online IDE</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Master coding with our integrated environment. No setup required, just start typing and run your code.</p>
        </div>

        {!activeLanguage ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CODING_LANGUAGES.map((lang) => {
              const Icon = lang.icon;
              return (
                <div 
                  key={lang.id}
                  onClick={() => setActiveLanguage(lang)}
                  className="group relative bg-white/5 border border-white/10 p-10 rounded-[3rem] hover:bg-white/10 transition-all cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
                >
                  <div className={`${lang.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-8 transition-transform group-hover:rotate-12`}>
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">{lang.name}</h3>
                  <p className="text-gray-400 mb-8 leading-relaxed">{lang.description}</p>
                  <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center group-hover:bg-blue-500 transition-all">
                    Launch Compiler
                    <Play className="ml-2 w-4 h-4 fill-current" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="animate-in zoom-in-95 duration-500">
            <div className="flex flex-col md:flex-row items-center justify-between mb-6 bg-white/5 p-4 rounded-2xl border border-white/10 space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setActiveLanguage(null)}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                  title="Go Back"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="flex items-center space-x-3">
                  <div className={`${activeLanguage.color} p-2 rounded-lg`}>
                    <activeLanguage.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold">{activeLanguage.name} IDE</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <a 
                  href={activeLanguage.compilerUrl.split('?')[0]} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all font-bold text-sm text-blue-400"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="hidden sm:inline">Open Full Screen</span>
                </a>
                <button 
                  onClick={() => {
                    const current = activeLanguage;
                    setActiveLanguage(null);
                    setTimeout(() => setActiveLanguage(current), 50);
                  }}
                  className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all font-bold text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="hidden sm:inline">Reload IDE</span>
                </button>
              </div>
            </div>

            <div className="relative w-full h-[700px] bg-white rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/5">
              {isLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gray-900">
                  <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
                  <p className="text-gray-400 font-medium">Booting {activeLanguage.name} Environment...</p>
                  <p className="text-gray-500 text-xs mt-2">If this takes too long, try clicking "Open Full Screen" above.</p>
                </div>
              )}
              
              <iframe 
                src={activeLanguage.compilerUrl} 
                className={`w-full h-full border-none transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                title={`${activeLanguage.name} Online Compiler`}
                allow="clipboard-write; execution-management"
                onLoad={() => setIsLoading(false)}
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
              />
              
              {!isLoading && (
                <div className="absolute top-4 right-4 pointer-events-none">
                   <div className="bg-gray-900/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                     <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">BrightX Inbuilt Mode</span>
                   </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodingPage;
