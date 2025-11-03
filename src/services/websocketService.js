class WebSocketService {
    constructor() {
      this.socket = null;
      this.messageHandlers = new Set();
      this.connectionHandlers = new Set();
    }
  
    connect() {
      this.socket = new WebSocket('ws://localhost:8082/ws/chat');
      
      this.socket.onopen = (event) => {
        console.log('✅ Connected to MCP Server');
        this.connectionHandlers.forEach(handler => handler(true));
      };
  
      this.socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        console.log('📨 Received:', data);
        this.messageHandlers.forEach(handler => handler(data));
      };
  
      this.socket.onclose = (event) => {
        console.log('🔌 Connection closed');
        this.connectionHandlers.forEach(handler => handler(false));
      };
  
      this.socket.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
      };
    }
  
    sendMessage(message, user_id = 'hr_user', conversation_id = 'default') {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        const payload = {
          message,
          user_id,
          conversation_id
        };
        this.socket.send(JSON.stringify(payload));
        return true;
      }
      return false;
    }
  
    addMessageHandler(handler) {
      this.messageHandlers.add(handler);
    }
  
    removeMessageHandler(handler) {
      this.messageHandlers.delete(handler);
    }
  
    addConnectionHandler(handler) {
      this.connectionHandlers.add(handler);
    }
  
    disconnect() {
      if (this.socket) {
        this.socket.close();
      }
    }
  }
  
  export const websocketService = new WebSocketService();