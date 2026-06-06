import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { serviceApi } from '../services/api';
import { Product } from '../types';
import { 
  ArrowLeft, 
  Heart, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  Check, 
  UserCheck, 
  Calendar, 
  Activity, 
  Mail, 
  Phone 
} from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTranslation, user, bookmarks, toggleBookmark, addInquiry } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBooked, setIsBooked] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Guest inquiry state (for unauthenticated users)
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [guestSuccess, setGuestSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      serviceApi.getProductById(id)
        .then(res => {
          setProduct(res);
          setLoading(false);
        })
        .catch(err => {
          console.error('Failed to view product detail:', err);
          setLoading(false);
        });
    }
  }, [id]);

  const handleBookNow = async () => {
    if (!product || !user) return;
    setIsBooked(true);
    setBookingError('');
    
    const productTitleStr = product.title.ru;
    const ok = await addInquiry(product.id, productTitleStr);
    
    if (ok) {
      setBookingSuccess(true);
    } else {
      setBookingError(getTranslation('inquiryDuplicateError'));
    }
    setIsBooked(false);
  };

  const handleGuestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;

    try {
      await serviceApi.submitContact({
        name: guestName,
        email: guestEmail,
        phone: guestPhone,
        company: 'Guest Inquiry',
        message: `${getTranslation('guestInquiryPrefix')}: [${product.title.ru}]. ${guestMessage}`,
        serviceId: product.id
      });
      setGuestSuccess(true);
    } catch (err) {
      console.error('Guest inquiry failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center space-y-3">
        <div className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-cyan-500 animate-spin" />
        <p className="text-xs text-slate-400">{getTranslation('loading')}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-xl font-serif font-bold text-slate-800 dark:text-white">{getTranslation('productNotFound')}</h2>
        <p className="text-xs text-slate-450">{getTranslation('productNotFoundDesc')}</p>
        <Link to="/catalogue" className="px-4 py-2 bg-cyan-500 text-slate-950 text-xs font-semibold rounded-full hover:scale-105 transition-transform">
          {getTranslation('back')}
        </Link>
      </div>
    );
  }

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';
  const isBookmarked = bookmarks.includes(product.id);

  const titleStr = product.title[currentLanguage as 'ru' | 'uz' | 'en'] || product.title.en;
  const descriptionLong = product.detailedDescription[currentLanguage as 'ru' | 'uz' | 'en'] || product.detailedDescription.en;
  const priceStr = product.priceFormatted[currentLanguage as 'ru' | 'uz' | 'en'] || product.priceFormatted.en;
  const featuresList = product.features[currentLanguage as 'ru' | 'uz' | 'en'] || product.features.en;

  // Approximate timeline calculation based on category
  const getTimelineValue = (cat: string) => {
    if (cat === 'erp') return '3 - 8';
    if (cat === 'crm' || cat === 'hr') return '2 - 4';
    if (cat === 'telegram-bot') return '1 - 2';
    if (cat === 'website') return '1 - 1.5';
    if (cat === 'mobile-app') return '3 - 5';
    return '2 - 3';
  };

  return (
    <div id="product-detail-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Link */}
        <div className="mb-6">
          <Link
            id="back-to-catalogue-btn"
            to="/catalogue"
            className="inline-flex items-center space-x-1 text-xs font-bold text-slate-400 hover:text-cyan-500 transition-colors uppercase"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{getTranslation('back')}</span>
          </Link>
        </div>

        {/* Double Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">

          {/* Left Visual Banner Section */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl overflow-hidden p-3 shadow-sm">
            <div className="h-[280px] sm:h-[400px] w-full rounded-lg overflow-hidden relative">
              <img
                src={product.imageUrl}
                alt={titleStr}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />

              {/* Floating category */}
              <span className="absolute left-4 top-4 text-xs font-mono font-bold tracking-wider bg-cyan-400 text-slate-950 px-3 py-1 rounded-full uppercase">
                {product.category}
              </span>
            </div>
          </div>

          {/* Right Core Description Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-cyan-500 uppercase font-bold">{getTranslation('productSpecSheet')}</span>
              <button
                id="toggle-detail-bookmark"
                onClick={() => toggleBookmark(product.id)}
                className="p-1.5 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-all flex items-center space-x-1.5"
              >
                <Heart className={`h-4.5 w-4.5 ${isBookmarked ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
                <span className="text-xs font-semibold">{isBookmarked ? getTranslation('bookmarked') : getTranslation('addToWishlist')}</span>
              </button>
            </div>

            <h1 id="product-title" className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
              {titleStr}
            </h1>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              {descriptionLong}
            </p>

            {/* Quick specifications grid cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-4 flex items-center space-x-3 shadow-sm">
                <div className="p-2 bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-500 rounded-lg">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{getTranslation('approxTime')}</p>
                  <p className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wide mt-0.5">
                    {getTimelineValue(product.category)} {getTranslation('timelineMonths')}
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-4 flex items-center space-x-3 shadow-sm">
                <div className="p-2 bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-500 rounded-lg">
                  <DollarSign className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{getTranslation('basePrice')}</p>
                  <p className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wide mt-0.5">
                    {priceStr}
                  </p>
                </div>
              </div>
            </div>

            {/* SLA Badges */}
            <div className="flex items-center space-x-2 text-[11px] font-mono text-cyan-600 dark:text-cyan-400 px-3 py-2 bg-cyan-500/5 dark:bg-cyan-500/10 border border-cyan-400/20 rounded-lg">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{getTranslation('slaGuarantee')}</span>
            </div>

          </div>

        </div>

        {/* Bullet features & quotation sub-grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Detailed key feature parameters */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-6 shadow-sm space-y-6">
            <h2 id="features-title" className="text-lg font-serif font-bold text-slate-990 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center space-x-2">
              <span className="p-1 bg-cyan-500/10 rounded text-cyan-500 font-mono text-xs">OK</span>
              <span>{getTranslation('featuresLabel')}</span>
            </h2>

            <ul id="features-bullet-list" className="space-y-4">
              {featuresList.map((feat, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="mt-1 p-0.5 rounded-full bg-cyan-500/10 text-cyan-500">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-sans">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quotation & Booking Box */}
          <div id="booking-box" className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-6 shadow-sm">
            {user ? (
              // Authenticated booking flow
              <div className="space-y-4">
                <h3 className="text-base font-serif font-extrabold text-slate-950 dark:text-white flex items-center space-x-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <UserCheck className="h-5 w-5 text-cyan-500" />
                  <span>{getTranslation('reqQuote')}</span>
                </h3>

                {bookingSuccess ? (
                  <div className="bg-cyan-500/10 border border-cyan-400/30 text-cyan-700 dark:text-cyan-400 rounded-lg p-5 text-center space-y-3">
                    <ShieldCheck className="h-10 w-10 text-cyan-400 mx-auto animate-bounce" />
                    <h4 className="font-bold text-sm">{getTranslation('quoteSuccess')}</h4>
                    <p className="text-xs leading-relaxed font-sans">
                      {getTranslation('quoteSuccessDesc')}
                    </p>
                    <Link
                      id="view-profile-after-booking"
                      to="/profile"
                      className="inline-block mt-2 px-4 py-1.5 bg-cyan-500 text-slate-950 text-xs font-bold rounded-full"
                    >
                      {getTranslation('openProfile')}
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                      {getTranslation('authInquiryMessage', { name: user.name })}
                    </p>
                    {bookingError && (
                      <p className="text-xs text-red-500 font-semibold bg-red-500/5 p-2.5 rounded border border-red-400/20">
                        {bookingError}
                      </p>
                    )}
                    <button
                      id="submit-auth-booking-btn"
                      onClick={handleBookNow}
                      disabled={isBooked}
                      className="w-full py-3 bg-gradient-to-r from-slate-950 to-slate-900 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 text-xs font-bold rounded-lg shadow hover:scale-[1.01] active:scale-95 transition-all select-none disabled:opacity-50"
                    >
                      {isBooked ? getTranslation('submitting') : getTranslation('submitInquiry')}
                    </button>
                    <p className="text-[10px] text-center text-slate-400 font-mono">
                      {getTranslation('inquiryLogMessage')}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              // Guest form flow
              <div className="space-y-4">
                <h3 className="text-base font-serif font-extrabold text-slate-950 dark:text-white flex items-center space-x-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <Mail className="h-5 w-5 text-cyan-500" />
                  <span>{getTranslation('guestQuoteTitle')}</span>
                </h3>

                {guestSuccess ? (
                  <div className="bg-emerald-500/10 border border-emerald-400/20 text-emerald-700 dark:text-emerald-400 rounded-lg p-5 text-center space-y-3">
                    <ShieldCheck className="h-10 w-10 text-emerald-400 mx-auto" />
                    <h4 className="font-bold text-sm">{getTranslation('inquirySuccess')}</h4>
                    <p className="text-xs leading-relaxed font-sans">
                      {getTranslation('inquirySuccessDesc')}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleGuestSubmit} className="space-y-3">
                    <p className="text-[11px] text-slate-450 dark:text-slate-400 leading-normal font-sans">
                      {getTranslation('guestInquiryMessage')}{' '}
                      <Link to="/auth" className="text-cyan-500 font-bold underline">
                        {getTranslation('navLogin')}/{getTranslation('navRegister')}
                      </Link>{' '}
                      {getTranslation('guestInquiryLinkText')}
                    </p>

                    <div>
                      <input
                        id="guest-name-input"
                        type="text"
                        required
                        placeholder={getTranslation('contactFormName')}
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full text-xs bg-slate-50 dark:bg-slate-950 gap-2 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        id="guest-phone-input"
                        type="tel"
                        required
                        placeholder={getTranslation('contactFormPhone')}
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                      />
                      <input
                        id="guest-email-input"
                        type="email"
                        required
                        placeholder={getTranslation('contactFormEmail')}
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <textarea
                        id="guest-msg-input"
                        rows={3}
                        required
                        placeholder={getTranslation('contactFormMessage')}
                        value={guestMessage}
                        onChange={(e) => setGuestMessage(e.target.value)}
                        className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <button
                      id="submit-guest-booking-btn"
                      type="submit"
                      className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-900 dark:text-white rounded text-xs font-bold transition-all"
                    >
                      {getTranslation('receiveQuote')}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}