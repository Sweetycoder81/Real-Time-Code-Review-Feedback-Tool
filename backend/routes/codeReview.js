const express = require('express');
const router = express.Router();
const { analyzeCode } = require('../services/aiService');

// Analyze code endpoint
router.post('/analyze', async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    const analysis = await analyzeCode(code, language || 'javascript');
    
    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    console.error('Error analyzing code:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze code',
      message: error.message
    });
  }
});

module.exports = router;
