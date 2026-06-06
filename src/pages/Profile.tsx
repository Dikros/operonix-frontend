import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { serviceApi } from '../services/api';
import { Product } from '../types';
import { 
  User, 
  Settings, 
  Heart, 
  FolderHeart, 
  Activity, 
  ShieldCheck, 
  Building2, 
  Calendar, 
  ClipboardList, 
  PhoneCall, 
  Lock 
} from 'lucide-react';

export default function Profile() {
  const { 
    user, 
    token, 
    getTranslation, 
    updateProfile, 
    bookmarks, 
    toggleBookmark 
  } = useApp();

  const navigate = useNavigate();

  // Redirect to AuthPage if unauthenticated
  useEffect(() => {
    if (!token) {
      navigate('/auth');
    }
  }, [token, navigate]);

  // Active Category tab inside Profile dashboard
  const [activeTab, setActiveTab] = useState<'inquiries' | 'bookmarks' | 'settings'>('inquiries');

  // Input inputs state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [bio, setBio] = useState('');

  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState(false);
  const [settingsError, setSettingsError] = useState('');

  // Bookmarks catalogs
  const [bookmarkedProducts, setBookmarkedProducts] = useState<Product[]>([]);
  const [loadingBookmarks, setLoadingBookmarks] = useState(false);

  // Sync state values on user profile load
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setCompanyName(user.companyName || '');
      setBio(user.bio || '');
    }
  }, [user]);

  // Fetch full details of bookmarked products
  useEffect(() => {
    if (user && bookmarks.length > 0) {
      setLoadingBookmarks(true);
      serviceApi.getProducts()
        .then(res => {
          setBookmarkedProducts(res.filter(p => bookmarks.includes(p.id)));
          setLoadingBookmarks(false);
        })
        .catch(err => {
          console.error('Failed to resolve bookmarked details:', err);
          setLoadingBookmarks(false);
        });
    } else {
      setBookmarkedProducts([]);
    }
  }, [bookmarks, user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsSuccess(false);
    setSettingsError('');

    const res = await updateProfile({
      name,
      phone,
      companyName,
      bio
    });

    if (res.success) {
      setSettingsSuccess(true);
      setTimeout(() => setSettingsSuccess(false), 4000);
    } else {
      setSettingsError(res.error || 'Failed to update settings file.');
    }
    setSavingSettings(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <Lock className="h-10 w-10 text-cyan-500 animate-pulse" />
        <h2 className="text-lg font-serif font-bold text-slate-800 dark:text-white">{getTranslation('profileRestricted')}</h2>
        <p className="text-xs text-slate-450 max-w-sm leading-relaxed">
          {getTranslation('profileRestrictedDesc')}
        </p>
        <Link to="/auth" className="px-5 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-full">
          {getTranslation('navLogin')} / {getTranslation('navRegister')}
        </Link>
      </div>
    );
  }

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';
  const inquiries = user.inquiries || [];

  // Get user initials for avatar
  const getUserInitials = () => {
    return user.name?.charAt(0).toUpperCase() || 'U';
  };

  return (
    <div id="profile-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Dynamic header badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 dark:border-slate-805 pb-6 gap-4">
          <div className="flex items-center space-x-4">
            {/* Avatar with initials */}
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center ring-2 ring-cyan-500 shadow-xl">
              <span className="text-2xl font-bold text-white">
                {getUserInitials()}
              </span>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight">
                {user.name}
              </h1>
              <p className="text-xs text-slate-450 font-mono mt-0.5 mt-1">{user.email} &bull; ID: {user.id}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#0e7490] dark:text-[#22d3ee] px-3 py-1 bg-cyan-500/10 border border-cyan-400/20 rounded-full font-bold">
              {getTranslation('corporateMember')}
            </span>
          </div>
        </div>

        {/* Dashboard inner structures */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Dashboard Submenu on left */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-855 rounded-xl overflow-hidden shadow-sm py-2">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`w-full text-left px-5 py-3 text-xs font-semibold flex items-center space-x-3 transition-colors ${
                activeTab === 'inquiries'
                  ? 'bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold border-l-4 border-cyan-500'
                  : 'text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <ClipboardList className="h-4 w-4 shrink-0" />
              <span>{getTranslation('profileInquiries')}</span>
              {inquiries.length > 0 && (
                <span className="bg-cyan-500 text-slate-950 font-bold text-[10px] h-4 px-1.5 rounded-full flex items-center justify-center ml-auto">
                  {inquiries.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('bookmarks')}
              className={`w-full text-left px-5 py-3 text-xs font-semibold flex items-center space-x-3 transition-colors ${
                activeTab === 'bookmarks'
                  ? 'bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold border-l-4 border-cyan-500'
                  : 'text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Heart className="h-4 w-4 shrink-0" />
              <span>{getTranslation('profileBookmarks')}</span>
              {bookmarks.length > 0 && (
                <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-[10px] h-4 px-1.5 rounded-full flex items-center justify-center ml-auto">
                  {bookmarks.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full text-left px-5 py-3 text-xs font-semibold flex items-center space-x-3 transition-colors ${
                activeTab === 'settings'
                  ? 'bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold border-l-4 border-cyan-500'
                  : 'text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Settings className="h-4 w-4 shrink-0" />
              <span>{getTranslation('profileSettings')}</span>
            </button>
          </div>

          {/* Center Details Viewport */}
          <div className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-855 rounded-xl p-6 shadow-sm min-h-[300px]">

            {/* 1. Project Inquiries list Tab */}
            {activeTab === 'inquiries' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-805 pb-3 flex items-center justify-between">
                  <h3 className="font-serif font-extrabold text-base text-slate-950 dark:text-white">{getTranslation('activeInquiries')}</h3>
                  <p className="text-[10px] text-slate-400 font-mono">{getTranslation('inquiryStatusSync')}</p>
                </div>

                {inquiries.length === 0 ? (
                  <div className="py-12 text-center text-slate-450 space-y-3">
                    <ClipboardList className="h-10 w-10 text-slate-350 mx-auto" />
                    <p className="text-xs leading-relaxed max-w-sm mx-auto">
                      {getTranslation('profileNoInquiries')}
                    </p>
                    <div className="pt-2">
                      <Link to="/catalogue" className="px-4 py-2 bg-cyan-500 text-slate-950 text-xs font-bold rounded-full">
                        {getTranslation('exploreCatalog')}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-450 uppercase py-2">
                          <th className="py-2.5">{getTranslation('inquiryDetails')}</th>
                          <th>{getTranslation('createdDate')}</th>
                          <th>{getTranslation('reviewStatus')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inquiries.map((inq: any) => (
                          <tr key={inq.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950">
                            <td className="py-3">
                              <p className="font-bold text-slate-850 dark:text-slate-200">{inq.productTitle}</p>
                              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{getTranslation('reference')}: {inq.id}</p>
                            </td>
                            <td className="py-3">{new Date(inq.createdAt).toLocaleDateString()}</td>
                            <td className="py-3">
                              <span className={`inline-block text-[9px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
                                inq.status === 'pending'
                                  ? 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-400/20'
                                  : inq.status === 'processing'
                                  ? 'bg-cyan-550/10 text-cyan-600 dark:text-cyan-400 border border-cyan-400/20'
                                  : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-400/20'
                              }`}>
                                {getTranslation(`profileInquiryStatus_${inq.status}`)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 2. Bookmarked Services tab */}
            {activeTab === 'bookmarks' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 dark:border-slate-805 pb-3">
                  <h3 className="font-serif font-extrabold text-base text-slate-950 dark:text-white">{getTranslation('profileBookmarks')}</h3>
                </div>

                {loadingBookmarks ? (
                  <div className="flex flex-col items-center justify-center py-12 space-y-2">
                    <div className="h-6 w-6 rounded-full border-2 border-slate-200 border-t-cyan-500 animate-spin" />
                    <p className="text-[10px] text-slate-450">{getTranslation('loading')}</p>
                  </div>
                ) : bookmarkedProducts.length === 0 ? (
                  <div className="py-12 text-center text-slate-450 space-y-3">
                    <FolderHeart className="h-10 w-10 text-slate-350 mx-auto" />
                    <p className="text-xs">{getTranslation('profileNoBookmarks')}</p>
                    <div className="pt-2">
                      <Link to="/catalogue" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-900 dark:text-white text-xs font-bold rounded-full">
                        {getTranslation('exploreCatalog')}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {bookmarkedProducts.map((p) => {
                      const pTitle = p.title[currentLanguage as 'ru' | 'uz' | 'en'] || p.title.en;
                      const pPrice = p.priceFormatted[currentLanguage as 'ru' | 'uz' | 'en'] || p.priceFormatted.en;

                      return (
                        <div
                          key={p.id}
                          className="flex items-center justify-between p-3 border border-slate-150 dark:border-slate-800 rounded-lg hover:border-cyan-500/50 transition-all bg-slate-50 dark:bg-slate-950"
                        >
                          <div className="flex items-center space-x-3 overflow-hidden">
                            <img
                              src={p.imageUrl}
                              alt={pTitle}
                              className="h-12 w-12 rounded object-cover"
                            />
                            <div className="overflow-hidden">
                              <h4 className="font-serif font-bold text-xs text-slate-900 dark:text-white truncate">{pTitle}</h4>
                              <p className="text-[10px] text-slate-450 mt-0.5 truncate">{pPrice}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0 pl-2">
                            <Link
                              id={`bookmark-details-btn-${p.id}`}
                              to={`/catalogue/${p.id}`}
                              className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 hover:bg-slate-100 text-[10px] font-bold rounded"
                            >
                              {getTranslation('open')}
                            </Link>
                            <button
                              id={`bookmark-remove-btn-${p.id}`}
                              onClick={() => toggleBookmark(p.id)}
                              className="text-red-500 hover:text-red-650 p-1.5"
                              title={getTranslation('removeBookmark')}
                            >
                              <Heart className="h-4.5 w-4.5 fill-red-500 text-red-500 shrink-0" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 3. Settings editing Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="border-b border-slate-105 dark:border-slate-805 pb-3">
                  <h3 className="font-serif font-extrabold text-base text-slate-900 dark:text-white">{getTranslation('profileSettings')}</h3>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  {settingsSuccess && (
                    <p className="p-3 bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-400 text-xs font-semibold rounded flex items-center space-x-2 animate-pulse">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>{getTranslation('profileUpdateSuccess')}</span>
                    </p>
                  )}

                  {settingsError && (
                    <p className="p-3 bg-red-500/5 border border-red-500/20 text-red-500 text-xs font-semibold rounded">
                      {settingsError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-450">{getTranslation('profileName')}</label>
                      <input
                        id="profile-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-505"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-450">{getTranslation('profilePhone')}</label>
                      <input
                        id="profile-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-550"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-450">{getTranslation('profileCompany')}</label>
                    <input
                      id="profile-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-550"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-450">{getTranslation('profileBio')}</label>
                    <textarea
                      id="profile-bio"
                      rows={3}
                      placeholder={getTranslation('profileBioPlaceholder')}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-550"
                    />
                  </div>

                  <button
                    id="save-profile-settings"
                    type="submit"
                    disabled={savingSettings}
                    className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold rounded shadow select-none disabled:opacity-50 transition-colors"
                  >
                    {savingSettings ? getTranslation('saving') : getTranslation('save')}
                  </button>

                </form>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}