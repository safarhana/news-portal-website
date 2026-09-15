import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye, MessageSquare, ArrowUpRight, Flame } from 'lucide-react';
import { formatDate, getCategoryBadgeColor } from '../utils/formatters';

const NewsCard = ({ news, variant = 'standard', rank }) => {
  if (!news) return null;

  const {
    _id,
    title,
    excerpt,
    category,
    image,
    author,
    views = 0,
    readTime = 3,
    createdAt,
    comments = [],
    isBreaking,
  } = news;

  // Variant 1: Lead Hero Card (Main feature)
  if (variant === 'lead') {
    return (
      <div className="relative group overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl h-[460px] md:h-[540px] flex flex-col justify-end p-6 md:p-10 transition-all duration-300">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-75 group-hover:brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>

        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border shadow-sm ${getCategoryBadgeColor(
                category
              )}`}
            >
              {category}
            </span>
            {isBreaking && (
              <span className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                <Flame className="w-3 h-3" /> Breaking
              </span>
            )}
            <span className="text-xs text-slate-300 font-mono flex items-center gap-1">
              <Clock className="w-3 h-3" /> {readTime} min read
            </span>
          </div>

          <Link to={`/news/${_id}`}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif leading-tight hover:text-red-400 transition-colors line-clamp-3">
              {title}
            </h2>
          </Link>

          <p className="text-slate-300 text-sm md:text-base line-clamp-2 max-w-3xl leading-relaxed">
            {excerpt}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-slate-700/60 mt-2 text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <img
                src={
                  author?.avatar ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
                }
                alt={author?.name || 'Author'}
                className="w-8 h-8 rounded-full border border-slate-500 object-cover"
              />
              <div>
                <p className="font-semibold text-white">{author?.name || 'Editorial Staff'}</p>
                <p className="text-slate-400">{formatDate(createdAt)}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-400">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {views.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5" /> {comments.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Variant 2: Secondary Card (Hero side grid)
  if (variant === 'secondary') {
    return (
      <div className="relative group overflow-hidden rounded-xl bg-slate-900 text-white shadow-md h-[255px] flex flex-col justify-end p-5 transition-all duration-300">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-75 group-hover:brightness-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>

        <div className="relative z-10 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${getCategoryBadgeColor(
                category
              )}`}
            >
              {category}
            </span>
            <span className="text-[11px] text-slate-300 font-mono">
              {readTime}m read
            </span>
          </div>

          <Link to={`/news/${_id}`}>
            <h3 className="text-lg font-bold font-serif leading-snug hover:text-red-400 transition-colors line-clamp-2">
              {title}
            </h3>
          </Link>

          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
            <span>{author?.name || 'Staff'}</span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" /> {views.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Variant 3: Minimal Ranked Card (Trending 1 to 5)
  if (variant === 'minimal') {
    return (
      <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-800">
        {rank && (
          <span className="font-editorial text-4xl font-extrabold text-red-600/30 dark:text-red-500/30 leading-none select-none">
            {rank < 10 ? `0${rank}` : rank}
          </span>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getCategoryBadgeColor(
                category
              )}`}
            >
              {category}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {formatDate(createdAt)}
            </span>
          </div>
          <Link to={`/news/${_id}`}>
            <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 hover:text-red-600 dark:hover:text-red-400 transition-colors line-clamp-2 font-serif">
              {title}
            </h4>
          </Link>
          <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{author?.name || 'Staff'}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" /> {views.toLocaleString()} views
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Variant 4: Horizontal Card (Search / List layout)
  if (variant === 'horizontal') {
    return (
      <div className="flex flex-col sm:flex-row gap-5 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-300 group">
        <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden rounded-xl relative shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span
            className={`absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border shadow-sm ${getCategoryBadgeColor(
              category
            )}`}
          >
            {category}
          </span>
        </div>
        <div className="sm:w-2/3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2 font-mono">
              <span>{formatDate(createdAt)}</span>
              <span>•</span>
              <span>{readTime} min read</span>
            </div>
            <Link to={`/news/${_id}`}>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                {title}
              </h3>
            </Link>
            <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-2 leading-relaxed mb-4">
              {excerpt}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <img
                src={
                  author?.avatar ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
                }
                alt={author?.name || 'Author'}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {author?.name || 'Staff'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {views.toLocaleString()}
              </span>
              <Link
                to={`/news/${_id}`}
                className="text-red-600 dark:text-red-400 font-semibold flex items-center gap-0.5 hover:underline"
              >
                Read <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Variant 5: Standard Grid Card (Default)
  return (
    <div className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all duration-300 group">
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"></div>
        <span
          className={`absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-sm ${getCategoryBadgeColor(
            category
          )}`}
        >
          {category}
        </span>
        {isBreaking && (
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
            <Flame className="w-2.5 h-2.5" /> Breaking
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2 font-mono">
            <span>{formatDate(createdAt)}</span>
            <span>•</span>
            <span>{readTime} min read</span>
          </div>

          <Link to={`/news/${_id}`}>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 mb-2 leading-snug">
              {title}
            </h3>
          </Link>

          <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 leading-relaxed mb-4">
            {excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <img
              src={
                author?.avatar ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
              }
              alt={author?.name || 'Author'}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {author?.name || 'Staff'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {views.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5" /> {comments.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
