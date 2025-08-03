const express = require('express');
const {
  createPost,
  getFeed,
  getUserPosts,
  deletePost
} = require('../controllers/postController');

const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', auth, createPost);
router.get('/', getFeed);
router.get('/:userId', getUserPosts);
router.delete('/:postId', auth, deletePost); // ✅ DELETE route added

module.exports = router;
