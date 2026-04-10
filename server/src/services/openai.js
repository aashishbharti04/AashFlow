const { callAI } = require('./aiProvider');

const PLATFORM_PROMPTS = {
  linkedin: 'Write a professional, engaging LinkedIn post. Use line breaks for readability. Include relevant hashtags at the end. Tone: authoritative yet approachable.',
  instagram: 'Write a viral Instagram caption. Use emojis strategically. Include a hook in the first line. Add relevant hashtags (up to 15). Tone: energetic, relatable.',
  facebook: 'Write a casual, engaging Facebook post. Conversational tone. Include a question to boost engagement. Keep it concise but impactful.',
  whatsapp: 'Write a short, shareable WhatsApp message or status. Keep it under 200 characters. Make it punchy and memorable.',
};

const LANGUAGE_INSTRUCTIONS = {
  english: 'Write in English.',
  hindi: 'Write in Hindi (Devanagari script).',
  hinglish: 'Write in Hinglish (Hindi words written in English/Roman script, mixed with English).',
};

async function generatePlatformContent(topic, language = 'english', { provider, apiKey } = {}) {
  const results = {};
  const systemPrompt = `You are a world-class social media content creator. ${LANGUAGE_INSTRUCTIONS[language]} Do not include any meta-commentary or explanations — only output the post content itself.`;

  const promises = Object.entries(PLATFORM_PROMPTS).map(async ([platform, instruction]) => {
    const prompt = `${systemPrompt}\n\nTopic: "${topic}"\n\n${instruction}`;
    results[platform] = await callAI(prompt, { provider, apiKey, maxTokens: 500 });
  });

  await Promise.all(promises);
  return results;
}

async function generateCarouselSlides(topic, language = 'english', { provider, apiKey } = {}) {
  const prompt = `You are a social media carousel content expert. ${LANGUAGE_INSTRUCTIONS[language]} Create exactly 10 slides for a carousel post. Each slide should be concise (1-3 sentences max). Return ONLY a JSON array of 10 strings, one per slide. First slide is the hook/title, last slide is the CTA.\n\nCreate a 10-slide carousel about: "${topic}"`;

  const content = await callAI(prompt, { provider, apiKey, maxTokens: 1000 });

  try {
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [content];
  } catch {
    return [content];
  }
}

module.exports = { generatePlatformContent, generateCarouselSlides };
