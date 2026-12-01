import { FaFolder, FaFolderOpen, FaCheckCircle, FaBolt } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

interface FolderSelectorProps {
  selectedFolder: string;
  onBrowse: () => void;
  busy: boolean;
  compact: boolean;
}

const FolderSelector = ({ selectedFolder, onBrowse, busy, compact }: FolderSelectorProps) => {
  const { t } = useTranslation();

  if (compact) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-gray-500 dark:text-gray-300">{t('folderSelector.selectedFolder')}</p>
          <bdi className="block truncate text-sm" title={selectedFolder}>{selectedFolder}</bdi>
        </div>
        <button type="button" onClick={onBrowse} disabled={busy} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-bold dark:border-gray-600 disabled:opacity-50">
          {t('folderSelector.changeFolder')}
        </button>
      </div>
    );
  }

  const features = [
    { icon: FaCheckCircle, title: t('folderSelector.multiFormat'), description: t('folderSelector.multiFormatDesc') },
    { icon: FaBolt, title: t('folderSelector.fastProcessing'), description: t('folderSelector.fastProcessingDesc') },
  ];

  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up">
      <div className="relative group">
        <div className="absolute -inset-1 bg-takwed-gradient rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
        <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10 border border-gray-100 dark:border-gray-700">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-takwed-gradient rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-takwed-gradient rounded-3xl flex items-center justify-center shadow-takwed-lg animate-float">
                <FaFolderOpen className="text-5xl text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-black gradient-text mb-3">{t('folderSelector.title')}</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">{t('folderSelector.description')}</p>
          </div>

          {/* Browse Button */}
          <button onClick={onBrowse} disabled={busy} className="w-full group relative overflow-hidden rounded-2xl disabled:opacity-60">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 to-sky-900 transition-all duration-300 group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
            <div className="relative flex items-center justify-center gap-4 py-6 px-8">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <FaFolder className="text-3xl text-white" />
              </div>
              <div className="text-start">
                <span className="block text-white font-black text-2xl">{t('folderSelector.browse')}</span>
                <span className="block text-white/80 text-sm font-semibold">{t('folderSelector.browseDesc')}</span>
              </div>
            </div>
          </button>

          {/* Selected Folder */}
          {selectedFolder && (
            <div className="mt-6 animate-scale-in">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl p-5 border-2 border-green-200 dark:border-green-800">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-takwed-gradient rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaCheckCircle className="text-2xl text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-takwed-green mb-2">{t('folderSelector.selectedFolder')}</p>
                    <bdi className="block text-gray-700 dark:text-gray-200 font-semibold break-all bg-white dark:bg-gray-700 px-4 py-3 rounded-xl shadow-sm">
                      {selectedFolder}
                    </bdi>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-2 gap-6 mt-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="group relative animate-fade-in-up" style={{ animationDelay: `${(index + 2) * 100}ms` }}>
              <div className="absolute -inset-0.5 bg-takwed-gradient rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 group-hover:border-transparent transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-takwed-green/10 to-takwed-blue/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="text-2xl text-takwed-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg mb-1">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{feature.description}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FolderSelector;
