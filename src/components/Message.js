import React from 'react';
import './Message.css';

const Message = ({ message, type, sources, timestamp }) => {
  const isUser = type === 'user';
  
  return (
    <div className={`message ${isUser ? 'user-message' : 'assistant-message'}`}>
      <div className="message-header">
        <span className="message-sender">
          {isUser ? 'You' : 'HR Assistant'}
        </span>
        <span className="message-time">
          {timestamp || new Date().toLocaleTimeString()}
        </span>
      </div>
      
      <div className="message-content">
        {message}
      </div>
      
      {sources && sources.length > 0 && (
        <div className="message-sources">
          <small>Sources: {sources.map(s => s.tool).join(', ')}</small>
        </div>
      )}
    </div>
  );
};

export default Message;