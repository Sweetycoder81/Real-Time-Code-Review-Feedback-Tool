const OpenAI = require('openai');

// Check if API key exists
const hasApiKey = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here';

const openai = hasApiKey ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
}) : null;

async function analyzeCode(code, language = 'javascript') {
  try {
    // Demo mode if no API key
    if (!hasApiKey) {
      console.log('⚠️  Running in DEMO mode - No OpenAI API key provided');
      return {
        summary: '⚠️ Demo Mode: Add your OpenAI API key to backend/.env for real AI analysis. This is sample feedback.',
        quality: [
          { line: 1, issue: 'Consider adding JSDoc comments for better documentation', severity: 'low' },
          { line: 5, issue: 'Variable naming could be more descriptive', severity: 'medium' }
        ],
        security: [
          { line: 3, issue: 'Potential SQL injection vulnerability - use parameterized queries', severity: 'high' }
        ],
        performance: [
          { line: 10, suggestion: 'Consider using array methods like .map() instead of loops for better performance' }
        ],
        bestPractices: [
          { line: 2, suggestion: 'Use const instead of let for variables that don\'t change' },
          { line: 8, suggestion: 'Add error handling with try-catch blocks' }
        ],
        bugs: [
          { line: 7, bug: 'Possible null reference - add null check before accessing property', severity: 'medium' }
        ]
      };
    }
    const prompt = `You are an expert code reviewer. Analyze the following ${language} code and provide:
1. Code quality issues
2. Security vulnerabilities
3. Performance improvements
4. Best practices suggestions
5. Bug detection

Code:
\`\`\`${language}
${code}
\`\`\`

Provide your response in JSON format with the following structure:
{
  "quality": [{"line": number, "issue": "description", "severity": "low|medium|high"}],
  "security": [{"line": number, "issue": "description", "severity": "low|medium|high"}],
  "performance": [{"line": number, "suggestion": "description"}],
  "bestPractices": [{"line": number, "suggestion": "description"}],
  "bugs": [{"line": number, "bug": "description", "severity": "low|medium|high"}],
  "summary": "overall assessment"
}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an expert code reviewer specializing in code quality, security, and best practices.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000
    });

    const content = response.choices[0].message.content;
    
    // Try to parse JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return {
      summary: content,
      quality: [],
      security: [],
      performance: [],
      bestPractices: [],
      bugs: []
    };
  } catch (error) {
    console.error('AI Service Error:', error);
    throw new Error('Failed to analyze code with AI');
  }
}

module.exports = {
  analyzeCode
};
