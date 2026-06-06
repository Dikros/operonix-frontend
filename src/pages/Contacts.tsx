import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { serviceApi } from '../services/api';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  ShieldCheck, 
  Building2, 
  MessageSquare,
  Globe
} from 'lucide-react';

export default function Contacts() {
  const { getTranslation } = useApp();

  // Contact Form state fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [activeOfficeTab, setActiveOfficeTab] = useState<'tashkent' | 'moscow'>('tashkent');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await serviceApi.submitContact({
        name,
        email,
        phone,
        company,
        message
      });

      if (response.success) {
        setSuccess(true);
        // Clean fields
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
      } else {
        setErrorMsg('Something went wrong. Please check inputs and retry.');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setErrorMsg('Failed to process message. Check network connections and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="contacts-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Block */}
        <div id="contacts-header" className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-950 dark:text-white tracking-tight">
            {getTranslation('contactTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {getTranslation('contactSubtitle')}
          </p>
        </div>

        {/* Dynamic Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: ACTIVE FEEDBACK FORM */}
          <div id="contact-form-container" className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
            
            <h2 className="text-base sm:text-lg font-serif font-bold text-slate-950 dark:text-white flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-cyan-500" />
              <span>Project Blueprint Request</span>
            </h2>

            {success ? (
              <div className="bg-cyan-500/10 border border-cyan-400/20 text-cyan-700 dark:text-cyan-400 rounded-lg p-6 text-center space-y-3">
                <ShieldCheck className="h-12 w-12 text-cyan-400 mx-auto animate-bounce" />
                <h3 className="font-extrabold text-base">{getTranslation('contactFormSuccess')}</h3>
                <p className="text-xs max-w-md mx-auto leading-relaxed font-sans">
                  {getTranslation('contactFormSuccessDesc')}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-4 py-1.5 bg-cyan-500 text-slate-950 text-xs font-bold rounded-full"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {errorMsg && (
                  <p className="p-3 bg-red-500/5 text-red-500 text-xs font-semibold border border-red-500/20 rounded">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                      {getTranslation('contactFormName')} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2.5 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                      {getTranslation('contactFormEmail')} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2.5 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                      {getTranslation('contactFormPhone')} *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+99890..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2.5 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                      {getTranslation('contactFormCompany')}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2.5 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                    {getTranslation('contactFormMessage')} *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-3 py-2.5 text-slate-850 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  id="submit-contact"
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-gradient-to-r from-slate-950 to-slate-950 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 text-xs font-bold rounded-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center space-x-1.5 disabled:opacity-50 select-none cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Sending Request...' : getTranslation('contactFormSubmit')}</span>
                </button>

              </form>
            )}

          </div>

          {/* RIGHT COLUMN: CORPORATE OFFICE CENTERS & VISUAL DIRECTORY MAP */}
          <div id="office-directory" className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-855 rounded-xl overflow-hidden p-6 shadow-sm space-y-6">
            
            {/* Office choosing tabs */}
            <div className="flex border-b border-slate-100 dark:border-slate-805">
              <button
                onClick={() => setActiveOfficeTab('tashkent')}
                className={`flex-1 pb-3 text-xs font-serif font-extrabold transition-all border-b-2 ${
                  activeOfficeTab === 'tashkent'
                    ? 'border-cyan-500 text-cyan-500'
                    : 'border-transparent text-slate-450 hover:text-slate-700'
                }`}
              >
                {getTranslation('officeTashkent')}
              </button>
              <button
                onClick={() => setActiveOfficeTab('moscow')}
                className={`flex-1 pb-3 text-xs font-serif font-extrabold transition-all border-b-2 ${
                  activeOfficeTab === 'moscow'
                    ? 'border-cyan-500 text-cyan-500'
                    : 'border-transparent text-slate-450 hover:text-slate-700'
                }`}
              >
                {getTranslation('officeMoscow')}
              </button>
            </div>

            {/* Selected Office credentials */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-xs">
                <MapPin className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Physical Location</p>
                  <p className="text-slate-450 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {activeOfficeTab === 'tashkent' 
                      ? getTranslation('officeTashkentAdd') 
                      : getTranslation('officeMoscowAdd')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-805 pt-4">
                <div className="flex items-start space-x-2.5 text-xs">
                  <Phone className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-905">{getTranslation('phone')}</p>
                    <p className="text-slate-400 font-mono mt-0.5 whitespace-nowrap">
                      {activeOfficeTab === 'tashkent' ? '+998 (71) 203 04 05' : '+7 (495) 999 88 77'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5 text-xs">
                  <Mail className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-905">{getTranslation('email')}</p>
                    <p className="text-slate-404 font-mono mt-0.5 select-all">info@operonix.com</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-2.5 text-xs border-t border-slate-100 dark:border-slate-805 pt-4">
                <Clock className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-905">{getTranslation('workHours')}</p>
                  <p className="text-slate-404 mt-0.5">{getTranslation('workHoursVal')}</p>
                </div>
              </div>
            </div>

            {/* Stylized vector map blueprint */}
            <div id="vector-map-frame" className="relative h-44 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-205 dark:border-slate-855 overflow-hidden flex items-center justify-center">
              
              {/* Map grid lines */}
              <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
              
              {/* Map Nodes and styling representation */}
              <div className="relative text-center space-y-2 z-10 p-3">
                <Building2 className="h-8 w-8 text-cyan-500 mx-auto animate-pulse" />
                <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">
                  {activeOfficeTab === 'tashkent' ? 'TASHKENT TECH HUB' : 'MOSCOW SALES HUB'}
                </p>
                <p className="text-[9px] font-mono text-cyan-600 dark:text-cyan-400">
                  {activeOfficeTab === 'tashkent' ? 'GEO COORDINATES: 41.3324 N, 69.2785 E' : 'GEO COORDINATES: 55.7485 N, 37.5375 E'}
                </p>
              </div>

              {/* Blueprint target circle */}
              <div className="absolute h-24 w-24 rounded-full border border-cyan-500/20 animate-ping pointer-events-none" />
              <div className="absolute h-12 w-12 rounded-full border border-cyan-500/30 pointer-events-none" />

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
