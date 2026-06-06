import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { serviceApi } from '../services/api';
import { BlogPost } from '../types';
import { Search, Calendar, User, Tag, ArrowRight } from 'lucide-react';

export default function Blog() {
  const { getTranslation } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchVal, setSearchVal] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');

  const topicsList = [
    { code: 'all', key: 'blog_all' },
    { code: 'it-trends', key: 'blog_trends' },
    { code: 'tutorials', key: 'blog_tutorials' },
    { code: 'case-studies', key: 'blog_studies' },
    { code: 'operonix-news', key: 'blog_news' }
  ];

  const fetchBlogPosts = async () => {
    setLoading(true);
    try {
      const response = await serviceApi.getBlogPosts({
        category: selectedCategory,
        search: searchVal || undefined
      });
      setPosts(response);
    } catch (err) {
      console.error('Failed to query blog posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogPosts();

    const newParams: Record<string, string> = {};
    if (selectedCategory !== 'all') newParams.category = selectedCategory;
    if (searchVal) newParams.search = searchVal;
    setSearchParams(newParams);
  }, [selectedCategory, searchVal]);

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';

  return (
    <div id="blog-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Titles */}
        <div id="blog-header" className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-950 dark:text-white tracking-tight">
            {getTranslation('blogTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-450 dark:text-slate-400">
            {getTranslation('blogSubtitle')}
          </p>
        </div>

        {/* Filters and search sub-block */}
        <div id="blog-controls" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Category badges */}
          <div className="flex flex-wrap gap-2">
            {topicsList.map((topic) => (
              <button
                key={topic.code}
                onClick={() => setSelectedCategory(topic.code)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedCategory === topic.code
                    ? 'bg-cyan-500 border-cyan-500 text-slate-950 font-bold'
                    : 'bg-transparent border-slate-250 dark:border-slate-800 text-slate-500 hover:border-slate-400'
                }`}
              >
                {getTranslation(topic.key)}
              </button>
            ))}
          </div>

          {/* Search bar input */}
          <div className="relative max-w-xs w-full">
            <input
              id="blog-search-bar"
              type="text"
              placeholder={getTranslation('blogSearchPlaceholder')}
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full text-xs bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-full py-2 pl-3 pr-8 focus:outline-none focus:border-cyan-500 focus:bg-white"
            />
            <Search className="h-4 w-4 absolute right-3 top-2.5 text-slate-400" />
          </div>

        </div>

        {/* Blog listings section */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-3">
            <div className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-cyan-500 animate-spin" />
            <p className="text-xs text-slate-450">{getTranslation('loading')}</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-12 text-center space-y-4 max-w-md mx-auto">
            <Calendar className="h-10 w-10 text-slate-350 mx-auto" />
            <h3 className="font-serif font-bold text-base text-slate-800 dark:text-white">No Articles Discovered</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              There are currently no engineering journals or news files matching this category keyword. Reset topic constraints.
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchVal(''); }}
              className="px-4 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-full"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <div id="blog-feeds" className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => {
              const pTitle = post.title[currentLanguage as 'ru' | 'uz' | 'en'] || post.title.en;
              const pSummary = post.summary[currentLanguage as 'ru' | 'uz' | 'en'] || post.summary.en;

              return (
                <article
                  id={`blog-post-${post.id}`}
                  key={post.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl overflow-hidden shadow-sm hover:shadow-cyan-500/5 hover:border-cyan-400/30 transition-all flex flex-col justify-between"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={post.imageUrl}
                      alt={pTitle}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 text-[9px] font-mono font-bold tracking-widest text-slate-950 uppercase bg-cyan-450 px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between whitespace-normal">
                    <div className="space-y-3">
                      {/* Publishing meta info */}
                      <div className="flex items-center space-x-4 text-[10px] text-slate-400 font-mono">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3 text-cyan-500 shrink-0" />
                          <span>{post.date}</span>
                        </span>
                        <span className="flex items-center space-x-1 truncate max-w-[130px]">
                          <User className="h-3 w-3 text-cyan-500 shrink-0" />
                          <span className="truncate">{post.author}</span>
                        </span>
                      </div>

                      <h2 className="text-base sm:text-lg font-serif font-extrabold text-slate-950 dark:text-white leading-tight">
                        {pTitle}
                      </h2>

                      <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-sans truncate-3-lines">
                        {pSummary}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-805 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[9px] font-semibold text-slate-400 dark:text-slate-450 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        id={`read-blog-btn-${post.id}`}
                        to={`/blog/${post.id}`}
                        className="inline-flex items-center space-x-1 text-xs font-bold text-cyan-500 group"
                      >
                        <span>{getTranslation('learnMore')}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 shrink-0" />
                      </Link>
                    </div>

                  </div>
                </article>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
