import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import {
  Globe,
  User as UserIcon,
  Search,
  Menu, 
  X, 
  LogOut, 
  Activity, 
  BookOpen, 
  Grid, 
  Layers 
} from 'lucide-react';

export default function Header() {
  const { 
    language, 
    setLanguage, 
    theme, 
    toggleTheme, 
    user, 
    logout, 
    searchQuery, 
    setSearchQuery, 
    getTranslation,
    bookmarks
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchValue);
    navigate(`/catalogue?search=${encodeURIComponent(searchValue)}`);
  };

  const selectLanguage = (lang: 'ru' | 'uz' | 'en') => {
    setLanguage(lang);
    setLangDropdownOpen(false);
  };

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    return user?.name?.charAt(0).toUpperCase() || 'U';
  };

  const menuItems = [
    { name: getTranslation('navHome'), path: '/' },
    { name: getTranslation('navCatalogue'), path: '/catalogue' },
    { name: getTranslation('navPricing'), path: '/pricing' },
    { name: getTranslation('navAbout'), path: '/about' },
    { name: getTranslation('navBlog'), path: '/blog' },
    { name: getTranslation('navContacts'), path: '/contacts' },
  ];

  const languages = [
    { code: 'ru', label: 'Русский' },
    { code: 'uz', label: 'O\'zbekcha' },
    { code: 'en', label: 'English' }
  ];

  return (
    <header id="app-header" className="sticky top-0 z-50 w-full border-b backdrop-blur-md bg-white/90 dark:bg-slate-950/95 border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Brand Logo */}
        <Link id="logo-link" to="/" className="flex items-center space-x-2 text-slate-900 dark:text-white font-sans font-bold text-xl tracking-tight">
          <Layers className="h-6 w-6 text-cyan-500 animate-pulse" />
          <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-cyan-500 dark:from-white dark:via-slate-200 dark:to-cyan-400 bg-clip-text text-transparent font-extrabold">OPERONIX</span>
        </Link>

        {/* Desktop Navbar Menu Links */}
        <nav id="desktop-nav" className="hidden lg:flex space-x-6">
          {menuItems.map((item) => (
            <Link
              id={`nav-item-${item.path.replace('/', '') || 'home'}`}
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-colors hover:text-cyan-500 ${
                location.pathname === item.path
                  ? 'text-cyan-500 dark:text-cyan-400 font-semibold border-b-2 border-cyan-500 py-0.5'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Global Quick Search Form */}
        <form id="global-search-form" onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative max-w-xs w-full mx-4">
          <input
            id="header-search-bar"
            type="text"
            placeholder={getTranslation('searchPlaceholder')}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white rounded-full py-1.5 pl-3 pr-8 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:bg-white dark:focus:bg-slate-900 border border-transparent dark:border-slate-800"
          />
          <button id="header-search-btn" type="submit" className="absolute right-2.5 top-2 text-slate-400 hover:text-cyan-500">
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Utility Controls (Theme, Lang, User) */}
        <div id="util-controls" className="flex items-center space-x-3">


          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              id="lang-selector-btn"
              onClick={() => { setLangDropdownOpen(!langDropdownOpen); setUserDropdownOpen(false); }}
              className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center space-x-1"
            >
              <Globe className="h-5 w-5" />
              <span className="text-xs uppercase font-bold">{language}</span>
            </button>
            {langDropdownOpen && (
              <div id="lang-dropdown" className="absolute right-0 mt-2 w-32 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 shadow-xl py-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => selectLanguage(lang.code as any)}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-800 ${
                      language === lang.code ? 'text-cyan-500 font-bold' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Account Session Dropdown */}
          <div className="relative">
            {user ? (
              <>
                <button
                  id="user-menu-btn"
                  onClick={() => { setUserDropdownOpen(!userDropdownOpen); setLangDropdownOpen(false); }}
                  className="flex items-center space-x-1.5 focus:outline-none p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {/* ✅ REPLACED AVATAR IMAGE WITH INITIALS CIRCLE */}
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center ring-1 ring-cyan-400">
                    <span className="text-xs font-bold text-white">
                      {getUserInitials()}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-xs font-semibold text-slate-700 dark:text-slate-300 max-w-[80px] truncate">{user.name}</span>
                </button>
                {userDropdownOpen && (
                  <div id="user-dropdown" className="absolute right-0 mt-2 w-48 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-1">
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{user.email}</p>
                    </div>
                    <Link
                      id="user-profile-link"
                      to="/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <UserIcon className="h-4 w-4 text-slate-400" />
                      <span>{getTranslation('navProfile')}</span>
                      {bookmarks.length > 0 && (
                        <span className="bg-cyan-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full ml-auto">
                          {bookmarks.length}
                        </span>
                      )}
                    </Link>
                    <button
                      id="user-logout-btn"
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-4 py-2 text-xs text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
                    >
                      <LogOut className="h-4 w-4 text-red-400" />
                      <span>{getTranslation('navLogout')}</span>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                id="login-register-btn"
                to="/auth"
                className="flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-r from-slate-900 to-slate-800 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 font-sans font-semibold text-xs rounded-full transition-all shadow-md hover:scale-105"
              >
                <UserIcon className="h-3.5 w-3.5" />
                <span>{getTranslation('navLogin')}</span>
              </Link>
            )}
          </div>

          {/* Quick Hamburger Mobile Menu button */}
          <button
            id="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden text-slate-600 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Slide-Out Panel Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="lg:hidden bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 pt-2 pb-4 space-y-2">
          {/* Mobile Search input */}
          <form id="mobile-search-form" onSubmit={handleSearchSubmit} className="flex relative w-full mb-3">
            <input
              id="mobile-search-bar"
              type="text"
              placeholder={getTranslation('searchPlaceholder')}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full text-xs bg-slate-200 dark:bg-slate-900 text-slate-800 dark:text-white rounded-full py-2 pl-3 pr-8 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:bg-white"
            />
            <button id="mobile-search-btn" type="submit" className="absolute right-2.5 top-2 text-slate-400 hover:text-cyan-500">
              <Search className="h-4 w-4" />
            </button>
          </form>

          {menuItems.map((item) => (
            <Link
              id={`mobile-nav-item-${item.path.replace('/', '') || 'home'}`}
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? 'bg-slate-150 dark:bg-slate-900 text-cyan-500 font-bold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}