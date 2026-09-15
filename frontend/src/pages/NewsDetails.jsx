import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Clock,
  Eye,
  MessageSquare,
  Share2,
  Copy,
  ChevronLeft,
  Flame,
  Send,
  User as UserIcon,
} from 'lucide-react';
import API from '../api/axios';
import { useAuthStore } from '../store/useAuthStore';
import { formatDate, formatRelativeTime, getCategoryBadgeColor } from '../utils/formatters';
import NewsCard from '../components/NewsCard';
import toast from 'react-hot-toast';

const NewsDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  const [article, setArticle] = useState(null);
  const [relatedNews, setRelatedNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    const fetchArticleDetails = async () => {
      setLoading(true);
      window.scrollTo(0, 0);
      try {
        const res = await API.get(`/news/${id}`);
        setArticle(res.data.article);
        setRelatedNews(res.data.relatedNews || []);
      } catch (error) {
        console.error('Error loading article:', error);
        toast.error('Article not found or failed to load');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchArticleDetails();
    }
  }, [id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Article link copied to clipboard!');
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`${article.title} via The Chronicle`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please sign in to join the conversation');
      navigate('/login');
      return;
    }

    if (!newComment.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }

    setSubmittingComment(true);
    try {
      const res = await API.post(`/news/${id}/comments`, {
        comment: newComment.trim(),
      });
      setArticle((prev) => ({
        ...prev,
        comments: res.data.comments,
      }));
      setNewComment('');
      toast.success('Comment posted!');
    } catch (error) {
      console.error('Comment error:', error);
      toast.error(error.response?.data?.message || 'Failed to post comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 font-serif text-slate-600 dark:text-slate-300">
          Loading investigative dispatch...
        </p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
          Article Not Found
        </h2>
        <p className="text-slate-500 text-sm">
          The requested article may have been moved or removed from our archive.
        </p>
        <Link
          to="/news"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-red-600 text-white text-xs font-bold shadow-md shadow-red-600/30"
        >
          <ChevronLeft className="w-4 h-4" /> Back to News Archive
        </Link>
      </div>
    );
  }

  return (
    <article className="pb-20">
      {/* Breadcrumb Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <Link to="/" className="hover:text-red-600">
            Home
          </Link>
          <span>/</span>
          <Link to="/news" className="hover:text-red-600">
            News
          </Link>
          <span>/</span>
          <Link
            to={`/news?category=${article.category}`}
            className="hover:text-red-600 font-semibold"
          >
            {article.category}
          </Link>
        </div>
      </div>

      {/* Article Header Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-sm ${getCategoryBadgeColor(
              article.category
            )}`}
          >
            {article.category}
          </span>
          {article.isBreaking && (
            <span className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
              <Flame className="w-3 h-3" /> Breaking News
            </span>
          )}
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
          {article.title}
        </h1>

        {/* Lead Summary Excerpt */}
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-serif leading-relaxed border-l-4 border-red-600 pl-4 py-1 italic">
          {article.excerpt}
        </p>

        {/* Metadata & Author Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <img
              src={
                article.author?.avatar ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
              }
              alt={article.author?.name}
              className="w-11 h-11 rounded-full object-cover border-2 border-red-500 shadow-sm"
            />
            <div>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                By {article.author?.name || 'The Chronicle Editorial Desk'}
              </p>
              <p className="text-[11px] text-slate-500">
                Published on {formatDate(article.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> {article.readTime} min read
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-slate-400" /> {article.views.toLocaleString()} views
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5 text-slate-400" /> {article.comments?.length || 0} comments
            </span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden shadow-2xl relative">
          <img
            src={article.image}
            alt={article.title}
            className="w-full max-h-[520px] object-cover"
          />
          <div className="bg-slate-900/80 backdrop-blur-sm text-slate-300 text-[11px] px-4 py-2 text-right">
            <span>Verified Press Image • The Chronicle Photojournalism</span>
          </div>
        </div>

        {/* Social Share Floating / Horizontal Bar */}
        <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
            <Share2 className="w-3.5 h-3.5 text-red-600" /> Share this report
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShareTwitter}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-500 text-xs font-semibold hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors shadow-sm"
              title="Share on Twitter"
            >
              Tweet
            </button>
            <button
              onClick={handleShareFacebook}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 text-xs font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors shadow-sm"
              title="Share on Facebook"
            >
              Facebook
            </button>
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-red-600 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors shadow-sm"
              title="Copy URL"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Link</span>
            </button>
          </div>
        </div>

        {/* Article Body Content */}
        <div className="prose prose-slate dark:prose-invert max-w-none pt-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          {article.content.split('\n\n').map((paragraph, index) => (
            <p
              key={index}
              className="text-slate-800 dark:text-slate-200 text-base sm:text-lg leading-relaxed mb-6 font-serif"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-bold uppercase text-slate-400 mr-1">
              Topics:
            </span>
            {article.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 font-mono"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Author Bio Box */}
        {article.author && (
          <div className="p-6 rounded-2xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <img
              src={
                article.author.avatar ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
              }
              alt={article.author.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-red-600 shadow-md shrink-0"
            />
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-600">
                Staff Journalist
              </span>
              <h4 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                {article.author.name}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                {article.author.bio ||
                  'Experienced international news analyst and investigative correspondent for The Chronicle.'}
              </p>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* COMMENTS SECTION                                             */}
        {/* ============================================================ */}
        <section className="pt-10 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-red-600" />
              Reader Discussion ({article.comments?.length || 0})
            </h3>
            <span className="text-xs text-slate-500">
              Strict civil discourse standards applied
            </span>
          </div>

          {/* Comment submission form */}
          {isAuthenticated ? (
            <form onSubmit={handleCommentSubmit} className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span>Commenting as <strong>{user.name}</strong></span>
              </div>
              <textarea
                rows={3}
                placeholder="Share your perspective on this report..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              ></textarea>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submittingComment || !newComment.trim()}
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md shadow-red-600/30 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submittingComment ? 'Posting...' : 'Post Comment'}
                </button>
              </div>
            </form>
          ) : (
            <div className="p-5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-xs text-slate-800 dark:text-slate-200">
                  Join the Editorial Discussion
                </p>
                <p className="text-[11px] text-slate-500">
                  Sign in or register an account to submit reader feedback.
                </p>
              </div>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg bg-red-600 text-white font-bold text-xs hover:bg-red-700 transition-colors shadow-sm"
              >
                Sign In to Comment
              </Link>
            </div>
          )}

          {/* Comment list */}
          <div className="space-y-4 pt-2">
            {article.comments && article.comments.length > 0 ? (
              article.comments.map((c, idx) => (
                <div
                  key={c._id || idx}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={
                          c.userAvatar ||
                          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80'
                        }
                        alt={c.userName}
                        className="w-7 h-7 rounded-full object-cover border border-slate-300 dark:border-slate-700"
                      />
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {c.userName}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {formatRelativeTime(c.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 pl-9 leading-relaxed">
                    {c.comment}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-center py-6 text-xs text-slate-500 dark:text-slate-400 italic">
                No comments yet. Be the first to share your thoughts!
              </p>
            )}
          </div>
        </section>

        {/* ============================================================ */}
        {/* RELATED ARTICLES SECTION                                     */}
        {/* ============================================================ */}
        {relatedNews.length > 0 && (
          <section className="pt-12 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              Related Stories in {article.category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedNews.map((rel) => (
                <Link
                  key={rel._id}
                  to={`/news/${rel._id}`}
                  className="flex items-center gap-4 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-md transition-all group"
                >
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-20 h-20 rounded-lg object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase text-red-600">
                      {rel.category}
                    </span>
                    <h4 className="font-serif text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-red-600 transition-colors line-clamp-2">
                      {rel.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {formatDate(rel.createdAt)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};

export default NewsDetails;
