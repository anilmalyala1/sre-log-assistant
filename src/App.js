import React from 'react';
import './index.css';
import ChatInterface from './components/ChatInterface';

function App() {
  return (
    <div className="app-container" style={{ width: '100%', maxWidth: '800px', padding: '2rem' }}>
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', background: 'linear-gradient(to right, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          SRE Log Assistant
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Query Elasticsearch logs with natural language
        </p>
      </header>
      <main>
        <ChatInterface />
      </main>
    </div>
  );
}

export default App;
