import { ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaCheckCircle, FaExclamationCircle, FaFolderOpen } from 'react-icons/fa';
import { ProcessResult } from '../../shared/types';
import { formatPercent, formatSize } from '../format';

function List({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-3 text-lg font-bold">{title}</h3>
      <ul className="max-h-72 space-y-2 overflow-auto">{children}</ul>
    </section>
  );
}

const row = 'flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 p-3 text-sm dark:bg-gray-700';
const button = 'rounded-lg border border-gray-300 px-4 py-2 font-semibold dark:border-gray-600';

export default function ResultsPanel({ result, onReset, onRetry }: { result: ProcessResult; onReset: () => void; onRetry: () => void }) {
  const { t, i18n } = useTranslation();
  const [openError, setOpenError] = useState(false);
  const [reportStatus, setReportStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const { stats } = result;
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const size = (bytes: number) => formatSize(bytes, locale);
  const short = stats.duration < 1000;
  const elapsed = new Intl.NumberFormat(locale, { style: 'unit', unit: short ? 'millisecond' : 'second', maximumFractionDigits: 1 })
    .format(short ? stats.duration : stats.duration / 1000);
  const title = result.cancelled ? 'cancelledTitle' : result.success ? 'successTitle'
    : stats.processedFiles > 0 || stats.skippedFiles > 0 ? 'partialTitle' : 'failedTitle';
  const StatusIcon = result.success ? FaCheckCircle : FaExclamationCircle;

  async function openOutput() {
    setOpenError(false);
    try {
      await window.electronAPI.openOutputFolder();
    } catch (error) {
      console.error(error);
      setOpenError(true);
    }
  }

  async function saveReport() {
    setReportStatus('saving');
    try {
      setReportStatus(await window.electronAPI.saveReport() ? 'saved' : 'idle');
    } catch (error) {
      console.error(error);
      setReportStatus('error');
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <section className={`rounded-2xl border p-5 ${result.success ? 'border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950' : 'border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950'}`}>
        <div className="flex items-center gap-3"><StatusIcon aria-hidden="true" className="text-xl" /><h2 className="text-2xl font-bold">{t(`results.${title}`)}</h2></div>
        <p className="mt-2 text-sm">{t('results.successDesc', { count: stats.processedFiles, duration: elapsed })}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" onClick={openOutput} className={`${button} inline-flex items-center gap-2`}><FaFolderOpen aria-hidden="true" />{t('results.openOutput')}</button>
          <bdi className="min-w-0 break-all text-sm">{result.outputFolder}</bdi>
        </div>
        {openError && <p role="alert" className="mt-2 text-red-700 dark:text-red-300">{t('results.openFailed')}</p>}
      </section>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {([
          ['processed', stats.processedFiles], ['skipped', stats.skippedFiles],
          ['errors', stats.errorFiles], ['duration', elapsed],
        ] as const).map(([label, value]) => (
          <div key={label} className="rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
            <dt className="text-sm text-gray-600 dark:text-gray-300">{t(`results.${label}`)}</dt>
            <dd className="mt-1 text-xl font-bold">{typeof value === 'number' ? new Intl.NumberFormat(locale).format(value) : value}</dd>
          </div>
        ))}
      </dl>

      {stats.processedFiles > 0 && (
        <section className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <h3 className="mb-3 text-lg font-bold">{t('results.compressionStats')}</h3>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div><dt>{t('results.originalSize')}</dt><dd><bdi>{size(stats.totalOriginalSize)}</bdi></dd></div>
            <div><dt>{t('results.newSize')}</dt><dd><bdi>{size(stats.totalNewSize)}</bdi></dd></div>
            <div><dt>{t(stats.totalSaved < 0 ? 'results.growth' : 'results.saved')}</dt><dd><bdi>{size(Math.abs(stats.totalSaved))} ({formatPercent(Math.abs(stats.compressionRatio), locale)})</bdi></dd></div>
          </dl>
        </section>
      )}

      {result.errors.length > 0 && (
        <List title={`${t('results.errors')} (${result.errors.length})`}>
          {result.errors.map(item => <li className={row} key={item.file}><bdi className="break-all font-bold">{item.file}</bdi><bdi className="break-all text-red-700 dark:text-red-300">{item.reason ? t(`results.reason.${item.reason}`) : item.error}</bdi></li>)}
        </List>
      )}
      {result.processed.length > 0 && (
        <List title={`${t('results.processedFiles')} (${result.processed.length})`}>
          {result.processed.map(file => (
            <li className={row} key={file.output}>
              <div className="min-w-0"><bdi className="block break-all font-bold">{file.original}</bdi><bdi className="block break-all">{file.output}</bdi></div>
              <bdi>{size(file.originalSize)} → {size(file.newSize)}</bdi>
              <bdi className={file.compressionRatio < 0 ? 'text-amber-800 dark:text-amber-300' : 'text-green-800 dark:text-green-300'}>{formatPercent(-file.compressionRatio, locale, true)}</bdi>
            </li>
          ))}
        </List>
      )}
      {result.skipped.length > 0 && (
        <List title={`${t('results.skippedFiles')} (${result.skipped.length})`}>
          {result.skipped.map(item => (
            <li className={row} key={item.file}><div className="min-w-0"><bdi className="block break-all font-bold">{item.file}</bdi>{item.output && <bdi className="block break-all">{item.output}</bdi>}</div><span>{t(`results.reason.${item.reason}`)}</span></li>
          ))}
          {stats.skippedCopySize > 0 && <li className="px-3 py-2 text-sm">{t('results.skippedSize')} <bdi>{size(stats.skippedCopySize)}</bdi></li>}
        </List>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onReset} className="rounded-lg bg-sky-800 px-4 py-2 font-bold text-white hover:bg-sky-900">{t('results.processAnother')}</button>
        {result.errors.length > 0 && <button type="button" onClick={onRetry} className={button}>{t('results.retry')}</button>}
        <button type="button" onClick={saveReport} disabled={reportStatus === 'saving'} className={`${button} disabled:opacity-50`}>{t('results.saveReport')}</button>
      </div>
      {reportStatus === 'saved' && <p role="status">{t('results.reportSaved')}</p>}
      {reportStatus === 'error' && <p role="alert" className="text-red-700 dark:text-red-300">{t('results.reportFailed')}</p>}
    </div>
  );
}
