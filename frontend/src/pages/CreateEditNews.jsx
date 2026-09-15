import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  PenSquare,
  Image as ImageIcon,
  Tag,
  Flame,
  Star,
  Eye,
  CheckCircle,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import API from '../api/axios';
import { useAuthStore } from '../store/useAuthStore';
import toast from 'react-hot-toast';

const categories = [
  'Politics',
  'Technology',
  'Business',
  'Sports',
  'Entertainment',
  'Health',
  'Science',
  'World',
];

const presetImages = [
  { label: 'Technology', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Politics', url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Business', url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Sports', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Science', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Health', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80' },
];

const CreateEditNews = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Technology',
    image: presetImages[0].url,
    tags: '',
    isFeatured: false,
    isBreaking: false,
  });

  const [loading, setLoading] = useState(false);
  const [fetchingExisting, setFetchingExisting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please sign in to write an article');
      navigate('/login');
      return;
    }

    if (isEditMode) {
      fetchExistingArticle();
    }
  }, [id, isAuthenticated]);

  const fetchExistingArticle = async () => {
    setFetchingExisting(true);
    try {
      const res = await API.get(`/news/${id}`);
      const art = res.data.article;

      // Check author ownership
      const authorId = art.author?._id || art.author;
      if (authorId !== user._id && user.role !== 'admin') {
        toast.error('You are not authorized to edit this article');
        navigate('/dashboard');
        return;
      }

      setFormData({
        title: art.title,
        excerpt: art.excerpt,
        content: art.content,
        category: art.category,
        image: art.image,
        tags: art.tags ? art.tags.join(', ') : '',
        isFeatured: art.isFeatured || false,
        isBreaking: art.isBreaking || false,
      });
    } catch (error) {
      console.error('Error fetching article to edit:', error);
      toast.error('Failed to load article details');
    } finally {
      setFetchingExisting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.excerpt.trim() || !formData.content.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        tags: formData.tags
          ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : [],
      };

      if (isEditMode) {
        await API.put(`/news/${id}`, payload);
        toast.success('Article updated successfully!');
        navigate(`/news/${id}`);
      } else {
        const res = await API.post('/news', payload);
        toast.success('Article published to The Chronicle!');
        navigate(`/news/${res.data._id}`);
      }
    } catch (error) {
      console.error('Submission error:', error);
      toast.error(error.response?.data?.message || 'Failed to save article');
    } finally {
      setLoading(false);
    }
  };

  const wordCount = formData.content.split(/\s+/).filter(Boolean).length;
  const estimatedReadTime = Math.max(1, Math.ceil(wordCount / 200));

  if (fetchingExisting) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 font-serif text-slate-600 dark:text-slate-300">
          Loading article editor...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 min-h-screen">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="text-xs text-slate-500 hover:text-red-600 flex items-center gap-1 mb-2 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <h1 className="font-serif text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <PenSquare className="w-7 h-7 text-red-600" />
            {isEditMode ? 'Edit News Story' : 'Compose & Publish News'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Publish your reporting directly to The Chronicle front page and news archive.
          </p>
        </div>

        {/* Live Preview Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              showPreview
                ? 'bg-red-600 text-white border-red-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
            }`}
          >
            <Eye className="w-4 h-4" />
            {showPreview ? 'Exit Preview' : 'Live Preview'}
          </button>
        </div>
      </div>

      {/* Live Preview Mode */}
      {showPreview ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-red-600 font-bold uppercase tracking-wider">
            <span>[PREVIEW MODE]</span> • {formData.category} • {estimatedReadTime} min read
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {formData.title || 'Untitled Headline'}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-serif border-l-4 border-red-600 pl-4 py-1 italic">
            {formData.excerpt || 'Article summary excerpt will appear here...'}
          </p>
          {formData.image && (
            <img
              src={formData.image}
              alt="Cover preview"
              className="w-full max-h-[400px] object-cover rounded-2xl"
            />
          )}
          <div className="prose dark:prose-invert max-w-none font-serif text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
            {formData.content || 'Article body content will be formatted here...'}
          </div>
        </div>
      ) : (
        /* Form View */
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Article Headline / Title *
              </label>
              <input
                type="text"
                name="title"
                required
                maxLength={200}
                placeholder="e.g. Breakthrough in Fusion Reactor Achieves Sustained Net Energy Gain"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 font-serif"
              />
            </div>

            {/* Excerpt / Summary */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Short Excerpt / Summary (Appears on front page cards) *
              </label>
              <textarea
                name="excerpt"
                required
                rows={2}
                maxLength={350}
                placeholder="Write a concise 2-3 sentence overview that captures the core essence of the reporting..."
                value={formData.excerpt}
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Keep it under 350 characters for best display</span>
                <span>{formData.excerpt.length}/350</span>
              </div>
            </div>

            {/* Category & Tags Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  News Section / Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Keywords / Tags (Comma separated)
                </label>
                <div className="relative">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    name="tags"
                    placeholder="Clean Energy, Innovation, Geneva"
                    value={formData.tags}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>
            </div>

            {/* Cover Image URL & Quick Presets */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Cover Photo URL *
              </label>
              <div className="relative mb-3">
                <ImageIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="url"
                  name="image"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* Quick Image Presets */}
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-slate-400">
                  Or pick a category photo preset:
                </span>
                <div className="flex flex-wrap gap-2">
                  {presetImages.map((img) => (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setFormData({ ...formData, image: img.url })}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 border border-slate-200 dark:border-slate-700"
                    >
                      {img.label} Photo
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Preview */}
              {formData.image && (
                <div className="mt-3 relative w-full h-44 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  <img
                    src={formData.image}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Full Content */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Full Article Body *
                </label>
                <div className="text-xs text-slate-400 font-mono">
                  <span>{wordCount} words</span> •{' '}
                  <span>~{estimatedReadTime} min read</span>
                </div>
              </div>
              <textarea
                name="content"
                required
                rows={12}
                placeholder="Write your in-depth journalism report here. Use double line breaks between paragraphs..."
                value={formData.content}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-serif leading-relaxed text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Checkboxes: Breaking & Featured */}
            <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="isBreaking"
                  checked={formData.isBreaking}
                  onChange={handleChange}
                  className="w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500"
                />
                <span className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Flame className="w-3.5 h-3.5 text-red-500" /> Mark as Breaking News
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleChange}
                  className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500"
                />
                <span className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Star className="w-3.5 h-3.5 text-amber-500" /> Feature on Front Page
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all hover:scale-105"
            >
              {loading
                ? 'Processing...'
                : isEditMode
                ? 'Save Changes'
                : 'Publish Article'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CreateEditNews;
