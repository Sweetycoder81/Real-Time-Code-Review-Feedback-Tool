import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import CodeEditor from './components/CodeEditor';
import FeedbackPanel from './components/FeedbackPanel';
import Header from './components/Header';
import './App.css';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

function App() {
  const [socket, setSocket] = useState(null);
  const [code, setCode] = useState('// Write your code here...\n');
  const [language, setLanguage] = useState('javascript');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io(SOCKET_URL);
    
    newSocket.on('connect', () => {
      console.log('Connected to server');
      setConnectionStatus('connected');
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnectionStatus('disconnected');
    });

    newSocket.on('analysis-status', (data) => {
      if (data.status === 'analyzing') {
        setIsAnalyzing(true);
      }
    });

    newSocket.on('analysis-result', (data) => {
      setIsAnalyzing(false);
      if (data.success) {
        setAnalysis(data.analysis);
      }
    });

    newSocket.on('analysis-error', (data) => {
      setIsAnalyzing(false);
      console.error('Analysis error:', data.error);
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  const handleCodeChange = (newCode) => {
    setCode(newCode);
  };

  const handleAnalyze = () => {
    if (socket && code.trim()) {
      socket.emit('analyze-code', { code, language });
    }
  };

  return (
    <div className="App">
      <Header 
        connectionStatus={connectionStatus}
        language={language}
        onLanguageChange={setLanguage}
        onAnalyze={handleAnalyze}
        isAnalyzing={isAnalyzing}
      />
      <div className="main-container">
        <CodeEditor 
          code={code}
          language={language}
          onChange={handleCodeChange}
          analysis={analysis}
        />
        <FeedbackPanel 
          analysis={analysis}
          isAnalyzing={isAnalyzing}
        />
      </div>
    </div>
  );
}

export default App;
