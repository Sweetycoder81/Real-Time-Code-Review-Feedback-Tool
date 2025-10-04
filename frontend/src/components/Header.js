import React from 'react';
import { Code2, Play, Wifi, WifiOff } from 'lucide-react';

const Header = ({ connectionStatus, language, onLanguageChange, onAnalyze, isAnalyzing }) => {
  const languages = [
    'javascript',
    'typescript',
    'python',
    'java',
    'cpp',
    'csharp',
    'go',
    'rust',
    'php',
    'ruby'
  ];

  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Code2 className="text-primary-500" size={32} />
          <div>
            <h1 className="text-2xl font-bold text-white">Code Review AI</h1>
            <p className="text-sm text-slate-400">Real-time feedback as you type</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>
                {lang.charAt(0).toUpperCase() + lang.slice(1)}
              </option>
            ))}
          </select>

          <button
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="bg-primary-600 hover:bg-primary-700 disabled:bg-slate-600 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <Play size={18} />
            {isAnalyzing ? 'Analyzing...' : 'Analyze Code'}
          </button>

          <div className="flex items-center gap-2">
            {connectionStatus === 'connected' ? (
              <>
                <Wifi className="text-green-500" size={20} />
                <span className="text-sm text-green-500">Connected</span>
              </>
            ) : (
              <>
                <WifiOff className="text-red-500" size={20} />
                <span className="text-sm text-red-500">Disconnected</span>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
