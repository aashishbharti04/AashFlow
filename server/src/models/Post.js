const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  topic: {
    type: String,
    required: true,
    trim: true,
  },
  language: {
    type: String,
    enum: ['english', 'hindi', 'hinglish'],
    default: 'english',
  },
  platforms: {
    linkedin: { type: String, default: '' },
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
  },
  carousel: {
    slides: [{ type: String }],
  },
  images: [{
    url: { type: String },
    publicId: { type: String },
  }],
  sourceLink: { type: String, default: '' },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Post', postSchema);
