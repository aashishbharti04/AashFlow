const { generateImage } = require('../services/imageGen');
const { uploadImage, addWatermark } = require('../services/cloudinary');

exports.createImage = async (req, res, next) => {
  try {
    const { topic } = req.body;

    if (!topic || !topic.trim()) {
      const error = new Error('Topic is required');
      error.statusCode = 400;
      throw error;
    }

    // Get multiple images from free sources
    const images = await generateImage(topic);

    res.json({
      success: true,
      data: { images },
    });
  } catch (error) {
    next(error);
  }
};

exports.uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      const error = new Error('No file uploaded');
      error.statusCode = 400;
      throw error;
    }

    const cloudCreds = {
      cloud_name: req.headers['x-cloudinary-cloud-name'] || process.env.CLOUDINARY_CLOUD_NAME,
      api_key: req.headers['x-cloudinary-api-key'] || process.env.CLOUDINARY_API_KEY,
      api_secret: req.headers['x-cloudinary-api-secret'] || process.env.CLOUDINARY_API_SECRET,
    };

    const result = await uploadImage(req.file.path, { folder: 'aashflow/logos' }, cloudCreds);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};
