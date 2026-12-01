import { FaFolderOpen, FaCog, FaChartBar, FaImages, FaCheckCircle } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { useApp } from '../contexts/AppContext';
import TakwedLogoImg from './TakwedLogoImg';

interface SidebarProps {
  viewMode: 'setup' | 'processing' | 'results';
  imageCount: number;
  selectedCount: number;
  onBackToSelection?: () => void;
}

const Sidebar = ({ viewMode, imageCount, selectedCount, onBackToSelection }: SidebarProps) => {
  const { t } = useTranslation();
  const { isDark } = useApp();

  const steps = [
    {
      id: 'setup',
      label: t('steps.selectImages'),
      icon: FaFolderOpen,
      description: t('steps.selectImagesDesc')
    },
    {
      id: 'processing',
      label: t('steps.processing'),
      icon: FaCog,
      description: t('steps.processingDesc')
    },
    {
      id: 'results',
      label: t('steps.results'),
      icon: FaChartBar,
      description: t('steps.resultsDesc')
    },
  ];

  return (
    <aside className="hidden md:flex w-52 lg:w-64 bg-white dark:bg-gray-900 border-l dark:border-gray-800 border-gray-200 p-3 lg:p-5 flex-col shadow-lg flex-shrink-0 overflow-y-auto">
      {/* Logo Section */}
      <div className="mb-6">
        <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-2xl p-4 border border-gray-100 dark:border-gray-700 shadow-sm flex justify-center">
          <TakwedLogoImg isDark={isDark} height={36} />

        </div>
      </div>

      {/* Steps - بدون خطوط جانبية نهائياً */}
      <div className="space-y-3 mb-6">
        {steps.map((step, index) => {
          const StepIcon = step.icon;
          const isActive = step.id === viewMode;
          const isCompleted = steps.findIndex(s => s.id === viewMode) > index;
          const stepNumber = index + 1;

          return (
            <div
              key={step.id}
              className={`group relative animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* بدون Connector Line نهائياً */}

              <div aria-current={isActive ? 'step' : undefined}
                className={`relative flex items-start gap-4 p-4 rounded-2xl transition-all ${
                  isActive
                    ? 'bg-sky-800 shadow-sm'
                    : isCompleted
                    ? 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30'
                    : 'bg-white dark:bg-gray-700'
                }`}
              >
                {/* Step Icon */}
                <div className={`relative flex-shrink-0`}>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : isCompleted
                        ? 'bg-takwed-green text-white'
                        : 'bg-gray-100 dark:bg-gray-600 text-gray-400 dark:text-gray-300'
                    }`}
                  >
                    {isCompleted ? (
                      <FaCheckCircle className="w-4 h-4" />
                    ) : (
                      <StepIcon className="w-4 h-4" />
                    )}
                  </div>
                  {/* NO pulse-glow overlay — it was hiding the icon */}
                </div>

                {/* Step Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3
                      className={`font-bold text-base ${
                        isActive ? 'text-white' : isCompleted ? 'text-takwed-green dark:text-green-400' : 'text-gray-700 dark:text-gray-200'
                      }`}
                    >
                      {step.label}
                    </h3>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-lg ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : isCompleted
                          ? 'bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-200'
                          : 'bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-300'
                      }`}
                    >
                      {stepNumber}
                    </span>
                  </div>
                  <p
                    className={`text-sm ${
                      isActive ? 'text-white/90' : isCompleted ? 'text-green-600 dark:text-green-300' : 'text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {onBackToSelection && (
        <button type="button" onClick={onBackToSelection} className="mb-4 rounded-xl border border-gray-300 px-3 py-2 text-sm font-semibold dark:border-gray-600">
          {t('steps.editSelection')}
        </button>
      )}

      {/* Stats Card */}
      {imageCount > 0 && (
        <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-600 animate-scale-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-takwed-gradient rounded-xl flex items-center justify-center">
              <FaImages className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold text-gray-800 dark:text-gray-100">{t('stats.imageStats')}</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-900/20 dark:to-transparent rounded-xl">
              <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">{t('stats.totalImages')}</span>
              <span className="text-2xl font-black gradient-text">{imageCount}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-transparent dark:from-green-900/20 dark:to-transparent rounded-xl">
              <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">{t('stats.selectedImages')}</span>
              <span className="text-2xl font-black text-takwed-green dark:text-green-400">{selectedCount}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs font-semibold text-gray-600 dark:text-gray-300 mb-2">
              <span>{t('stats.selectionRatio')}</span>
              <span>{Math.round((selectedCount / imageCount) * 100)}%</span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
              <div
                className="h-full bg-takwed-gradient transition-all duration-500"
                style={{ width: `${(selectedCount / imageCount) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center gap-2">
          <TakwedLogoImg icon height={22} />
        </div>
        <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">
          {t('app.tagline')}
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
