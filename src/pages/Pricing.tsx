import { useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { Link } from 'react-router-dom';
import {
  Check,
  Calculator,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function Pricing() {
  const { getTranslation } = useApp();

  // Custom Quote Calculator states
  const [includeERP, setIncludeERP] = useState(false);
  const [includeCRM, setIncludeCRM] = useState(false);
  const [includeHR, setIncludeHR] = useState(false);
  const [includeBot, setIncludeBot] = useState(false);
  const [includeWeb, setIncludeWeb] = useState(false);
  const [includeMobile, setIncludeMobile] = useState(false);
  const [expectedUsers, setExpectedUsers] = useState<number>(25);

  // Calculator Logic
  const calculateEstimateCost = () => {
    let base = 0;
    if (includeERP) base += 5000;
    if (includeCRM) base += 1800;
    if (includeHR) base += 1500;
    if (includeBot) base += 750;
    if (includeWeb) base += 1200;
    if (includeMobile) base += 3500;

    const userScale = expectedUsers > 50 ? expectedUsers * 10 : expectedUsers * 5;
    return base + userScale;
  };

  return (
    <div id="pricing-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-10 transition-colors duration-300 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Head Title */}
        <div id="pricing-header" className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-slate-950 dark:text-white tracking-tight">
            {getTranslation('pricingTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {getTranslation('pricingSubtitle')}
          </p>
        </div>

        {/* Dynamic Calculator Box section */}
        <div id="pricing-calculator" className="bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-850 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">

          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-150 dark:border-slate-800 pb-5">
            <div className="flex items-center space-x-2 mb-3 md:mb-0">
              <div className="p-2 bg-cyan-500/10 text-cyan-500 rounded-lg shrink-0">
                <Calculator className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-serif font-extrabold text-lg text-slate-950 dark:text-white">{getTranslation('calculatorTitle')}</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">{getTranslation('calculatorSubtitle')}</p>
              </div>
            </div>

            <div className="text-left md:text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">{getTranslation('estimatedPrice')}</span>
              <span className="text-3xl font-mono font-extrabold text-cyan-500 dark:text-cyan-400 mt-0.5 block">${calculateEstimateCost().toLocaleString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">

            {/* Checklist selectors */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">{getTranslation('selectModules')}</h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setIncludeERP(!includeERP)}
                  className={`p-3 border rounded-xl text-left transition-all ${
                    includeERP
                      ? 'border-cyan-500 bg-cyan-500/5 text-slate-950 dark:text-white font-bold'
                      : 'border-slate-205 dark:border-slate-805 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  <p className="text-xs font-sans font-bold flex items-center justify-between">
                    <span>{getTranslation('moduleERP')}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-normal">+$5,000</span>
                  </p>
                </button>

                <button
                  onClick={() => setIncludeCRM(!includeCRM)}
                  className={`p-3 border rounded-xl text-left transition-all ${
                    includeCRM
                      ? 'border-cyan-500 bg-cyan-500/5 text-slate-950 dark:text-white font-bold'
                      : 'border-slate-205 dark:border-slate-805 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  <p className="text-xs font-sans font-bold flex items-center justify-between">
                    <span>{getTranslation('moduleCRM')}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-normal">+$1,800</span>
                  </p>
                </button>

                <button
                  onClick={() => setIncludeHR(!includeHR)}
                  className={`p-3 border rounded-xl text-left transition-all ${
                    includeHR
                      ? 'border-cyan-500 bg-cyan-500/5 text-slate-950 dark:text-white font-bold'
                      : 'border-slate-205 dark:border-slate-805 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  <p className="text-xs font-sans font-bold flex items-center justify-between">
                    <span>{getTranslation('moduleHR')}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-normal">+$1,500</span>
                  </p>
                </button>

                <button
                  onClick={() => setIncludeBot(!includeBot)}
                  className={`p-3 border rounded-xl text-left transition-all ${
                    includeBot
                      ? 'border-cyan-500 bg-cyan-500/5 text-slate-950 dark:text-white font-bold'
                      : 'border-slate-205 dark:border-slate-805 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  <p className="text-xs font-sans font-bold flex items-center justify-between">
                    <span>{getTranslation('moduleTelegramBot')}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-normal">+$750</span>
                  </p>
                </button>

                <button
                  onClick={() => setIncludeWeb(!includeWeb)}
                  className={`p-3 border rounded-xl text-left transition-all ${
                    includeWeb
                      ? 'border-cyan-500 bg-cyan-500/5 text-slate-950 dark:text-white font-bold'
                      : 'border-slate-205 dark:border-slate-805 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  <p className="text-xs font-sans font-bold flex items-center justify-between">
                    <span>{getTranslation('moduleWebsite')}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-normal">+$1,200</span>
                  </p>
                </button>

                <button
                  onClick={() => setIncludeMobile(!includeMobile)}
                  className={`p-3 border rounded-xl text-left transition-all ${
                    includeMobile
                      ? 'border-cyan-500 bg-cyan-500/5 text-slate-950 dark:text-white font-bold'
                      : 'border-slate-205 dark:border-slate-805 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  <p className="text-xs font-sans font-bold flex items-center justify-between">
                    <span>{getTranslation('moduleMobileApp')}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-normal">+$3,500</span>
                  </p>
                </button>
              </div>
            </div>

            {/* Slider user counts */}
            <div className="space-y-6 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">{getTranslation('scaleUsers', { count: expectedUsers })}</h4>
                <input
                  type="range"
                  min="5"
                  max="250"
                  step="5"
                  value={expectedUsers}
                  onChange={(e) => setExpectedUsers(parseInt(e.target.value))}
                  className="w-full accent-cyan-500 bg-slate-200 dark:bg-slate-800 rounded-lg h-1.5 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-mono">
                  <span>5 {getTranslation('users')}</span>
                  <span>100 {getTranslation('users')}</span>
                  <span>250+ {getTranslation('usersEnterprise')}</span>
                </div>
              </div>

              {/* Submitting SLA note */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-900 flex items-start space-x-3.5">
                <ShieldCheck className="h-5 w-5 text-cyan-500 mt-0.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-serif font-bold text-slate-900 dark:text-white">{getTranslation('slaTitle')}</h5>
                  <p className="text-[10px] text-slate-450 dark:text-slate-400 mt-1 leading-normal font-sans">
                    {getTranslation('slaDescription')}
                  </p>
                </div>
              </div>

              <div>
                <Link
                  to="/contacts"
                  className="w-full py-3 bg-gradient-to-r from-slate-950 to-slate-900 dark:from-cyan-500 dark:to-cyan-600 text-white dark:text-slate-950 text-xs font-bold rounded-lg shadow flex items-center justify-center space-x-2 uppercase hover:scale-[1.01] active:scale-95 transition-all select-none"
                >
                  <span>{getTranslation('requestConsultation')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}