const express = require('express');
const router = express.Router();
const { getHistory, savePost, getPost, deletePost } = require('../controllers/historyController');

router.get('/', getHistory);
router.post('/', savePost);
router.get('/:id', getPost);
router.delete('/:id', deletePost);

module.exports = router;
