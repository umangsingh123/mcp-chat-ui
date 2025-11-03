import React from 'react';
import './ToolIndicator.css';

const ToolIndicator = ({ toolCalls, processing }) => {
  if (processing) {
    return (
      <div className="tool-indicator processing">
        ⏳ AI is thinking...
      </div>
    );
  }

  if (!toolCalls || toolCalls === 0) {
    return null;
  }

  return (
    <div className="tool-indicator">
      🔧 Used {toolCalls} tool{toolCalls > 1 ? 's' : ''}
    </div>
  );
};

export default ToolIndicator;