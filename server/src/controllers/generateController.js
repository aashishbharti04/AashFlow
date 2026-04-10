const { generatePlatformContent, generateCarouselSlides } = require('../services/openai');

exports.generateContent = async (req, res, next) => {
  try {
    const { topic, language = 'english', includeCarousel = true } = req.body;
    const aiConfig = {
      provider: req.headers['x-ai-provider'] || 'gemini',
      apiKey: req.headers['x-ai-key'] || null,
    };

    if (!topic || !topic.trim()) {
      const error = new Error('Topic is required');
      error.statusCode = 400;
      throw error;
    }

    const [platforms, carousel] = await Promise.all([
      generatePlatformContent(topic, language, aiConfig),
      includeCarousel ? generateCarouselSlides(topic, language, aiConfig) : Promise.resolve([]),
    ]);

    res.json({
      success: true,
      data: {
        topic,
        language,
        platforms,
        carousel: { slides: carousel },
      },
    });
  } catch (error) {
    next(error);
  }
};
