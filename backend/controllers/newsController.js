const News = require('../models/News');

// @desc    Get top 6 news (for Home page hero section)
// @route   GET /api/news/top
// @access  Public
const getTopNews = async (req, res) => {
  try {
    const topNews = await News.find({})
      .sort({ isBreaking: -1, isFeatured: -1, views: -1, createdAt: -1 })
      .limit(6)
      .populate('author', 'name avatar');
    res.json(topNews);
  } catch (error) {
    console.error('getTopNews error:', error);
    res.status(500).json({ message: 'Error fetching top news', error: error.message });
  }
};

// @desc    Get all news with filtering, search & pagination
// @route   GET /api/news
// @access  Public
const getAllNews = async (req, res) => {
  try {
    const {
      search,
      category,
      tag,
      sort = 'latest',
      page = 1,
      limit = 9,
      featured,
    } = req.query;

    const query = {};

    // Search in title, excerpt, or content
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    // Filter by Category
    if (category && category !== 'All') {
      query.category = category;
    }

    // Filter by Tag
    if (tag) {
      query.tags = { $in: [new RegExp(tag, 'i')] };
    }

    // Featured filter
    if (featured === 'true') {
      query.isFeatured = true;
    }

    // Sorting
    let sortOption = { createdAt: -1 }; // default latest
    if (sort === 'popular') {
      sortOption = { views: -1, createdAt: -1 };
    } else if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'comments') {
      sortOption = { 'comments.length': -1 };
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 9;
    const skip = (pageNum - 1) * limitNum;

    const totalNews = await News.countDocuments(query);
    const news = await News.find(query)
      .populate('author', 'name avatar bio')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.json({
      news,
      page: pageNum,
      totalPages: Math.ceil(totalNews / limitNum),
      totalNews,
    });
  } catch (error) {
    console.error('getAllNews error:', error);
    res.status(500).json({ message: 'Error fetching news list', error: error.message });
  }
};

// @desc    Get single news details & increment view count
// @route   GET /api/news/:id
// @access  Public
const getNewsById = async (req, res) => {
  try {
    const { id } = req.params;

    const article = await News.findById(id).populate('author', 'name avatar bio email');

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    // Increment view count
    article.views += 1;
    await article.save();

    // Fetch up to 4 related articles from the same category
    const relatedNews = await News.find({
      category: article.category,
      _id: { $ne: article._id },
    })
      .limit(4)
      .select('title image category createdAt readTime slug');

    res.json({
      article,
      relatedNews,
    });
  } catch (error) {
    console.error('getNewsById error:', error);
    res.status(500).json({ message: 'Error fetching article details', error: error.message });
  }
};

// @desc    Create a new article
// @route   POST /api/news
// @access  Private
const createNews = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      category,
      image,
      tags,
      isFeatured,
      isBreaking,
    } = req.body;

    if (!title || !excerpt || !content || !category) {
      return res.status(400).json({
        message: 'Title, excerpt, content, and category are required fields',
      });
    }

    // Process tags (array or comma-separated string)
    let processedTags = [];
    if (Array.isArray(tags)) {
      processedTags = tags;
    } else if (typeof tags === 'string') {
      processedTags = tags.split(',').map((t) => t.trim()).filter(Boolean);
    }

    const newArticle = await News.create({
      title,
      excerpt,
      content,
      category,
      image:
        image ||
        'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1200&q=80',
      tags: processedTags,
      isFeatured: !!isFeatured,
      isBreaking: !!isBreaking,
      author: req.user._id,
    });

    const populated = await newArticle.populate('author', 'name avatar bio');

    res.status(201).json(populated);
  } catch (error) {
    console.error('createNews error:', error);
    res.status(500).json({ message: error.message || 'Error creating news article' });
  }
};

// @desc    Update an existing article
// @route   PUT /api/news/:id
// @access  Private
const updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const article = await News.findById(id);

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    // Check ownership or admin
    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'Not authorized to edit this article. You are not the author.',
      });
    }

    const {
      title,
      excerpt,
      content,
      category,
      image,
      tags,
      isFeatured,
      isBreaking,
    } = req.body;

    if (title) article.title = title;
    if (excerpt) article.excerpt = excerpt;
    if (content) article.content = content;
    if (category) article.category = category;
    if (image) article.image = image;
    if (tags !== undefined) {
      article.tags = Array.isArray(tags)
        ? tags
        : typeof tags === 'string'
        ? tags.split(',').map((t) => t.trim()).filter(Boolean)
        : article.tags;
    }
    if (isFeatured !== undefined) article.isFeatured = isFeatured;
    if (isBreaking !== undefined) article.isBreaking = isBreaking;

    const updatedArticle = await article.save();
    const populated = await updatedArticle.populate('author', 'name avatar bio');

    res.json(populated);
  } catch (error) {
    console.error('updateNews error:', error);
    res.status(500).json({ message: error.message || 'Error updating news article' });
  }
};

// @desc    Delete an article
// @route   DELETE /api/news/:id
// @access  Private
const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    const article = await News.findById(id);

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    // Check ownership or admin
    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'Not authorized to delete this article. You are not the author.',
      });
    }

    await News.findByIdAndDelete(id);

    res.json({ message: 'Article successfully deleted', id });
  } catch (error) {
    console.error('deleteNews error:', error);
    res.status(500).json({ message: error.message || 'Error deleting article' });
  }
};

// @desc    Get articles created by currently logged-in user
// @route   GET /api/news/user/my-news
// @access  Private
const getUserNews = async (req, res) => {
  try {
    const articles = await News.find({ author: req.user._id }).sort({
      createdAt: -1,
    });

    const totalViews = articles.reduce((acc, curr) => acc + (curr.views || 0), 0);

    res.json({
      articles,
      count: articles.length,
      totalViews,
    });
  } catch (error) {
    console.error('getUserNews error:', error);
    res.status(500).json({ message: 'Error fetching user articles', error: error.message });
  }
};

// @desc    Add comment to article
// @route   POST /api/news/:id/comments
// @access  Private
const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment } = req.body;

    if (!comment || !comment.trim()) {
      return res.status(400).json({ message: 'Comment content cannot be empty' });
    }

    const article = await News.findById(id);
    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    const newComment = {
      user: req.user._id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      comment: comment.trim(),
      createdAt: new Date(),
    };

    article.comments.push(newComment);
    await article.save();

    res.status(201).json({
      message: 'Comment added successfully',
      comments: article.comments,
    });
  } catch (error) {
    console.error('addComment error:', error);
    res.status(500).json({ message: error.message || 'Error adding comment' });
  }
};

// @desc    Get Category list with article counts
// @route   GET /api/news/categories/stats
// @access  Public
const getCategoryStats = async (req, res) => {
  try {
    const stats = await News.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories' });
  }
};

module.exports = {
  getTopNews,
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getUserNews,
  addComment,
  getCategoryStats,
};
