# Real-Time Code Review/Feedback Tool 

An intelligent, real-time code review tool powered by AI that provides instant feedback on code quality, security, and best practices as developers type.

## Overview

This project uses **Node.js** with the **OpenAI API** to give developers instant, contextual suggestions on:
- Code quality
- Security vulnerabilities
- Performance optimizations
- Best practices
- Bug detection

## Features

- **Real-Time Analysis**: Get instant feedback as you type
- **AI-Powered**: Leverages OpenAI GPT-4 for intelligent code reviews
- **Multi-Language Support**: JavaScript, TypeScript, Python, Java, C++, C#, Go, Rust, PHP, Ruby
- **Modern UI**: Beautiful, responsive interface built with React and TailwindCSS
- **WebSocket Communication**: Real-time bidirectional communication for instant feedback
- **Monaco Editor**: Professional code editor with syntax highlighting

## Quick Start

### Prerequisites
- Node.js v16+
- OpenAI API Key

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd "Code Review"
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Add your OpenAI API key to .env
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install
cp .env.example .env
```

4. **Run the Application**

Terminal 1 (Backend):
```bash
cd backend
npm start
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

5. **Open your browser** at `http://localhost:3000`

## Documentation

- [Setup Guide](SETUP.md) - Detailed installation and configuration
- [Project Structure](PROJECT_STRUCTURE.md) - Architecture and code organization

## Tech Stack

**Backend:**
- Node.js & Express.js
- Socket.IO (WebSocket)
- OpenAI API

**Frontend:**
- React 18
- Monaco Editor
- TailwindCSS
- Lucide Icons
- Socket.IO Client

## Screenshots

*Coming soon...*

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning and development.

## Support

For issues and questions, please open an issue on GitHub.