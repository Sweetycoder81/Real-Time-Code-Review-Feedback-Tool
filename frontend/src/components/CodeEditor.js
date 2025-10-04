import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ code, language, onChange, analysis }) => {
  const handleEditorChange = (value) => {
    onChange(value || '');
  };

  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 shadow-xl">
      <div className="bg-slate-900 px-4 py-2 border-b border-slate-700">
        <h2 className="text-sm font-semibold text-slate-300">Code Editor</h2>
      </div>
      <Editor
        height="calc(100vh - 180px)"
        language={language}
        value={code}
        onChange={handleEditorChange}
        theme="vs-dark"
        options={{
          minimap: { enabled: true },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on',
          padding: { top: 16, bottom: 16 }
        }}
      />
    </div>
  );
};

export default CodeEditor;
