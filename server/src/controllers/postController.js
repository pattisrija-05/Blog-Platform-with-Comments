const Post = require("../models/Post");

const postPopulate = [
  { path: "author", select: "name email" },
  { path: "comments.user", select: "name email" }
];

const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({})
      .sort({ createdAt: -1 })
      .populate("author", "name email")
      .select("-comments");

    res.json(posts);
  } catch (error) {
    next(error);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate(postPopulate);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, body } = req.body;

    if (!title || !body) {
      res.status(400);
      throw new Error("Title and body are required");
    }

    const post = await Post.create({
      title,
      body,
      author: req.user._id
    });

    const populatedPost = await post.populate("author", "name email");
    res.status(201).json(populatedPost);
  } catch (error) {
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    if (post.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Only the author can edit this post");
    }

    post.title = req.body.title || post.title;
    post.body = req.body.body || post.body;

    const updatedPost = await post.save();
    await updatedPost.populate(postPopulate);
    res.json(updatedPost);
  } catch (error) {
    next(error);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    if (post.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Only the author can delete this post");
    }

    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (error) {
    next(error);
  }
};

const addComment = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text) {
      res.status(400);
      throw new Error("Comment text is required");
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    post.comments.push({
      text,
      user: req.user._id
    });

    const updatedPost = await post.save();
    await updatedPost.populate(postPopulate);
    res.status(201).json(updatedPost);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  addComment
};
