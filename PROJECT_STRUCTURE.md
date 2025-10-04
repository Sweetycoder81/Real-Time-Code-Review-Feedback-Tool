# Project Structure

```
Code Review/
├── backend/                    # Node.js backend server
│   ├── routes/                # API routes
│   │   └── codeReview.js     # Code review endpoints
│   ├── services/              # Business logic
│   │   └── aiService.js      # OpenAI integration
│   ├── sockets/               # WebSocket handlers
│   │   └── codeReviewSocket.js
│   ├── server.js              # Main server file
│   ├── package.json           # Backend dependencies
│   ├── .env.example           # Environment variables template
│   └── .env                   # Your environment variables (not in git)
│
├── frontend/                   # React frontend application
│   ├── public/                # Static files
│   │   └── index.html        # HTML template
│   ├── src/                   # Source code
│   │   ├── components/       # React components
│   │   │   ├── Header.js     # Top navigation bar
│   │   │   ├── CodeEditor.js # Monaco code editor
│   │   │   └── FeedbackPanel.js # AI feedback display
│   │   ├── App.js            # Main app component
│   │   ├── App.css           # App styles
│   │   ├── index.js          # Entry point
│   │   └── index.css         # Global styles (Tailwind)
│   ├── package.json           # Frontend dependencies
│   ├── tailwind.config.js     # Tailwind configuration
│   ├── postcss.config.js      # PostCSS configuration
│   ├── .env.example           # Environment variables template
│   └── .env                   # Your environment variables (not in git)
│
├── README.md                   # Project overview
├── SETUP.md                    # Setup instructions
├── PROJECT_STRUCTURE.md        # This file
└── .gitignore                 # Git ignore rules
```

## Key Components

### Backend

**server.js**
- Initializes Express server
- Sets up Socket.IO for real-time communication
- Configures middleware (CORS, body-parser)
- Defines API routes

**routes/codeReview.js**
- REST API endpoint for code analysis
- Handles POST requests to `/api/code-review/analyze`

**services/aiService.js**
- Integrates with OpenAI API
- Formats prompts for code review
- Parses AI responses into structured feedback

**sockets/codeReviewSocket.js**
- Handles WebSocket connections
- Manages real-time code analysis events
- Emits analysis results to clients

### Frontend

**App.js**
- Main application component
- Manages WebSocket connection
- Handles state for code, analysis, and connection status

**components/Header.js**
- Navigation bar with branding
- Language selector
- Analyze button
- Connection status indicator

**components/CodeEditor.js**
- Monaco Editor integration
- Syntax highlighting
- Line numbers and minimap

**components/FeedbackPanel.js**
- Displays AI analysis results
- Categorizes feedback (security, bugs, quality, etc.)
- Color-coded severity indicators

## Data Flow

1. User types code in CodeEditor
2. User clicks "Analyze Code" button
3. Frontend emits `analyze-code` event via WebSocket
4. Backend receives event and calls OpenAI API
5. AI analyzes code and returns structured feedback
6. Backend emits `analysis-result` event to client
7. Frontend updates FeedbackPanel with results

## Communication

- **REST API**: Used for traditional HTTP requests
- **WebSocket**: Used for real-time bidirectional communication
- **Events**:
  - `analyze-code`: Client → Server (request analysis)
  - `analysis-status`: Server → Client (analysis in progress)
  - `analysis-result`: Server → Client (analysis complete)
  - `analysis-error`: Server → Client (error occurred)
