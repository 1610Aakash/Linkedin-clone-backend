const Post = require('../models/Post');
const User = require('../models/User');

// CREATE POST
exports.createPost = async (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required" });
  }

  try {
    const post = await Post.create({
      title,
      description,
      author: req.user.id,
    });

    res.status(201).json(post);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// GET ALL POSTS (FEED)
exports.getFeed = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("author", "name");

    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// GET USER'S POSTS
exports.getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.params.userId })
      .sort({ createdAt: -1 })
      .populate("author", "name");

    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// DELETE POST
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ error: "Unauthorized to delete this post" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted successfully" });
  } catch (e) {
    console.error("Delete Error:", e.message);
    res.status(500).json({ error: "Failed to delete post" });
  }
};
