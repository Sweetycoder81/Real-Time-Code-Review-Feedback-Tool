import React from 'react';
import { AlertCircle, Shield, Zap, CheckCircle, Bug, Loader } from 'lucide-react';

const FeedbackPanel = ({ analysis, isAnalyzing }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'medium':
        return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'low':
        return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      default:
        return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
    }
  };

  const renderSection = (title, items, icon, emptyMessage) => {
    if (!items || items.length === 0) {
      return (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            {icon}
            <h3 className="font-semibold text-white">{title}</h3>
          </div>
          <p className="text-sm text-slate-500 italic">{emptyMessage}</p>
        </div>
      );
    }

    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          {icon}
          <h3 className="font-semibold text-white">{title}</h3>
          <span className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded-full">
            {items.length}
          </span>
        </div>
        <div className="space-y-2">
          {items.map((item, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border ${getSeverityColor(item.severity)}`}
            >
              {item.line && (
                <div className="text-xs font-mono mb-1 opacity-75">Line {item.line}</div>
              )}
              <div className="text-sm">
                {item.issue || item.suggestion || item.bug}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (isAnalyzing) {
    return (
      <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-xl p-6">
        <div className="flex flex-col items-center justify-center h-full">
          <Loader className="animate-spin text-primary-500 mb-4" size={48} />
          <p className="text-slate-400">Analyzing your code...</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-xl p-6">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <Code2 className="text-slate-600 mb-4" size={64} />
          <h3 className="text-xl font-semibold text-white mb-2">No Analysis Yet</h3>
          <p className="text-slate-400">
            Write some code and click "Analyze Code" to get AI-powered feedback
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-xl overflow-hidden">
      <div className="bg-slate-900 px-4 py-3 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-300">AI Feedback</h2>
      </div>
      
      <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
        {analysis.summary && (
          <div className="mb-6 p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg">
            <h3 className="font-semibold text-primary-400 mb-2">Summary</h3>
            <p className="text-sm text-slate-300">{analysis.summary}</p>
          </div>
        )}

        {renderSection(
          'Security Issues',
          analysis.security,
          <Shield className="text-red-500" size={20} />,
          'No security issues detected'
        )}

        {renderSection(
          'Bugs',
          analysis.bugs,
          <Bug className="text-orange-500" size={20} />,
          'No bugs detected'
        )}

        {renderSection(
          'Code Quality',
          analysis.quality,
          <AlertCircle className="text-yellow-500" size={20} />,
          'Code quality looks good'
        )}

        {renderSection(
          'Performance',
          analysis.performance,
          <Zap className="text-blue-500" size={20} />,
          'No performance improvements suggested'
        )}

        {renderSection(
          'Best Practices',
          analysis.bestPractices,
          <CheckCircle className="text-green-500" size={20} />,
          'Following best practices'
        )}
      </div>
    </div>
  );
};

// Import Code2 icon
const Code2 = ({ size, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </svg>
);

export default FeedbackPanel;
