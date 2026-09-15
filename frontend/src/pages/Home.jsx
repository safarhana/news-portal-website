import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  TrendingUp,
  ArrowRight,
  Layers,
  Sparkles,
  BookOpen,
  Mail,
  CheckCircle,
} from 'lucide-react';
import API from '../api/axios';
import NewsCard from '../components/NewsCard';
import toast from 'react-hot-toast';

const categories = [
  'All',
  'Politics',
  'Technology',
  'Business',
  'Sports',
  'Entertainment',
  'Health',
  'Science',
];

const Home = () => {
  const [topNews, setTopNews] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Technology');
  const [categoryNews, setCategoryNews] = useState([]);
  const [trendingNews, setTrendingNews] = useState([]);
  const [editorPicks, setEditorPicks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        // 1. Fetch Top 6 News (Requirement 1: "The top 6 news will be shown in any one section")
        const topRes = await API.get('/news/top');
        setTopNews(topRes.data || []);

        // 2. Fetch Trending (Most viewed)
        const trendRes = await API.get('/news?sort=popular&limit=5');
        setTrendingNews(trendRes.data.news || []);

        // 3. Fetch Editor's picks / featured
        const editorRes = await API.get('/news?featured=true&limit=4');
        setEditorPicks(editorRes.data.news || []);
      } catch (error) {
        console.error('Error loading home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Fetch category-specific articles when category tab changes
  useEffect(() => {
    const fetchCategoryArticles = async () => {
      try {
        const catQuery = activeCategory === 'All' ? '' : `&category=${activeCategory}`;
        const res = await API.get(`/news?limit=4${catQuery}`);
        setCategoryNews(res.data.news || []);
      } catch (error) {
        console.error('Error loading category news:', error);
      }
    };
    fetchCategoryArticles();
  }, [activeCategory]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    toast.success('Successfully subscribed to The Chronicle briefings!');
    setNewsletterEmail('');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 font-serif text-slate-600 dark:text-slate-300">
          Gathering global headlines...
        </p>
      </div>
    );
  }

  // Top 6 split: 1 lead, 2 secondary, 3 side headlines
  const leadStory = topNews[0];
  const secondaryStories = topNews.slice(1, 3);
  const sideHeadlines = topNews.slice(3, 6);

  return (
    <div className="space-y-16 pb-20">
      {/* ============================================================ */}
      {/* SECTION 1: TOP 6 NEWS HERO SECTION (Functional Requirement 1) */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              Top Stories & Breaking News
            </h2>
          </div>
          <Link
            to="/news"
            className="text-xs font-bold text-red-600 hover:text-red-700 dark:text-red-400 flex items-center gap-1 group uppercase tracking-wider"
          >
            Explore All News
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Hero Grid layout showcasing the Top 6 articles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Lead Story (Left Col 7) */}
          <div className="lg:col-span-7">
            {leadStory ? (
              <NewsCard news={leadStory} variant="lead" />
            ) : (
              <div className="h-[460px] bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse"></div>
            )}
          </div>

          {/* Secondary 2 Stories & 3 Side Headlines (Right Col 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Top 2 Secondary Featured Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {secondaryStories.map((story) => (
                <NewsCard key={story._id} news={story} variant="secondary" />
              ))}
            </div>

            {/* 3 Side Fast Headlines */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 pb-2 border-b border-slate-100 dark:border-slate-800">
                <Flame className="w-3.5 h-3.5 text-red-500" />
                <span>Developing Coverage</span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {sideHeadlines.map((item, idx) => (
                  <div key={item._id} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      to={`/news/${item._id}`}
                      className="group flex items-start gap-3"
                    >
                      <span className="font-editorial text-xl font-bold text-red-600/50 group-hover:text-red-600 transition-colors">
                        0{idx + 4}
                      </span>
                      <div>
                        <span className="text-[10px] font-bold uppercase text-red-600 dark:text-red-400">
                          {item.category}
                        </span>
                        <h4 className="font-serif text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-red-600 transition-colors line-clamp-2">
                          {item.title}
                        </h4>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 2: CATEGORY SPOTLIGHT & INTERACTIVE TABS             */}
      {/* ============================================================ */}
      <section className="bg-slate-100/70 dark:bg-slate-900/50 py-14 border-y border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-widest mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Sector Focus</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Category Spotlight
              </h2>
            </div>

            {/* Category Pills Tab */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories
                .filter((c) => c !== 'All')
                .map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 ${
                      activeCategory === cat
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
            </div>
          </div>

          {/* Grid of category articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryNews.map((item) => (
              <NewsCard key={item._id} news={item} variant="standard" />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to={`/news?category=${activeCategory}`}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-red-600 hover:text-white dark:hover:bg-red-600 transition-all border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <span>See More in {activeCategory}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3: TRENDING & MOST READ (Ranked 1 to 5)              */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column (8 cols): Deep Investigative Highlights */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6 pb-2 border-b border-slate-200 dark:border-slate-800">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                Editor's Selected In-Depth Reads
              </h3>
            </div>

            <div className="space-y-4">
              {editorPicks.map((item) => (
                <NewsCard key={item._id} news={item} variant="horizontal" />
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Most Read / Trending Ranking */}
          <div className="lg:col-span-5">
            <div className="bg-slate-50 dark:bg-slate-900/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm sticky top-28">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-red-600" />
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
                    Most Read Today
                  </h3>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-400">
                  Global Trends
                </span>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {trendingNews.map((news, index) => (
                  <NewsCard
                    key={news._id}
                    news={news}
                    variant="minimal"
                    rank={index + 1}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4: EDITORIAL INSIGHT & JOURNALISM COMMITMENT        */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-slate-950 to-red-950 text-white p-8 md:p-14 border border-slate-800 shadow-2xl">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-600/30 text-red-300 border border-red-500/30">
              <BookOpen className="w-3.5 h-3.5" /> The Chronicle Dispatch
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Investigative Journalism that Protects Democratic Discourse
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We empower verified independent reporters across 35 countries to
              deliver unfiltered, evidence-grounded investigations into climate,
              technology, macroeconomics, and civil liberty.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/create-news"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full text-xs font-bold shadow-lg shadow-red-600/40 transition-transform hover:scale-105"
              >
                Become a Contributor
              </Link>
              <Link
                to="/contact"
                className="bg-slate-800/80 hover:bg-slate-800 text-slate-200 px-6 py-3 rounded-full text-xs font-bold border border-slate-700 transition-colors"
              >
                Editorial Inquiries
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5: NEWSLETTER & INSTANT ALERTS SUBSCRIPTION         */}
      {/* ============================================================ */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 mx-auto flex items-center justify-center">
            <Mail className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
            Receive Front Page Headlines Every Morning
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Join over 250,000 discerning readers who rely on our curated 5-minute
            morning intelligence digest.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm bg-emerald-50 dark:bg-emerald-950/50 px-4 py-2 rounded-xl">
              <CheckCircle className="w-4 h-4" />
              <span>You're subscribed! Check your inbox for the daily briefing.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
            >
              <input
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md shadow-red-600/30 shrink-0"
              >
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
