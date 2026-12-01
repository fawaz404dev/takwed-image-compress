import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaRocket } from 'react-icons/fa';
import TitleBar from './components/TitleBar';
import Sidebar from './components/Sidebar';
import FolderSelector from './components/FolderSelector';
import ImageGrid from './components/ImageGrid';
import ProcessingPanel from './components/ProcessingPanel';
import ResultsPanel from './components/ResultsPanel';
import SettingsPage from './components/SettingsPage';
import AboutPage from './components/AboutPage';
import { ImageFile, ProcessResult } from '../shared/types';

type Step = 'setup' | 'processing' | 'results';

export default function App() {
  const { t } = useTranslation();
  const [step, setStep] = useState<Step>('setup');
  const [utility, setUtility] = useState<'settings' | 'about' | null>(null);
  const [selectedFolder, setSelectedFolder] = useState('');
  const [imageFiles, setImageFiles] = useState<ImageFile[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [processResult, setProcessResult] = useState<ProcessResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [browseStatus, setBrowseStatus] = useState<'idle' | 'choosing' | 'scanning' | 'error'>('idle');
  const [runConfigured, setRunConfigured] = useState(false);
  const browsing = useRef(false);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    main.current?.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [step, utility]);

  async function browse() {
    if (browsing.current) return;
    browsing.current = true;
    setBrowseStatus('choosing');
    try {
      const folder = await window.electronAPI.selectFolder();
      if (!folder) {
        setBrowseStatus('idle');
        return;
      }
      setSelectedFolder(folder);
      setImageFiles([]);
      setSelectedFiles([]);
      setProcessResult(null);
      setRunConfigured(false);
      setBrowseStatus('scanning');
      const files = await window.electronAPI.scanFolder(folder);
      setImageFiles(files);
      setSelectedFiles(files.map(file => file.name));
      setBrowseStatus('idle');
    } catch (error) {
      console.error(error);
      setBrowseStatus('error');
    } finally {
      browsing.current = false;
    }
  }

  function openProcessing() {
    if (!selectedFiles.length || browsing.current) return;
    setRunConfigured(true);
    setStep('processing');
  }

  function reset() {
    setStep('setup');
    setSelectedFolder('');
    setImageFiles([]);
    setSelectedFiles([]);
    setProcessResult(null);
    setBrowseStatus('idle');
    setRunConfigured(false);
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <TitleBar busy={isProcessing} onOpenSettings={() => setUtility('settings')} onOpenAbout={() => setUtility('about')} />
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {!utility && (
          <Sidebar viewMode={step} imageCount={imageFiles.length} selectedCount={selectedFiles.length}
            onBackToSelection={!isProcessing && step !== 'setup' ? () => setStep('setup') : undefined} />
        )}
        <main ref={main} tabIndex={-1} className="flex-1 min-w-0 overflow-auto focus:outline-none">
          {utility === 'settings' && <SettingsPage onClose={() => setUtility(null)} />}
          {utility === 'about' && <AboutPage onClose={() => setUtility(null)} />}

          {!utility && step === 'setup' && (
            <div className="p-4 lg:p-8 max-w-7xl mx-auto">
              <FolderSelector selectedFolder={selectedFolder} onBrowse={browse} compact={!!selectedFolder}
                busy={browseStatus === 'choosing' || browseStatus === 'scanning'} />
              {browseStatus === 'scanning' && <p role="status" className="mt-4 rounded-xl bg-white p-4 dark:bg-gray-800">{t('folderSelector.scanning')}</p>}
              {browseStatus === 'error' && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-red-800 dark:bg-red-950 dark:text-red-200">{t('folderSelector.scanFailed')}</p>}
              {selectedFolder && browseStatus === 'idle' && imageFiles.length === 0 && (
                <p role="status" className="mt-4 rounded-xl bg-white p-4 dark:bg-gray-800">{t('folderSelector.empty')}</p>
              )}
              {imageFiles.length > 0 && (
                <>
                  <div className="sticky top-0 z-10 py-3 bg-gray-50/95 dark:bg-gray-900/95 flex justify-end">
                    <button type="button" onClick={openProcessing} disabled={!selectedFiles.length || browseStatus !== 'idle'}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-800 px-5 py-3 font-bold text-white hover:bg-sky-900 disabled:opacity-50">
                      <FaRocket aria-hidden="true" />
                      {t('processing.startProcessing')} ({selectedFiles.length})
                    </button>
                  </div>
                  <ImageGrid files={imageFiles} selectedFiles={selectedFiles} onSelectionChange={setSelectedFiles} />
                </>
              )}
            </div>
          )}

          {runConfigured && (
            <div hidden={!!utility || step !== 'processing'} className="p-4 lg:p-8 max-w-7xl mx-auto">
              <ProcessingPanel inputFolder={selectedFolder} files={selectedFiles} onBack={() => setStep('setup')}
                onComplete={(result) => { setProcessResult(result); setStep('results'); }}
                isProcessing={isProcessing} setIsProcessing={setIsProcessing} />
            </div>
          )}

          {!utility && step === 'results' && processResult && (
            <div className="p-4 lg:p-8 max-w-7xl mx-auto">
              <ResultsPanel result={processResult} onReset={reset} onRetry={() => {
                setSelectedFiles(processResult.errors.map(error => error.file));
                setStep('processing');
              }} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
