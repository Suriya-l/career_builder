import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, FileText, Search, RefreshCw, Sun, Moon } from 'lucide-react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './index.css';

function App() {
  const [file, setFile] = useState(null);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('active');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('active');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('active');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelection(e.target.files[0]);
    }
  };

  const handleFileSelection = (selectedFile) => {
    if (selectedFile.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      setFile(null);
      return;
    }
    setError(null);
    setFile(selectedFile);
  };

  const handleSubmit = async () => {
    if (!file) return;
    
    setLoading(true);
    setError(null);
    setResults(null);

    const formData = new FormData();
    formData.append('file', file);
    if (apiKey) {
      formData.append('api_key', apiKey);
    }

    try {
      // In development, assume FastAPI runs on localhost:8000
      const response = await axios.post('http://localhost:8000/api/analyze-resume', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data && response.data.status === 'success') {
        setResults(response.data.results);
      } else {
        setError('Failed to analyze the resume. Unexpected response format.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred while connecting to the server.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResults(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="app-container">
      <button 
        className="theme-toggle-btn" 
        onClick={() => setIsDarkMode(!isDarkMode)}
        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      <header>
        <h1>Career Builder</h1>
        <p className="subtitle">AI-Powered Resume Analysis & Job Matching</p>
      </header>

      <div className="glass-panel">
        {!loading && !results && (
          <div className="setup-section">
            <div className="input-group">
              <label htmlFor="api-key">Gemini API Key (Optional if set in backend)</label>
              <input 
                type="password" 
                id="api-key" 
                placeholder="AIzaSy..." 
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>

            <div 
              className="upload-area"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="application/pdf" 
                style={{ display: 'none' }} 
              />
              <UploadCloud size={48} className="upload-icon" />
              <h3>Drag & Drop your Resume</h3>
              <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>or click to browse (PDF only)</p>
              
              {file && (
                <div className="file-info">
                  <FileText size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
                  {file.name}
                </div>
              )}
            </div>

            {error && (
              <div style={{ color: '#ef4444', marginTop: '1rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>
                {error}
              </div>
            )}

            <button 
              className="btn" 
              onClick={handleSubmit}
              disabled={!file}
            >
              <Search size={20} />
              Find Matching Jobs
            </button>
          </div>
        )}

        {loading && (
          <div className="loader-container">
            <div className="spinner"></div>
            <p className="loader-text">AI Agents are analyzing your profile & scouring the web...</p>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '1rem' }}>This may take a minute or two.</p>
          </div>
        )}

        {results && (
          <div className="results-container">
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-color)' }}>Your AI Career Analysis</h2>
            <div className="results-content markdown-body">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} />
                }}
              >
                {results}
              </ReactMarkdown>
            </div>
            <button className="btn reset-btn" onClick={handleReset}>
              <RefreshCw size={20} />
              Analyze Another Resume
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
