import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { 
  Lock, 
  Mail, 
  User, 
  Send, 
  ShieldAlert, 
  Layers, 
  CheckCircle, 
  Phone, 
  Building 
} from 'lucide-react';

export default function AuthPage() {
  const { 
    token, 
    login, 
    register, 
    googleLogin, 
    getTranslation 
  } = useApp();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // If token already present, redirect out onto profile
  useEffect(() => {
    if (token) {
      const redirectPath = searchParams.get('redirect') || '/profile';
      navigate(redirectPath);
    }
  }, [token, navigate, searchParams]);

  // Auth screen state
  const [isLoginTab, setIsLoginTab] = useState(true);

  // Sign In values
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register values
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCompany, setRegCompany] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorText('');

    const res = await login(loginEmail, loginPassword);
    setLoading(false);
    
    if (!res.success) {
      setErrorText(res.error || 'Login failed. Provide correct email and password.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorText('');

    const res = await register(
      regName,
      regEmail,
      regPassword,
      regPhone || undefined,
      regCompany || undefined
    );
    setLoading(false);

    if (!res.success) {
      setErrorText(res.error || 'Registration failed. Fill in all parameter fields.');
    }
  };

  // Google OAuth exchange simulation
  const handleGoogleSignInClick = async () => {
    setLoading(true);
    setErrorText('');
    
    // Use user metadata email or default Dikros tests email
    const emailToUse = 'dikros05@gmail.com'; 
    const nameToUse = 'Dikros Client';
    
    const res = await googleLogin(emailToUse, nameToUse);
    setLoading(false);

    if (!res.success) {
      setErrorText(res.error || 'Google Sign-In failed.');
    }
  };

  const currentLanguage = localStorage.getItem('op_lang') || 'ru';

  return (
    <div id="auth-page" className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 font-sans">
      
      {/* Visual background cards */}
      <div id="auth-box" className="max-w-4xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
        
        {/* LEFT COLUMN: CYBER BLUEPRINT BANNER (Desktop only) */}
        <div className="hidden md:flex md:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-8 flex-col justify-between text-white relative">
          <div className="absolute top-0 right-0 h-44 w-1/2 bg-cyan-500/5 blur-3xl pointer-events-none" />
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Layers className="h-6 w-6 text-cyan-400 animate-spin" />
              <span className="font-extrabold tracking-widest text-cyan-400">OPERONIX</span>
            </div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Enterprise Resource Integrations</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif font-extrabold text-lg leading-tight">Automate Your Corporate Growth</h3>
            
            <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-cyan-500 shrink-0" />
                <span>Single Sign-On (SSO) Portal</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-cyan-500 shrink-0" />
                <span>Manage Custom Quotes & SLAs</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-cyan-500 shrink-0" />
                <span>Real-Time Ticket Communications</span>
              </li>
            </ul>
          </div>

          <p className="text-[10px] text-slate-500 font-mono">
            SECURED END-TO-END TRANSACTIONS &bull; JWT AUTHS
          </p>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE LOGIN FORMS */}
        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
          
          {/* Header segment switchers */}
          <div className="flex flex-col space-y-2">
            <h2 className="text-xl font-serif font-extrabold text-slate-950 dark:text-white leading-tight">
              {isLoginTab ? getTranslation('authHeadingLogin') : getTranslation('authHeadingRegister')}
            </h2>

            <div className="flex space-x-4 border-b border-slate-100 dark:border-slate-800 pt-2 text-xs">
              <button
                onClick={() => { setIsLoginTab(true); setErrorText(''); }}
                className={`pb-2.5 font-semibold transition-all ${isLoginTab ? 'text-cyan-500 border-b-2 border-cyan-500 font-bold' : 'text-slate-450 hover:text-slate-650'}`}
              >
                {getTranslation('navLogin')}
              </button>
              <button
                onClick={() => { setIsLoginTab(false); setErrorText(''); }}
                className={`pb-2.5 font-semibold transition-all ${!isLoginTab ? 'text-cyan-500 border-b-2 border-cyan-500 font-bold' : 'text-slate-450 hover:text-slate-650'}`}
              >
                {getTranslation('navRegister')}
              </button>
            </div>
          </div>

          {errorText && (
            <p className="p-3 bg-red-550/5 border border-red-500/20 text-red-500 text-xs font-semibold rounded">
              {errorText}
            </p>
          )}

          {/* 1. Login form panel */}
          {isLoginTab ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-450">{getTranslation('authEmail')}</label>
                <div className="relative">
                  <input
                    id="login-email-input"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2.5 text-slate-850 dark:text-white pl-8 focus:outline-none focus:border-cyan-500"
                  />
                  <Mail className="h-4 w-4 absolute left-2.5 top-3 text-slate-400" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-455">{getTranslation('authPassword')}</label>
                <div className="relative">
                  <input
                    id="login-password-input"
                    type="password"
                    required
                    placeholder="Enter password..."
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2.5 text-slate-850 dark:text-white pl-8 focus:outline-none focus:border-cyan-500"
                  />
                  <Lock className="h-4 w-4 absolute left-2.5 top-3 text-slate-400" />
                </div>
              </div>

              <button
                id="submit-login-form"
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-gradient-to-r from-slate-950 to-slate-900 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 text-xs font-bold rounded shadow hover:scale-[1.01] active:scale-95 transition-all select-none disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Processing Session Request...' : getTranslation('authSubmitLogin')}
              </button>

              <p className="text-[10px] text-slate-455 text-center leading-normal">
                Quick testing accounts: <strong>dikros05@gmail.com</strong> (pass: <strong>admin123</strong>) or <strong>demo@operonix.com</strong> (pass: <strong>demo1234</strong>).
              </p>

            </form>
          ) : (
            
            // 2. Register form panel
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-450">Full Name *</label>
                <div className="relative">
                  <input
                    id="reg-name-input"
                    type="text"
                    required
                    placeholder="Sardor Alimov"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2.5 text-slate-850 dark:text-white pl-8 focus:outline-none focus:border-cyan-500"
                  />
                  <User className="h-4 w-4 absolute left-2.5 top-3.5 text-slate-400" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-450">{getTranslation('authEmail')} *</label>
                <div className="relative">
                  <input
                    id="reg-email-input"
                    type="email"
                    required
                    placeholder="email@company.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2.5 text-slate-850 dark:text-white pl-8 focus:outline-none focus:border-cyan-500"
                  />
                  <Mail className="h-4 w-4 absolute left-2.5 top-3.5 text-slate-400" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wide text-slate-450">Phone Number</label>
                  <div className="relative">
                    <input
                      id="reg-phone-input"
                      type="tel"
                      placeholder="+99890..."
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2.5 text-slate-850 dark:text-white pl-8 focus:outline-none focus:border-cyan-500"
                    />
                    <Phone className="h-3.5 w-3.5 absolute left-2.5 top-3 text-slate-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wide text-slate-450">Company Name</label>
                  <div className="relative">
                    <input
                      id="reg-company-input"
                      type="text"
                      placeholder="Enterprise LLC"
                      value={regCompany}
                      onChange={(e) => setRegCompany(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2.5 text-slate-850 dark:text-white pl-8 focus:outline-none focus:border-cyan-500"
                    />
                    <Building className="h-3.5 w-3.5 absolute left-2.5 top-3 text-slate-400" />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wide text-slate-455">{getTranslation('authPassword')} *</label>
                <div className="relative">
                  <input
                    id="reg-password-input"
                    type="password"
                    required
                    placeholder="Create password..."
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-2.5 text-slate-850 dark:text-white pl-8 focus:outline-none focus:border-cyan-500"
                  />
                  <Lock className="h-4 w-4 absolute left-2.5 top-3.5 text-slate-400" />
                </div>
              </div>

              <button
                id="submit-register-form"
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-gradient-to-r from-slate-950 to-slate-900 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 text-xs font-bold rounded shadow hover:scale-[1.01] transition-all disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Creating Credentials file...' : getTranslation('authSubmitRegister')}
              </button>

            </form>
          )}

          {/* Dynamic separators */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="w-1/3 border-b border-slate-100 dark:border-slate-800" />
            <span className="text-[10px] tracking-wider uppercase">{getTranslation('authOr')}</span>
            <span className="w-1/3 border-b border-slate-100 dark:border-slate-800" />
          </div>

          {/* Simulated Google Sign-In */}
          <div>
            <button
              id="google-oauth-btn"
              onClick={handleGoogleSignInClick}
              disabled={loading}
              className="w-full py-2.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-250 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded text-xs font-bold transition-all flex items-center justify-center space-x-2 select-none shadow hover:shadow-md cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.745-.08-1.3-.176-1.854h-10.617z"/>
              </svg>
              <span>{getTranslation('authGoogleButton')}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
