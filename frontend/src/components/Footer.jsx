import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Newspaper,
  Send,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Globe,
  Share2,
  Rss,
} from 'lucide-react';
import toast from 'react-hot-toast';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    toast.success('Thank you for subscribing to The Chronicle Daily Briefing!');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1 & 2: Brand & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/30">
                <Newspaper className="w-6 h-6" />
              </div>
              <span className="font-serif font-black text-2xl tracking-tight text-white">
                THE CHRONICLE<span className="text-red-600">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Committed to independent, rigorously verified global reporting,
              analytical depth, and investigative journalism that holds power
              accountable.
            </p>

            {/* Newsletter Subscription Box */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-2">
                Subscribe to Daily Briefing
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium bg-emerald-950/40 border border-emerald-800/50 p-3 rounded-xl">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <span>You are subscribed to the daily morning editorial!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 flex-1"
                  />
                  <button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0 shadow-md shadow-red-600/20"
                  >
                    <Send className="w-3.5 h-3.5" /> Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 tracking-wide">
              Sections
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              {['Politics', 'Technology', 'Business', 'Sports', 'Entertainment', 'Science', 'Health'].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      to={`/news?category=${cat}`}
                      className="hover:text-red-400 transition-colors"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              <li>
                <Link to="/" className="hover:text-red-400 transition-colors">
                  Front Page
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-red-400 transition-colors">
                  All Articles
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-red-400 transition-colors">
                  Contact Us & Feedback
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-red-400 transition-colors">
                  Journalist Dashboard
                </Link>
              </li>
              <li>
                <Link to="/create-news" className="hover:text-red-400 transition-colors">
                  Submit News Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Editorial Contact Info */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 tracking-wide">
              Editorial HQ
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>450 Lexington Avenue, Floor 18, New York, NY 10017</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a href="mailto:press@chronicle.news" className="hover:underline">
                  press@chronicle.news
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <span>+1 (800) 555-NEWS</span>
              </li>
            </ul>

            <div className="pt-4 flex items-center gap-3 text-slate-400">
              <span className="text-[11px] font-semibold text-slate-500 mr-1">Follow:</span>
              <a
                href="#web"
                aria-label="Global Edition"
                className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#rss"
                aria-label="RSS Feed"
                className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Rss className="w-4 h-4" />
              </a>
              <a
                href="#share"
                aria-label="Share"
                className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} THE CHRONICLE Media Group. All rights reserved. MERN 15 Final Assignment.
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Code of Ethics</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
