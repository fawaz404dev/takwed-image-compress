import { useTranslation } from 'react-i18next';
import { useApp } from '../contexts/AppContext';
import { FaSun, FaMoon, FaDesktop, FaPalette, FaArrowRight } from 'react-icons/fa';
import { FlagArabic, FlagEnglish } from '../assets';

const SettingsPage = ({ onClose }: { onClose: () => void }) => {
  const { t } = useTranslation();
  const { theme, setTheme, language, setLanguage, isRTL } = useApp();

  return (
    <div className="max-w-3xl mx-auto p-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button onClick={onClose} aria-label={t('common.back')} title={t('common.back')}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
          <FaArrowRight className={`text-gray-600 dark:text-gray-300 w-4 h-4 ${isRTL ? '' : 'rotate-180'}`} aria-hidden="true" />
        </button>
        <div>
          <h1 className="text-2xl font-black gradient-text">{t('settings.title')}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{t('settings.description')}</p>
        </div>
      </div>

      {/* Appearance Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-5 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-takwed-gradient rounded-xl flex items-center justify-center">
            <FaPalette className="text-lg text-white" />
          </div>
          <div>
            <h2 className="text-base font-black text-gray-800 dark:text-gray-100">{t('settings.appearance')}</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t('settings.appearanceDesc')}</p>
          </div>
        </div>

        {/* Theme */}
        <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">{t('settings.theme')}</p>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {([
            { value: 'light',  label: t('settings.lightMode'),  Icon: FaSun },
            { value: 'dark',   label: t('settings.darkMode'),   Icon: FaMoon },
            { value: 'system', label: t('settings.systemMode'), Icon: FaDesktop },
          ] as const).map(({ value, label, Icon }) => {
            const active = theme === value;
            return (
              <button key={value} onClick={() => setTheme(value)} aria-pressed={active}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  active ? 'border-takwed-green bg-takwed-green/5' : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                }`}>
                <Icon className={`text-2xl ${active ? 'text-takwed-green' : 'text-gray-400'}`} />
                <span className={`text-xs font-semibold ${active ? 'text-takwed-green' : 'text-gray-600 dark:text-gray-300'}`}>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Language */}
        <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">{t('settings.language')}</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'ar' as const, label: t('settings.arabic'),  flag: FlagArabic },
            { value: 'en' as const, label: t('settings.english'), flag: FlagEnglish },
          ].map(({ value, label, flag }) => {
            const active = language === value;
            return (
              <button key={value} onClick={() => setLanguage(value)} aria-pressed={active}
                className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                  active ? 'border-takwed-green bg-takwed-green/5' : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                }`}>
                <img src={flag} alt="" className="w-10 h-10 rounded-lg object-contain flex-shrink-0" />
                <span className={`text-sm font-bold flex-1 ${active ? 'text-takwed-green' : 'text-gray-700 dark:text-gray-200'}`}>{label}</span>
                {active && <span className="text-takwed-green font-black">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default SettingsPage;
