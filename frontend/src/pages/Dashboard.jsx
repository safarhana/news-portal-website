import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  FileText,
  Eye,
  PenSquare,
  Trash2,
  ExternalLink,
  Plus,
  Settings,
  Lock,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import API from '../api/axios';
import { useAuthStore } from '../store/useAuthStore';
import { formatDate, getCategoryBadgeColor } from '../utils/formatters';
import DeleteModal from '../components/DeleteModal';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, updateProfile } = useAuthStore();

  const [activeTab, setActiveTab] = useState('articles'); // 'articles' | 'profile'
  const [myArticles, setMyArticles] = useState([]);
  const [totalViews, setTotalViews] = useState(0);
  const [loadingArticles, setLoadingArticles] = useState(true);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Profile edit form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
    phone: user?.phone || '',
    password: '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchUserArticles();
  }, [isAuthenticated]);

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        bio: user.bio || '',
        avatar: user.avatar || '',
        phone: user.phone || '',
        password: '',
      });
    }
  }, [user]);

  const fetchUserArticles = async () => {
    setLoadingArticles(true);
    try {
      const res = await API.get('/news/user/my-news');
      setMyArticles(res.data.articles || []);
      setTotalViews(res.data.totalViews || 0);
    } catch (error) {
      console.error('Failed to load user articles:', error);
      toast.error('Failed to fetch your articles');
    } finally {
      setLoadingArticles(false);
    }
  };

  const handleDeleteClick = (article) => {
    setArticleToDelete(article);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!articleToDelete) return;
    setDeleting(true);
    try {
      await API.delete(`/news/${articleToDelete._id}`);
      toast.success('Article deleted successfully');
      setMyArticles((prev) => prev.filter((a) => a._id !== articleToDelete._id));
      setDeleteModalOpen(false);
      setArticleToDelete(null);
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(error.response?.data?.message || 'Failed to delete article');
    } finally {
      setDeleting(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    const payload = {
      name: profileForm.name,
      bio: profileForm.bio,
      avatar: profileForm.avatar,
      phone: profileForm.phone,
    };
    if (profileForm.password && profileForm.password.trim().length >= 6) {
      payload.password = profileForm.password.trim();
    }

    const res = await updateProfile(payload);
    setSavingProfile(false);
    if (res.success) {
      setProfileForm((prev) => ({ ...prev, password: '' }));
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 min-h-screen">
      {/* 1. Header Profile Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-slate-800 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-red-500 shadow-md shrink-0"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                  {user.name}
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-red-600 text-white shadow-sm">
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                <Mail className="w-3.5 h-3.5" /> {user.email}
              </p>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl line-clamp-2 mt-1">
                {user.bio || 'Author & Contributor to The Chronicle'}
              </p>
            </div>
          </div>

          {/* Quick Action Button */}
          <Link
            to="/create-news"
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-lg shadow-red-600/30 transition-all hover:scale-105 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Publish New Story</span>
          </Link>
        </div>

        {/* User Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase mb-1">
              <FileText className="w-4 h-4 text-red-500" />
              <span>Articles Published</span>
            </div>
            <p className="font-editorial text-2xl sm:text-3xl font-black text-white">
              {myArticles.length}
            </p>
          </div>

          <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase mb-1">
              <Eye className="w-4 h-4 text-emerald-500" />
              <span>Total Reader Views</span>
            </div>
            <p className="font-editorial text-2xl sm:text-3xl font-black text-white">
              {totalViews.toLocaleString()}
            </p>
          </div>

          <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800 col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase mb-1">
              <TrendingUp className="w-4 h-4 text-sky-500" />
              <span>Journalist Status</span>
            </div>
            <p className="font-serif text-lg font-bold text-emerald-400 mt-1">
              Active Contributor
            </p>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('articles')}
          className={`flex items-center gap-2 pb-2 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'articles'
              ? 'border-red-600 text-red-600'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>My News Articles ({myArticles.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 pb-2 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'profile'
              ? 'border-red-600 text-red-600'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Profile Settings</span>
        </button>
      </div>

      {/* 3. Tab Content: My Articles List (Requirements 6 & 7) */}
      {activeTab === 'articles' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              Manage Your Published Articles
            </h2>
            <Link
              to="/create-news"
              className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> New Article
            </Link>
          </div>

          {loadingArticles ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-24 bg-white dark:bg-slate-900 rounded-2xl animate-pulse border border-slate-200 dark:border-slate-800"
                ></div>
              ))}
            </div>
          ) : myArticles.length > 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {myArticles.map((article) => (
                  <div
                    key={article._id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {/* Left: Thumbnail & Info */}
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getCategoryBadgeColor(
                              article.category
                            )}`}
                          >
                            {article.category}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">
                            {formatDate(article.createdAt)}
                          </span>
                        </div>
                        <Link to={`/news/${article._id}`}>
                          <h3 className="font-serif text-base font-bold text-slate-900 dark:text-white hover:text-red-600 transition-colors line-clamp-1">
                            {article.title}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5 text-slate-400" />{' '}
                            {(article.views || 0).toLocaleString()} views
                          </span>
                          <span>•</span>
                          <span>{article.comments?.length || 0} comments</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Actions (View, Edit, Delete) */}
                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <Link
                        to={`/news/${article._id}`}
                        className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="View Live Article"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>

                      <Link
                        to={`/edit-news/${article._id}`}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors text-xs font-semibold"
                        title="Edit Article"
                      >
                        <PenSquare className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </Link>

                      <button
                        onClick={() => handleDeleteClick(article)}
                        className="p-2 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        title="Delete Article"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4">
              <FileText className="w-12 h-12 text-slate-400 mx-auto" />
              <p className="font-serif text-xl font-bold text-slate-800 dark:text-slate-200">
                You haven't published any articles yet
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Share your reporting with thousands of global readers. Publish
                your first story today!
              </p>
              <Link
                to="/create-news"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 text-white font-bold text-xs shadow-md shadow-red-600/30"
              >
                <Plus className="w-4 h-4" /> Publish First Article
              </Link>
            </div>
          )}
        </div>
      )}

      {/* 4. Tab Content: Profile Settings (Requirement 6: User can update user info) */}
      {activeTab === 'profile' && (
        <div className="max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              Update Profile Information
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Changes made here will be visible on your author cards and article bylines.
            </p>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, name: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            {/* Avatar URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Profile Avatar Photo URL
              </label>
              <input
                type="url"
                value={profileForm.avatar}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, avatar: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[11px] text-slate-400">Preview:</span>
                <img
                  src={profileForm.avatar}
                  alt="Avatar preview"
                  className="w-9 h-9 rounded-full object-cover border border-slate-400"
                />
              </div>
            </div>

            {/* Author Bio */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Bio / Specialization
              </label>
              <textarea
                rows={3}
                value={profileForm.bio}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, bio: e.target.value })
                }
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Contact Phone
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="+1 (555) 000-0000"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            {/* Password (Optional) */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Change Password (Leave blank to keep current)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  placeholder="New password (min 6 characters)"
                  value={profileForm.password}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, password: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-red-600/30"
            >
              {savingProfile ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title={articleToDelete?.title}
        loading={deleting}
      />
    </div>
  );
};

export default Dashboard;
