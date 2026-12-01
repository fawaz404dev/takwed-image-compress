import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp } from '../contexts/AppContext';
import {
  FaGlobe, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaCheckCircle, FaArrowRight, FaCode, FaImage,
  FaRocket, FaStar, FaLock, FaLayerGroup
} from 'react-icons/fa';
import AppIconImg from './AppIconImg';
import TakwedLogoImg from './TakwedLogoImg';
import { CompanyInfo } from '../../shared/types';

const AboutPage = ({ onClose }: { onClose: () => void }) => {
  const { t } = useTranslation();
  const { isDark, isRTL } = useApp();
  const [company, setCompany] = useState<CompanyInfo>();
  const [version, setVersion] = useState('');
  const [contactError, setContactError] = useState(false);

  useEffect(() => {
    void window.electronAPI.getCompanyInfo().then(setCompany).catch(console.error);
    void window.electronAPI.getVersion().then(setVersion).catch(console.error);
  }, []);

  async function openContact(channel: 'website' | 'email' | 'phone') {
    setContactError(false);
    try {
      await window.electronAPI.openContact(channel);
    } catch (error) {
      console.error(error);
      setContactError(true);
    }
  }

  const featureIcons = [FaImage, FaRocket, FaCode, FaLayerGroup, FaStar, FaLock];

  const features = [
    t('about.feature1'), t('about.feature2'), t('about.feature3'),
    t('about.feature4'), t('about.feature5'), t('about.feature6'),
  ];

  const contact = [
    { icon: FaGlobe, label: t('about.website'), value: company?.website, channel: 'website' },
    { icon: FaEnvelope, label: t('about.email'), value: company?.email, channel: 'email' },
    { icon: FaPhone, label: t('about.phone'), value: company?.phone, channel: 'phone' },
    { icon: FaMapMarkerAlt, label: t('about.address'), value: isRTL ? company?.address : t('about.addressValue'), channel: null },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto p-8 animate-fade-in-up">
      {/* Back button */}
      <div className="flex items-center gap-3 mb-8">
        <button onClick={onClose} aria-label={t('common.back')} title={t('common.back')}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
          <FaArrowRight className={`text-gray-600 dark:text-gray-300 w-4 h-4 ${isRTL ? '' : 'rotate-180'}`} aria-hidden="true" />
        </button>
        <h1 className="text-2xl font-black gradient-text">{t('about.title')}</h1>
      </div>

      {/* Hero — app icon + name + version */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-8 mb-5">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <AppIconImg size={80} className="flex-shrink-0" />
          <div className="flex-1 text-center sm:text-start">
            <h2 className="text-2xl font-black gradient-text mb-1">{t('app.name')}</h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">{t('about.description')}</p>
            {version && <span className="inline-block px-3 py-1 bg-sky-800 text-white font-bold rounded-full text-xs">{t('about.version')} <bdi>{version}</bdi></span>}
          </div>
        </div>
      </div>

      {/* Company info */}
      <div className="bg-gradient-to-br from-takwed-green/5 to-takwed-blue/5 dark:from-takwed-green/10 dark:to-takwed-blue/10 rounded-2xl border border-takwed-green/20 p-6 mb-5">
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <TakwedLogoImg isDark={isDark} height={48} />
          <div className="text-center sm:text-start">
            <h3 className="text-lg font-black">{isRTL ? company?.nameAr : company?.name}</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {contact.filter(item => item.value).map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-9 h-9 bg-sky-800 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="text-white text-sm" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-600 dark:text-gray-300 font-semibold">{item.label}</p>
                  <bdi className="block text-sm text-gray-800 dark:text-gray-100 font-bold break-words">{item.value}</bdi>
                </div>
              </div>
            );
            const channel = item.channel;
            return channel ? (
              <button type="button" key={item.label} className="text-start" onClick={() => openContact(channel)}>{inner}</button>
            ) : <div key={item.label}>{inner}</div>;
          })}
        </div>
        {contactError && <p role="alert" className="mt-2 text-red-700 dark:text-red-300">{t('about.contactFailed')}</p>}
      </div>

      {/* Features */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-6 mb-5">
        <h3 className="text-base font-black gradient-text mb-4">{t('about.features')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map((feat, i) => {
            const Icon = featureIcons[i] || FaCheckCircle;
            return (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700">
                <div className="w-8 h-8 bg-takwed-gradient rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="text-white text-xs" />
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200 font-medium">{feat}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* License */}
      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 text-center">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {t('about.license')}: <strong className="text-gray-700 dark:text-gray-200">{t('about.licenseType')}</strong>
          {' · '}{t('about.rights')}
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
