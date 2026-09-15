const express = require('express');
const router = express.Router();
const {
  getTopNews,
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getUserNews,
  addComment,
  getCategoryStats,
} = require('../controllers/newsController');
const { protect } = require('../middleware/authMiddleware');

router.get('/top', getTopNews);
router.get('/categories/stats', getCategoryStats);
router.get('/user/my-news', protect, getUserNews);

router.route('/')
  .get(getAllNews)
  .post(protect, createNews);

router.route('/:id')
  .get(getNewsById)
  .put(protect, updateNews)
  .delete(protect, deleteNews);

router.post('/:id/comments', protect, addComment);

module.exports = router;
