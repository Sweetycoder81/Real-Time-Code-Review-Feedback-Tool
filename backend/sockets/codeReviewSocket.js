const { analyzeCode } = require('../services/aiService');

function initializeSocketHandlers(io) {
  io.on('connection', (socket) => {
    console.log('✅ Client connected:', socket.id);

    // Handle real-time code analysis
    socket.on('analyze-code', async (data) => {
      try {
        const { code, language } = data;
        
        // Emit analyzing status
        socket.emit('analysis-status', { status: 'analyzing' });

        // Perform AI analysis
        const analysis = await analyzeCode(code, language);

        // Send results back to client
        socket.emit('analysis-result', {
          success: true,
          analysis,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        console.error('Socket analysis error:', error);
        socket.emit('analysis-error', {
          success: false,
          error: error.message
        });
      }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('❌ Client disconnected:', socket.id);
    });
  });
}

module.exports = {
  initializeSocketHandlers
};
