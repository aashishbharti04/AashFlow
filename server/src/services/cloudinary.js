const cloudinary = require('cloudinary').v2;

function getClient(creds = {}) {
  const config = {
    cloud_name: creds.cloud_name || process.env.CLOUDINARY_CLOUD_NAME,
    api_key: creds.api_key || process.env.CLOUDINARY_API_KEY,
    api_secret: creds.api_secret || process.env.CLOUDINARY_API_SECRET,
  };

  if (!config.cloud_name || !config.api_key || !config.api_secret) {
    throw new Error('Cloudinary credentials are not configured. Add them in Settings.');
  }

  cloudinary.config(config);
  return cloudinary;
}

async function uploadImage(imageUrl, options = {}, creds = {}) {
  const client = getClient(creds);
  const result = await client.uploader.upload(imageUrl, {
    folder: 'aashflow',
    ...options,
  });
  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

async function addWatermark(imagePublicId, logoPublicId, creds = {}) {
  const client = getClient(creds);
  const url = client.url(imagePublicId, {
    transformation: [
      { width: 1024, height: 1024, crop: 'fill' },
      {
        overlay: logoPublicId,
        gravity: 'south_east',
        width: 120,
        opacity: 70,
        x: 20,
        y: 20,
      },
    ],
  });
  return url;
}

module.exports = { uploadImage, addWatermark, getClient };
