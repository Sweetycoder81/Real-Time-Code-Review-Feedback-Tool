# Setup Guide - Real-Time Code Review Tool

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API Key

## Installation Steps

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd "Code Review"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```
PORT=5000
OPENAI_API_KEY=your_actual_openai_api_key_here
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:

```bash
cp .env.example .env
```

The default configuration should work:

```
REACT_APP_SOCKET_URL=http://localhost:5000
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

The backend will run on `http://localhost:5000`

For development with auto-reload:

```bash
npm run dev
```

### Start Frontend Application

In a new terminal:

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`

## Getting an OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and add it to your backend `.env` file

## Features

- **Real-time Code Analysis**: Get instant feedback as you type
- **AI-Powered Reviews**: Leverages OpenAI GPT-4 for intelligent code review
- **Multi-Language Support**: Supports JavaScript, Python, Java, C++, and more
- **Security Scanning**: Identifies potential security vulnerabilities
- **Performance Suggestions**: Get tips to optimize your code
- **Best Practices**: Learn industry-standard coding practices
- **Bug Detection**: Catch bugs before they make it to production

## Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify your OpenAI API key is correct
- Ensure all dependencies are installed

### Frontend won't connect
- Make sure backend is running first
- Check the REACT_APP_SOCKET_URL in frontend .env
- Clear browser cache and reload

### API Errors
- Verify your OpenAI API key has sufficient credits
- Check your internet connection
- Review backend logs for detailed error messages

## Tech Stack

**Backend:**
- Node.js
- Express.js
- Socket.IO (WebSocket)
- OpenAI API

**Frontend:**
- React
- Monaco Editor
- TailwindCSS
- Lucide Icons
- Socket.IO Client

## License

MIT
