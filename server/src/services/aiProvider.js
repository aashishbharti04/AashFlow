const { GoogleGenerativeAI } = require('@google/generative-ai');
const OpenAI = require('openai');
const Groq = require('groq-sdk');
const { CohereClientV2 } = require('cohere-ai');

// Unified AI provider — works with Gemini, OpenAI, Groq, or Cohere
async function callAI(prompt, { provider = 'gemini', apiKey, maxTokens = 500, temperature = 0.8 }) {
  if (!apiKey) throw new Error(`API key is required. Add your ${provider} key in Settings.`);

  switch (provider) {
    case 'gemini':
      return callGemini(prompt, apiKey, maxTokens, temperature);
    case 'openai':
      return callOpenAI(prompt, apiKey, maxTokens, temperature);
    case 'groq':
      return callGroq(prompt, apiKey, maxTokens, temperature);
    case 'cohere':
      return callCohere(prompt, apiKey, maxTokens, temperature);
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}

async function callGemini(prompt, apiKey, maxTokens, temperature) {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { maxOutputTokens: maxTokens, temperature },
  });
  return result.response.text().trim();
}

async function callOpenAI(prompt, apiKey, maxTokens, temperature) {
  const client = new OpenAI({ apiKey });
  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: maxTokens,
    temperature,
  });
  return completion.choices[0].message.content.trim();
}

async function callGroq(prompt, apiKey, maxTokens, temperature) {
  const client = new Groq({ apiKey });
  const completion = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: maxTokens,
    temperature,
  });
  return completion.choices[0].message.content.trim();
}

async function callCohere(prompt, apiKey, maxTokens, temperature) {
  const client = new CohereClientV2({ token: apiKey });
  const response = await client.chat({
    model: 'command-r-plus',
    messages: [{ role: 'user', content: prompt }],
    maxTokens,
    temperature,
  });
  return response.message.content[0].text.trim();
}

module.exports = { callAI };
