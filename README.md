# MCP Chat UI

A web-based chat interface for an AI-powered HR Assistant built with React and Model Context Protocol (MCP). This application provides real-time communication with an MCP server to handle employee information queries, HR policy inquiries, and employee management operations.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Class Diagrams](#class-diagrams)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Technologies](#technologies)
- [API & Message Protocol](#api--message-protocol)

## Overview

MCP Chat UI is a real-time conversational interface that connects to an MCP (Model Context Protocol) server via WebSocket. The application enables users to:

- Query employee information from databases
- Ask questions about HR policies (leave, benefits, remote work, etc.)
- Perform employee management operations
- Receive AI-powered responses with RAG (Retrieval Augmented Generation) support
- Track which tools/services were used to generate responses

## Features

### Core Features

- **Real-time Communication**: WebSocket-based bidirectional communication with MCP server
- **Message History**: Complete conversation tracking with timestamps
- **Connection Status**: Visual indicator for WebSocket connection state
- **Processing Indicator**: "AI is thinking..." animation during response generation
- **Source Attribution**: Shows which tools/services were used for each response
- **Quick Actions**: Pre-configured buttons for common queries
- **Auto-scroll**: Automatically scrolls to latest messages
- **Error Handling**: Graceful error display and connection management

### Quick Action Buttons

- List all employees
- Query leave policy
- Query 401k benefits
- Create new employee
- Query remote work policy

## Architecture

### System Architecture

```mermaid
graph TB
    subgraph "Frontend React Application"
        A[User Interface]
        B[React Components]
        C[WebSocket Service]
    end

    subgraph "Communication Layer"
        D[WebSocket Connection Port 5173 - 8082]
    end

    subgraph "Backend - MCP Server"
        E[MCP ServerPort 8082]
        F[Tool Handler]
        G[AI Processing]
    end

    subgraph "Data Sources"
        H[Employee Database]
        I[Policy Documents]
        J[HR Systems]
    end

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    G --> I
    G --> J

    style A fill:#e1f5ff
    style E fill:#ffe1e1
    style D fill:#fff4e1
```

### Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant ChatWindow
    participant WebSocketService
    participant MCPServer
    participant DataSources

    User->>ChatWindow: Types message & clicks Send
    ChatWindow->>WebSocketService: sendMessage(text, user_id, conversation_id)
    WebSocketService->>MCPServer: WebSocket message (JSON)

    MCPServer->>DataSources: Query data sources
    DataSources-->>MCPServer: Return results

    MCPServer->>WebSocketService: Status: "processing"
    WebSocketService->>ChatWindow: Update UI (show typing indicator)

    MCPServer->>WebSocketService: Response with sources & metadata
    WebSocketService->>ChatWindow: Display message
    ChatWindow->>User: Show AI response with sources
```

### Component Hierarchy

```mermaid
graph TD
    A[App.js<br/>Root Component] --> B[ChatWindow.js<br/>Main Container]

    B --> C[Header Section<br/>Connection Status]
    B --> D[Messages Container<br/>Scroll Area]
    B --> E[Quick Actions<br/>Button Group]
    B --> F[Message Form<br/>Input + Send]

    D --> G1[Message Component 1]
    D --> G2[Message Component 2]
    D --> G3[Message Component N]

    G1 --> H[ToolIndicator<br/>Sources Display]
    G2 --> H
    G3 --> H

    B -.-> I[WebSocketService<br/>Singleton Service]

    style A fill:#ff6b6b
    style B fill:#4ecdc4
    style I fill:#ffe66d
```

### State Management Flow

```mermaid
stateDiagram-v2
    [*] --> Disconnected
    Disconnected --> Connecting : connect()
    Connecting --> Connected : WebSocket open
    Connecting --> Disconnected : Connection failed

    Connected --> Processing : User sends message
    Processing --> Connected : Response received
    Processing --> Error : Error occurred
    Error --> Connected : Retry

    Connected --> Disconnected : disconnect() or connection lost
    Disconnected --> [*]

    note right of Processing
        isProcessing = true
        Shows typing indicator
        Disables input
    end note

    note right of Connected
        isConnected = true
        isProcessing = false
        Can send messages
    end note
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Running MCP Server on `ws://localhost:8082/ws/chat`

### Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd mcp-chat-ui
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to:

```text
http://localhost:5173
```

## Usage

### Running the Application

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Sending Messages

1. Type your message in the input field
2. Click "Send" or press Enter
3. Wait for the AI response with source attribution
4. View which tools were used via the ToolIndicator

### Quick Actions

Click any quick action button to send pre-configured queries:

- "List all employees"
- "What is the leave policy?"
- "Tell me about 401k benefits"
- "I want to create a new employee"
- "What is the remote work policy?"

## Project Structure

```text
mcp-chat-ui/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── main.js                 # React initialization
│   ├── App.js                  # Root component
│   ├── App.css                 # Global styles
│   ├── components/
│   │   ├── ChatWindow.js       # Main chat container (state management)
│   │   ├── ChatWindow.css      # Chat window styling
│   │   ├── Message.js          # Individual message display
│   │   ├── Message.css         # Message styling
│   │   ├── ToolIndicator.js    # Tool usage indicator
│   │   └── ToolIndicator.css   # Tool indicator styling
│   └── services/
│       └── websocketService.js # WebSocket client (singleton)
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite build configuration
└── README.md                   # This file
```

### Key Files

| File | Purpose |
|------|---------|
| `src/main.js` | Application entry point, renders React app |
| `src/App.js` | Root component with header and title |
| `src/components/ChatWindow.js` | Main container managing chat state and WebSocket |
| `src/components/Message.js` | Presentational component for individual messages |
| `src/components/ToolIndicator.js` | Shows tool usage and processing status |
| `src/services/websocketService.js` | Singleton service for WebSocket communication |

## Technologies

### Frontend Stack

- **React 18.2.0** - Component-based UI library
- **Vite 4.0.0** - Fast build tool and dev server
- **JavaScript (ES6+)** - Modern JavaScript with modules
- **CSS3** - Component-scoped styling
- **WebSocket API** - Native browser WebSocket support

### Development Tools

- **@vitejs/plugin-react** - React support for Vite
- **esbuild** - Fast JavaScript bundler with JSX
- **ESLint** - Code quality and linting

### Architecture Patterns

- **Component-Based Architecture** - Modular React components
- **Singleton Pattern** - Single WebSocketService instance
- **Observer Pattern** - Event-driven message handling
- **State Management** - React hooks (useState, useEffect, useRef)
- **Service Layer** - Separation of concerns via services

## API & Message Protocol

### WebSocket Endpoint

```text
ws://localhost:8082/ws/chat
```

### Client → Server Message Format

```javascript
{
  "message": "List all employees",
  "user_id": "hr_user",
  "conversation_id": "default"
}
```

### Server → Client Response Format

```javascript
{
  "type": "response",
  "response": "Here are all employees: ...",
  "sources": [
    {
      "tool": "employee_database",
      "description": "Employee information system"
    }
  ],
  "metadata": {
    "tool_calls_used": 1
  }
}
```

### Server → Client Status Format

```javascript
{
  "type": "status",
  "status": "processing"
}
```

### Message Types

| Type | Description | Displayed As |
|------|-------------|--------------|
| `user` | User-sent message | "You" (right-aligned) |
| `assistant` | AI response | "HR Assistant" (left-aligned) |
| `system` | System notification | Gray system message |
| `error` | Error message | Red error message |

## Configuration

### Development Server

- **Port**: 5173 (Vite default)
- **Hot Module Reload**: Enabled
- **Auto-open browser**: Disabled (manual)

### WebSocket Configuration

Update the WebSocket URL in `src/services/websocketService.js`:

```javascript
connect() {
  this.socket = new WebSocket('ws://localhost:8082/ws/chat');
  // ...
}
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on the GitHub repository.

---

### Built with React + Vite | Powered by Model Context Protocol
