import React from 'react';
import ChatWindow from './components/ChatWindow';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Employee MCP Chat</h1>
        <p>AI-powered HR Assistant with RAG and Employee Management</p>
      </header>
      <main>
        <ChatWindow />
      </main>
    </div>
  );
}

export default App;