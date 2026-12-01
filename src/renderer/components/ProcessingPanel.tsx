import { FormEvent, ReactNode, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaFolder, FaRocket, FaSpinner } from 'react-icons/fa';
import { ProcessOptions, ProcessProgress, ProcessResult, validRenamePrefix } from '../../shared/types';
import { formatPercent } from '../format';

interface Props {
  inputFolder: string;
  files: string[];
  onBack: () => void;
  onComplete: (result: ProcessResult) => void;
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
}

const formats = ['jpg', 'png', 'webp', 'avif'] as const;
const names = { keep: 'keepOriginal', uuid: 'uuid', prefix: 'prefix', date: 'date' } as const;
const operations = { compress: 'compressOnly', convert: 'convertOnly', both: 'both' } as const;
const field = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700';
const outline = 'rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold dark:border-gray-600';

function Option({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick}
      className={`rounded-xl border-2 p-3 text-start ${active ? 'border-sky-700 bg-sky-50 dark:border-sky-400 dark:bg-sky-950' : 'border-gray-200 hover:border-gray-400 dark:border-gray-600'}`}>
      {children}
    </button>
  );
}

export default function ProcessingPanel({ inputFolder, files, onBack, onComplete, isProcessing, setIsProcessing }: Props) {
  const { t, i18n } = useTranslation();
  const [operation, setOperation] = useState<ProcessOptions['operation']>('both');
  const [outputFormat, setOutputFormat] = useState<NonNullable<ProcessOptions['outputFormat']>>('webp');
  const [quality, setQuality] = useState(80);
  const [renamePattern, setRenamePattern] = useState<NonNullable<ProcessOptions['renamePattern']>>('keep');
  const [renamePrefix, setRenamePrefix] = useState('image');
  const [outputFolder, setOutputFolder] = useState(inputFolder);
  const [createSubfolders, setCreateSubfolders] = useState(true);
  const [removeExif, setRemoveExif] = useState(false);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [progress, setProgress] = useState<ProcessProgress>();
  const [error, setError] = useState('');
  const [cancelling, setCancelling] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const running = useRef(false);
  const badPrefix = renamePattern === 'prefix' && !validRenamePrefix(renamePrefix);
  const percent = progress ? (progress.completed / progress.total) * 100 : 0;

  async function selectOutput() {
    setChoosing(true);
    setError('');
    try {
      const folder = await window.electronAPI.selectOutputFolder();
      if (folder) setOutputFolder(folder);
    } catch (cause) {
      console.error(cause);
      setError('processing.outputFailed');
    } finally {
      setChoosing(false);
    }
  }

  async function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (running.current || choosing || badPrefix || files.length === 0) return;
    running.current = true;
    setError('');
    setProgress(undefined);
    setCancelling(false);
    setIsProcessing(true);
    const unsubscribe = window.electronAPI.onProcessProgress(setProgress);
    try {
      const resize = width || height ? { width: width ? Number(width) : undefined, height: height ? Number(height) : undefined } : undefined;
      const result = await window.electronAPI.processImages({
        inputFolder, outputFolder, files, operation, outputFormat: operation === 'compress' ? undefined : outputFormat,
        quality: operation === 'convert' ? undefined : quality, renamePattern,
        renamePrefix: renamePattern === 'prefix' ? renamePrefix : undefined, removeExif, createSubfolders, resize,
      });
      onComplete(result);
    } catch (cause) {
      console.error(cause);
      setError('processing.batchFailed');
    } finally {
      unsubscribe();
      running.current = false;
      setIsProcessing(false);
    }
  }

  async function cancel() {
    setCancelling(true);
    try {
      await window.electronAPI.cancelProcessing();
    } catch (cause) {
      console.error(cause);
      setError('processing.cancelFailed');
      setCancelling(false);
    }
  }

  if (isProcessing) {
    return (
      <section aria-labelledby="progress-heading" className="mx-auto max-w-2xl space-y-4 rounded-2xl bg-white p-8 text-center dark:bg-gray-800">
        <FaSpinner className="mx-auto animate-spin text-3xl text-sky-700 dark:text-sky-300" aria-hidden="true" />
        <h2 id="progress-heading" className="text-2xl font-bold">{t('processing.processing')}</h2>
        <progress aria-labelledby="progress-heading" value={progress?.completed ?? 0} max={files.length || 1} className="h-3 w-full accent-sky-700" />
        <p role="status">{formatPercent(percent, i18n.language)} · {t('processing.progressCount', { done: progress?.completed ?? 0, total: files.length })}</p>
        {progress?.file && <bdi className="block break-all text-sm">{progress.file}</bdi>}
        {error && <p role="alert" className="text-red-700 dark:text-red-300">{t(error)}</p>}
        <button type="button" onClick={cancel} disabled={cancelling} className={`${outline} disabled:opacity-50`}>
          {t(cancelling ? 'processing.cancelling' : 'processing.cancelBatch')}
        </button>
      </section>
    );
  }

  return (
    <form onSubmit={start} className="mx-auto max-w-4xl space-y-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">{t('processing.title')}</h2>
        <button type="button" onClick={onBack} className={outline}>{t('steps.editSelection')}</button>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-bold">{t('processing.operationType')}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(operations) as Array<keyof typeof operations>).map(op => (
            <Option key={op} active={operation === op} onClick={() => setOperation(op)}>
              <span className="block font-semibold">{t(`processing.${operations[op]}`)}</span>
              <span className="text-xs text-gray-600 dark:text-gray-300">{t(`processing.${operations[op]}Desc`)}</span>
            </Option>
          ))}
        </div>
      </fieldset>

      {operation !== 'compress' && (
        <fieldset>
          <legend className="mb-2 text-sm font-bold">{t('processing.outputFormat')}</legend>
          <div className="grid grid-cols-4 gap-2">
            {formats.map(format => <Option key={format} active={outputFormat === format} onClick={() => setOutputFormat(format)}><span className="block text-center font-bold uppercase">{format}</span></Option>)}
          </div>
          {outputFormat === 'jpg' && <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{t('processing.jpgBackground')}</p>}
        </fieldset>
      )}

      {operation !== 'convert' && (operation === 'compress' || outputFormat !== 'png') && (
        <div>
          <label htmlFor="quality" className="mb-2 block text-sm font-bold">{t('processing.quality')} · {formatPercent(quality, i18n.language)}</label>
          <input id="quality" type="range" min="10" max="100" step="5" value={quality}
            onChange={event => setQuality(Number(event.target.value))} className="w-full accent-sky-700" />
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-300">
            <span>{t('processing.smallerSize')}</span><span>{t('processing.higherQuality')}</span>
          </div>
        </div>
      )}
      {(operation === 'compress' || outputFormat === 'png') && <p className="text-sm text-gray-600 dark:text-gray-300">{t('processing.losslessPng')}</p>}

      <fieldset>
        <legend className="mb-2 text-sm font-bold">{t('processing.renamePattern')}</legend>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(names) as Array<keyof typeof names>).map(pattern => (
            <Option key={pattern} active={renamePattern === pattern} onClick={() => setRenamePattern(pattern)}>{t(`processing.${names[pattern]}`)}</Option>
          ))}
        </div>
        {renamePattern === 'prefix' && (
          <div className="mt-2">
            <label htmlFor="rename-prefix" className="mb-1 block text-sm">{t('processing.prefixLabel')}</label>
            <input id="rename-prefix" dir="auto" className={field} maxLength={80} value={renamePrefix} onChange={event => setRenamePrefix(event.target.value)} aria-invalid={badPrefix} />
            {badPrefix && <p role="alert" className="mt-1 text-sm text-red-700 dark:text-red-300">{t('processing.invalidPrefix')}</p>}
          </div>
        )}
      </fieldset>

      <details className="rounded-xl border border-gray-200 p-3 dark:border-gray-600" open={width || height ? true : undefined}>
        <summary className="cursor-pointer text-sm font-bold">{t('processing.resize')}</summary>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{t('processing.resizeHint')}</p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <label className="text-sm">{t('processing.width')}<input aria-label={t('processing.width')} className={field} type="number" min="1" max="32000" value={width} onChange={event => setWidth(event.target.value)} /></label>
          <label className="text-sm">{t('processing.height')}<input aria-label={t('processing.height')} className={field} type="number" min="1" max="32000" value={height} onChange={event => setHeight(event.target.value)} /></label>
        </div>
      </details>

      <div>
        <label htmlFor="output-folder" className="mb-2 block text-sm font-bold">{t('processing.outputFolder')}</label>
        <div className="flex gap-2">
          <input id="output-folder" dir="auto" className={`${field} min-w-0`} type="text" value={outputFolder} readOnly />
          <button type="button" onClick={selectOutput} disabled={choosing} className={`${outline} disabled:opacity-50`} aria-label={t('processing.chooseOutput')} title={t('processing.chooseOutput')}><FaFolder aria-hidden="true" /></button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={createSubfolders} onChange={event => setCreateSubfolders(event.target.checked)} className="size-4 accent-sky-700" />{t('processing.createSubfolders')}</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={removeExif} onChange={event => setRemoveExif(event.target.checked)} className="size-4 accent-sky-700" />{t('processing.removeExif')}</label>
      </div>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800 dark:bg-red-950 dark:text-red-200">{t(error)}</p>}
      <button type="submit" disabled={badPrefix || choosing || files.length === 0} className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-800 px-4 py-3 font-bold text-white hover:bg-sky-900 disabled:opacity-50">
        <FaRocket aria-hidden="true" />{t('processing.startNow')} ({files.length})
      </button>
    </form>
  );
}
