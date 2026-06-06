import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { serviceApi } from '../services/api';
import { BlogPost } from '../types';
import { ArrowLeft, Calendar, User, Clock, ChevronRight, Tag } from 'lucide-react';

export default function BlogPostDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTranslation } = useApp();

  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    if (id) {
      setLoading(true);
      
      // Fetch core post
      serviceApi.getBlogPostBySlug(id)
        .then(res => {
          setPost(res);
          setLoading(false);
        })
        .catch(err => {
          console.error('Failed to resolve blog post detail content:', err);
          setLoading(false);
        });

      // Fetch sidebar recommended list
      serviceApi.getBlogPosts()
        .then(res => {
          setRecentPosts(res.filter(p => p.id !== id).slice(0, 3));
        })
        .catch(err => console.error('Recent list load failed:', err));
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center space-y-3">
        <div className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-cyan-500 animate-spin" />
        <p className="text-xs text-slate-450">{getTranslation('loading')}</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-xl font-serif font-bold text-slate-800 dark:text-white">Article Not Discovered</h2>
        <p className="text-xs text-slate-455">The requested journal piece was archived or removed.</p>
        <Link to="/blog" className="px-4 py-2 bg-cyan-500 text-slate-950 text-xs font-semibold rounded-full">
          {getTranslation('back')}
        </Link>
      </div>
    );
  }

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';
  const pTitle = post.title[currentLanguage as 'ru' | 'uz' | 'en'] || post.title.en;
  const pContent = post.content[currentLanguage as 'ru' | 'uz' | 'en'] || post.content.en;

  return (
    <div id="blog-detail-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link Nav */}
        <div className="mb-6">
          <Link
            id="back-to-blog-btn"
            to="/blog"
            className="inline-flex items-center space-x-1 text-xs font-bold text-slate-400 hover:text-cyan-500 transition-colors uppercase"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{getTranslation('back')}</span>
          </Link>
        </div>

        {/* Editorial Subgrid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: ACTIVE POST ARTICLE CONTENT */}
          <article className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Header cover photo */}
            <div className="h-48 sm:h-80 w-full overflow-hidden rounded-lg">
              <img
                src={post.imageUrl}
                alt={pTitle}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Localized Topic Badge */}
            <span className="inline-block text-[10px] font-mono font-bold tracking-widest text-slate-950 uppercase bg-cyan-400 px-3 py-1 rounded-full">
              {post.category}
            </span>

            {/* Publish Meta Headers */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono border-b border-slate-100 dark:border-slate-805 pb-4">
              <div className="flex items-center space-x-1.5">
                <Calendar className="h-4 w-4 text-cyan-500" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <User className="h-4 w-4 text-cyan-500" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="h-4 w-4 text-cyan-500" />
                <span>6 min read</span>
              </div>
            </div>

            <h1 id="post-title" className="text-xl sm:text-3xl font-serif font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
              {pTitle}
            </h1>

            {/* Main content viewport with whitespace preserve */}
            <div id="post-body" className="whitespace-pre-line text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-sans space-y-4">
              {pContent}
            </div>

            {/* Tags row */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-805 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="text-[10px] font-mono font-bold text-slate-450 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded">
                  #{tag}
                </span>
              ))}
            </div>

          </article>

          {/* RIGHT COLUMN: RECENT ARTICLES SIDEBAR */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-855 rounded-xl p-6 shadow-sm space-y-6">
            <h3 className="font-serif font-bold text-sm text-slate-950 dark:text-white border-b border-slate-100 dark:border-slate-805 pb-3">
              Recommended Technical Logs
            </h3>

            {recentPosts.length === 0 ? (
              <p className="text-xs text-slate-450">No other articles yet to showcase.</p>
            ) : (
              <div className="space-y-4">
                {recentPosts.map((rec) => {
                  const rTitle = rec.title[currentLanguage as 'ru' | 'uz' | 'en'] || rec.title.en;
                  
                  return (
                    <Link
                      id={`rec-link-${rec.id}`}
                      key={rec.id}
                      to={`/blog/${rec.id}`}
                      className="block p-3 border border-slate-150 dark:border-slate-800 rounded-lg hover:border-cyan-500 transition-colors space-y-2 group"
                    >
                      <h4 className="text-xs font-serif font-bold text-slate-850 dark:text-white leading-snug group-hover:text-cyan-500 transition-colors line-clamp-2">
                        {rTitle}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] text-slate-450 font-mono">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3 text-cyan-500" />
                          <span>{rec.date}</span>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Custom SLA mini promo */}
            <div className="p-4 bg-cyan-500/5 dark:bg-cyan-500/10 border border-cyan-400/25 rounded-xl space-y-2">
              <h4 className="text-xs font-serif font-extrabold text-cyan-500">Need Custom Training?</h4>
              <p className="text-[10px] text-slate-450 dark:text-slate-400 leading-normal font-sans">
                Operonix conducts interactive technical workshops for corporate staffs migrating workflows onto cloud ERP software databases.
              </p>
            </div>

          </aside>

        </div>

      </div>
    </div>
  );
}
