import React, { useState, useEffect, useRef } from 'react';
import Message from './Message';
import ToolIndicator from './ToolIndicator';
import { websocketService } from '../services/websocketService';
import './ChatWindow.css';

const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Setup WebSocket handlers
    websocketService.addConnectionHandler(setIsConnected);
    
    websocketService.addMessageHandler((data) => {
      if (data.type === 'system') {
        setMessages(prev => [...prev, {
          id: Date.now(),
          type: 'system',
          message: data.message,
          timestamp: new Date().toLocaleTimeString()
        }]);
      } else if (data.type === 'status') {
        setIsProcessing(data.status === 'processing');
      } else if (data.type === 'response') {
        setIsProcessing(false);
        setMessages(prev => [...prev, {
          id: Date.now(),
          type: 'assistant',
          message: data.response,
          sources: data.sources,
          toolCalls: data.metadata?.tool_calls_used,
          timestamp: new Date().toLocaleTimeString()
        }]);
      } else if (data.type === 'error') {
        setIsProcessing(false);
        setMessages(prev => [...prev, {
          id: Date.now(),
          type: 'error',
          message: data.message,
          timestamp: new Date().toLocaleTimeString()
        }]);
      }
    });

    // Connect to WebSocket
    websocketService.connect();

    // Cleanup on unmount
    return () => {
      websocketService.disconnect();
    };
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !isConnected) return;

    // Add user message to UI immediately
    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: inputMessage,
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMessage]);
    
    // Send to server
    const sent = websocketService.sendMessage(inputMessage);
    if (sent) {
      setInputMessage('');
      setIsProcessing(true);
    }
  };

  const quickActions = [
    "List all employees",
    "What's the leave policy?",
    "Tell me about 401k benefits",
    "Create a new employee",
    "What's the remote work policy?"
  ];

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>HR Assistant</h2>
        <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? '✅ Connected' : '❌ Disconnected'}
        </div>
      </div>

      <div className="messages-container">
        {messages.map((msg) => (
          <Message
            key={msg.id}
            type={msg.type}
            message={msg.message}
            sources={msg.sources}
            timestamp={msg.timestamp}
          />
        ))}
        {isProcessing && (
          <div className="typing-indicator">
            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <ToolIndicator 
        toolCalls={messages[messages.length - 1]?.toolCalls} 
        processing={isProcessing}
      />

      <div className="quick-actions">
        {quickActions.map((action, index) => (
          <button
            key={index}
            className="quick-action-btn"
            onClick={() => setInputMessage(action)}
            disabled={!isConnected}
          >
            {action}
          </button>
        ))}
      </div>

      <form onSubmit={handleSendMessage} className="message-form">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask about employees or HR policies..."
          disabled={!isConnected || isProcessing}
          className="message-input"
        />
        <button 
          type="submit" 
          disabled={!inputMessage.trim() || !isConnected || isProcessing}
          className="send-button"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;