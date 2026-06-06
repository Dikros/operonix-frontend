import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Layers, Mail, Phone, Clock, FileCode, CheckCircle } from 'lucide-react';

export default function Footer() {
  const { getTranslation } = useApp();

  return (
    <footer id="app-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div id="footer-grid" className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-white font-bold text-lg tracking-tight">
              <Layers className="h-5 w-5 text-cyan-500" />
              <span className="font-extrabold tracking-widest text-cyan-400">OPERONIX</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              {getTranslation('heroSubtitle')}
            </p>
            <div className="pt-2 text-[11px] font-mono flex items-center space-x-1.5 text-cyan-500">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>ISO 9001:2026 Certified Developer</span>
            </div>
          </div>

          {/* Column 2: Service Disciplines */}
          <div className="space-y-3">
            <h4 id="footer-disc-title" className="text-white text-xs font-bold uppercase tracking-wider">{getTranslation('navCatalogue')}</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/catalogue?category=erp" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('cat_erp')}
                </Link>
              </li>
              <li>
                <Link to="/catalogue?category=crm" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('cat_crm')}
                </Link>
              </li>
              <li>
                <Link to="/catalogue?category=telegram-bot" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('cat_telegram_bot')}
                </Link>
              </li>
              <li>
                <Link to="/catalogue?category=mobile-app" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('cat_mobile_app')}
                </Link>
              </li>
              <li>
                <Link to="/catalogue?category=website" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('cat_website')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Links */}
          <div className="space-y-3">
            <h4 id="footer-site-links" className="text-white text-xs font-bold uppercase tracking-wider">{getTranslation('navAbout')}</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('aboutStoryTitle')}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('navPricing')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('navBlog')}
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="hover:text-cyan-500 transition-colors">
                  {getTranslation('navContacts')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact details */}
          <div className="space-y-3">
            <h4 id="footer-offices-title" className="text-white text-xs font-bold uppercase tracking-wider">{getTranslation('navContacts')}</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="leading-tight">+998 (71) 203-04-05</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="leading-tight select-all">info@operonix.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <Clock className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className="leading-tight">
                  <p>{getTranslation('workHours')}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{getTranslation('workHoursVal')}</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator and Credits */}
        <div className="mt-8 pt-8 border-t border-slate-900 text-center flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p id="copyright-text">
            &copy; {new Date().getFullYear()} Operonix Global Ltd. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">SLA Agreement</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
