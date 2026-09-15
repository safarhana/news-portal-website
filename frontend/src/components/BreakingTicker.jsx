import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Clock } from 'lucide-react';
import API from '../api/axios';

const BreakingTicker = () => {
  const [breakingNews, setBreakingNews] = useState([]);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // Clock update
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }) +
          ' | ' +
          now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchBreaking = async () => {
      try {
        const res = await API.get('/news/top');
        const items = res.data.filter((n) => n.isBreaking) || [];
        setBreakingNews(items.length ? items : res.data.slice(0, 4));
      } catch (err) {
        console.error('Failed to load breaking news ticker:', err);
      }
    };
    fetchBreaking();
  }, []);

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Left: Breaking Tag & Marquee */}
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          <div className="flex items-center gap-1.5 bg-red-600 text-white font-bold px-2.5 py-0.5 rounded uppercase tracking-wider text-[10px] shrink-0 animate-pulse">
            <Flame className="w-3 h-3" />
            Breaking News
          </div>
          <div className="overflow-hidden whitespace-nowrap relative w-full">
            <div className="inline-flex gap-8 animate-marquee">
              {breakingNews.length > 0 ? (
                breakingNews.map((item) => (
                  <Link
                    key={item._id}
                    to={`/news/${item._id}`}
                    className="hover:text-red-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block"></span>
                    <span className="font-medium text-slate-100">{item.title}</span>
                  </Link>
                ))
              ) : (
                <span>Global clean energy summit reaches historic pact in Geneva...</span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Date and Time */}
        <div className="hidden sm:flex items-center gap-2 text-slate-400 font-mono text-[11px] shrink-0">
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <span>{currentTime}</span>
        </div>
      </div>
    </div>
  );
};

export default BreakingTicker;
