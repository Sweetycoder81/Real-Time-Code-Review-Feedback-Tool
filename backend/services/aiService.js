const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function analyzeCode(code, language = 'javascript') {
  try {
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
