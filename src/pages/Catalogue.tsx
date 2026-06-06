import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { serviceApi } from '../services/api';
import { Product } from '../types';
import { 
  Heart, 
  Search, 
  X, 
  SlidersHorizontal, 
  ArrowRight, 
  Eye, 
  DollarSign, 
  Tag 
} from 'lucide-react';

export default function Catalogue() {
  const { getTranslation, bookmarks, toggleBookmark } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // API Products state
  const [products, setProducts] = useState<Product[]>([]);  // Must be empty array, not undefined
  const [loading, setLoading] = useState(true);

  // Filters state reflecting search queries
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
  const [searchVal, setSearchVal] = useState<string>(searchParams.get('search') || '');
  const [priceMin, setPriceMin] = useState<string>('');
  const [priceMax, setPriceMax] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');

  // Popular pre-baked tags
  const popularTags = [
    'ERP', 'CRM', 'Warehouse', 'Telegram', 'Flutter', 'React', 'SEO', 'Sales', 'Finance', 'Enterprise', 'Logistics'
  ];

  const categoriesList = [
    { code: 'all', key: 'cat_all' },
    { code: 'erp', key: 'cat_erp' },
    { code: 'crm', key: 'cat_crm' },
    { code: 'hr', key: 'cat_hr' },
    { code: 'accounting', key: 'cat_accounting' },
    { code: 'warehouse', key: 'cat_warehouse' },
    { code: 'telegram-bot', key: 'cat_telegram_bot' },
    { code: 'website', key: 'cat_website' },
    { code: 'mobile-app', key: 'cat_mobile_app' },
    { code: 'other', key: 'cat_other' }
  ];

  // Sync state with SearchParams changes (e.g. from hero click)
  useEffect(() => {
    const paramCategory = searchParams.get('category');
    const paramSearch = searchParams.get('search');
    
    if (paramCategory) {
      setSelectedCategory(paramCategory);
    }
    if (paramSearch !== null) {
      setSearchVal(paramSearch);
    }
  }, [searchParams]);

  // Fetch from the Express REST API reflecting live filter constraints
  const fetchLocalProducts = async () => {
    setLoading(true);
    try {
      const pMin = priceMin ? parseInt(priceMin) : undefined;
      const pMax = priceMax ? parseInt(priceMax) : undefined;
      
      const response = await serviceApi.getProducts({
        category: selectedCategory,
        search: searchVal || undefined,
        priceMin: isNaN(pMin as any) ? undefined : pMin,
        priceMax: isNaN(pMax as any) ? undefined : pMax,
        tag: selectedTag || undefined
      });
      setProducts(response);
    } catch (err) {
      console.error('Failed to query catalog products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocalProducts();
    
    // Update Search Params URL for clean browser navigation sharing
    const newParams: Record<string, string> = {};
    if (selectedCategory !== 'all') newParams.category = selectedCategory;
    if (searchVal) newParams.search = searchVal;
    setSearchParams(newParams);
  }, [selectedCategory, searchVal, priceMin, priceMax, selectedTag]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchVal('');
    setPriceMin('');
    setPriceMax('');
    setSelectedTag('');
    setSearchParams({});
  };

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';

  return (
    <div id="catalog-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div id="catalog-header" className="space-y-2 mb-10 text-center md:text-left">
          <h1 id="catalogue-headline" className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 dark:text-white tracking-tight">
            {getTranslation('navCatalogue')}
          </h1>
          <p id="catalogue-tagline" className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {getTranslation('dashboardSubtitle')}
          </p>
        </div>

        {/* Primary Interface Grid */}
        <div id="catalog-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: ACTIVE FILTERS PANEL */}
          <div id="filters-panel" className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-850 p-6 sticky top-20 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                <SlidersHorizontal className="h-4 w-4 text-cyan-500" />
                <span>Filters</span>
              </span>
              <button
                id="reset-filters-btn"
                onClick={handleResetFilters}
                className="text-[10px] font-bold text-red-500 hover:text-red-650 transition-colors uppercase"
              >
                {getTranslation('filterReset')}
              </button>
            </div>

            {/* 1. Category selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {getTranslation('filterCategory')}
              </label>
              <div id="categories-list" className="space-y-1 max-h-48 overflow-y-auto pr-1">
                {categoriesList.map((cat) => (
                  <button
                    key={cat.code}
                    onClick={() => setSelectedCategory(cat.code)}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-xs transition-colors flex items-center justify-between ${
                      selectedCategory === cat.code
                        ? 'bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold'
                        : 'text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{getTranslation(cat.key)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Manual Keyboard Search Filter */}
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
              <label className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                Text Search
              </label>
              <div className="relative">
                <input
                  id="filter-search-input"
                  type="text"
                  placeholder="Type to filter..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
                />
                {searchVal && (
                  <button id="clear-search-btn" onClick={() => setSearchVal('')} className="absolute right-2 top-2 text-slate-400 hover:text-red-500">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* 3. Budget Range Limit */}
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
              <label className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {getTranslation('filterPrice')}
              </label>
              <div className="flex items-center space-x-2">
                <input
                  id="price-min-input"
                  type="number"
                  placeholder={getTranslation('priceFrom')}
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="w-1/2 text-xs bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 focus:outline-none"
                />
                <span className="text-slate-400 font-semibold">-</span>
                <input
                  id="price-max-input"
                  type="number"
                  placeholder={getTranslation('priceTo')}
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="w-1/2 text-xs bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 focus:outline-none"
                />
              </div>
            </div>

            {/* 4. Filter Tags pill options */}
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
              <label className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {getTranslation('filterTag')}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {popularTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                    className={`px-2 py-0.8 rounded text-[10px] font-semibold border transition-all ${
                      selectedTag === tag
                        ? 'bg-cyan-500 border-cyan-500 text-slate-950 font-bold'
                        : 'bg-transparent border-slate-250 dark:border-slate-800 text-slate-500 hover:border-slate-400'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: SERVICES RESULTS CATALOG GRID */}
          <div id="catalog-results" className="lg:col-span-9 space-y-6">
            
            {loading ? (
              <div id="catalog-loading" className="flex flex-col items-center justify-center py-24 space-y-3">
                <div className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-cyan-500 animate-spin" />
                <p className="text-xs text-slate-400">{getTranslation('loading')}</p>
              </div>
            ) : products.length === 0 ? (
              <div id="catalog-empty" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-12 text-center space-y-4">
                <SlidersHorizontal className="h-10 w-10 text-slate-350 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-slate-800 dark:text-white">{getTranslation('noResults')}</h3>
                <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
                  We currently do not offer services matching these specific constraints. Clean your filters to explore standard system setups.
                </p>
                <div>
                  <button
                    id="empty-reset-filters"
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-gradient-to-r from-slate-950 to-slate-900 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 text-xs font-bold rounded-full hover:scale-105 transition-all"
                  >
                    Reset Active Filters
                  </button>
                </div>
              </div>
            ) : (
              <div id="products-catalog-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {products.map((product) => {
                  const isBookmarked = bookmarks.includes(product.id);
                  const titleStr = product.title[currentLanguage as 'ru' | 'uz' | 'en'] || product.title.en;
                  const descStr = product.description[currentLanguage as 'ru' | 'uz' | 'en'] || product.description.en;
                  const priceStr = product.priceFormatted[currentLanguage as 'ru' | 'uz' | 'en'] || product.priceFormatted.en;

                  return (
                    <motion.div
                      id={`catalog-card-${product.id}`}
                      key={product.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl overflow-hidden shadow-sm hover:shadow-cyan-500/5 hover:border-cyan-400/50 transition-all flex flex-col justify-between"
                    >
                      {/* Card Image header */}
                      <div className="relative h-44 w-full">
                        <img
                          src={product.imageUrl}
                          alt={titleStr}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                        
                        {/* Bookmark heart visual */}
                        <button
                          id={`bookmark-btn-${product.id}`}
                          onClick={() => toggleBookmark(product.id)}
                          className="absolute right-3 top-3 p-1.5 rounded-full bg-slate-950/70 border border-white/20 text-white hover:text-red-500 transition-colors focus:outline-none"
                          title="Bookmark Service"
                        >
                          <Heart className={`h-4.5 w-4.5 ${isBookmarked ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                        </button>

                        <span className="absolute left-3 bottom-3 text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500 text-slate-950 px-2.5 py-0.5 rounded-full">
                          {product.category}
                        </span>
                      </div>

                      {/* Content details */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif font-extrabold text-base text-slate-950 dark:text-white leading-snug">
                            {titleStr}
                          </h3>
                          
                          <p className="text-xs text-slate-450 dark:text-slate-400 mt-2 leading-relaxed truncate-3-lines">
                            {descStr}
                          </p>

                          {/* Extra feature mini tags */}
                          <div className="flex flex-wrap gap-1 mt-3.5">
                            {product.tags.slice(0, 3).map(pt => (
                              <span key={pt} className="text-[10px] text-slate-400 flex items-center bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                <Tag className="h-2.5 w-2.5 text-cyan-500 mr-0.5 shrink-0" />
                                {pt}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Starting Budget and CTAs */}
                        <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <p className="text-[9px] uppercase tracking-wider text-slate-450 dark:text-slate-500">{getTranslation('basePrice')}</p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white font-mono mt-0.5">{priceStr}</p>
                          </div>
                          <div>
                            <Link
                              id={`detail-link-${product.id}`}
                              to={`/catalogue/${product.id}`}
                              className="inline-flex items-center space-x-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-900 dark:text-white rounded-full text-xs font-semibold select-none transition-colors"
                            >
                              <span>{getTranslation('learnMore')}</span>
                              <Eye className="h-3.5 w-3.5 text-cyan-400" />
                            </Link>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
