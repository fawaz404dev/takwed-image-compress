import { useState, useEffect } from 'react';
import { FaTimes, FaWindowMinimize, FaWindowMaximize, FaWindowRestore, FaCog, FaInfoCircle, FaSun, FaMoon } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { useApp } from '../contexts/AppContext';
import AppIconImg from './AppIconImg';

interface TitleBarProps {
  onOpenSettings: () => void;
  onOpenAbout: () => void;
  busy: boolean;
}

const TitleBar = ({ onOpenSettings, onOpenAbout, busy }: TitleBarProps) => {
  const { t } = useTranslation();
  const { isDark, setTheme } = useApp();
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    const unsubscribe = window.electronAPI.onWindowMaximized(setMaximized);
    void window.electronAPI.isWindowMaximized().then(setMaximized).catch(console.error);
    return unsubscribe;
  }, []);

  return (
    <div className="window-titlebar bg-gradient-to-br from-emerald-800 to-sky-900 text-white select-none relative overflow-hidden flex-shrink-0">
      {/* Subtle background glow */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-8 -right-8 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative flex items-center h-14 px-4 gap-3">
        {/* App icon + title */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <AppIconImg size={36} className="flex-shrink-0" />
          <div className="min-w-0">
            <h1 className="font-black text-sm leading-tight truncate">{t('app.name')}</h1>
            <p className="text-white/75 text-xs font-medium truncate">{t('app.tagline')}</p>
          </div>
        </div>

        {/* Company badge — only on wide screens */}
        {
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-white/15 backdrop-blur-sm rounded-lg border border-white/20 flex-shrink-0">
            <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span>
            <span className="text-xs font-semibold">{t('app.companyFullName')}</span>
          </div>
        }

        {/* Controls */}
        <div className="window-controls flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            title={isDark ? t('settings.lightMode') : t('settings.darkMode')}
            className="w-9 h-9 hover:bg-white/20 rounded-lg transition-all flex items-center justify-center"
          >
            {isDark ? <FaSun className="w-4 h-4" /> : <FaMoon className="w-3.5 h-3.5" />}
          </button>
          <button onClick={onOpenSettings} title={t('nav.settings')} disabled={busy}
            className="w-9 h-9 hover:bg-white/20 rounded-lg transition-all flex items-center justify-center disabled:opacity-40">
            <FaCog className="w-3.5 h-3.5" />
          </button>
          <button onClick={onOpenAbout} title={t('nav.about')} disabled={busy}
            className="w-9 h-9 hover:bg-white/20 rounded-lg transition-all flex items-center justify-center disabled:opacity-40">
            <FaInfoCircle className="w-3.5 h-3.5" />
          </button>

          <div className="w-px h-5 bg-white/25 mx-1"></div>

          <button onClick={() => window.electronAPI.minimizeWindow()} aria-label={t('window.minimize')} title={t('window.minimize')}
            className="w-9 h-9 hover:bg-white/20 rounded-lg transition-all flex items-center justify-center">
            <FaWindowMinimize className="w-3 h-3" />
          </button>
          <button onClick={() => window.electronAPI.maximizeWindow()} aria-label={t(maximized ? 'window.restore' : 'window.maximize')}
            title={t(maximized ? 'window.restore' : 'window.maximize')}
            className="w-9 h-9 hover:bg-white/20 rounded-lg transition-all flex items-center justify-center">
            {maximized ? <FaWindowRestore className="w-3 h-3" /> : <FaWindowMaximize className="w-3 h-3" />}
          </button>
          <button onClick={() => window.electronAPI.closeWindow()} aria-label={t('common.close')} title={t('common.close')}
            className="w-9 h-9 hover:bg-red-500 rounded-lg transition-all flex items-center justify-center">
            <FaTimes className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"></div>
    </div>
  );
};

export default TitleBar;
