import { useEffect, useRef, useState } from 'react';
import { FaCheckCircle, FaImage } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { ImageFile } from '../../shared/types';
import { formatSize } from '../format';

const pageSize = 60;

interface ImageGridProps {
  files: ImageFile[];
  selectedFiles: string[];
  onSelectionChange: (selected: string[]) => void;
}

function Thumbnail({ file }: { file: ImageFile }) {
  const { t } = useTranslation();
  const frame = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string | null>();

  useEffect(() => {
    if (!frame.current) return;
    let mounted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void window.electronAPI.readThumbnail(file.path).then((thumbnail) => {
        if (mounted) setSrc(thumbnail);
      }).catch(() => { if (mounted) setSrc(null); });
    }, { rootMargin: '120px' });
    observer.observe(frame.current);
    return () => { mounted = false; observer.disconnect(); };
  }, [file.path]);

  return (
    <div ref={frame} className="flex h-28 items-center justify-center bg-gray-100 dark:bg-gray-700">
      {src ? (
        <img src={src} alt="" className="h-full w-full object-contain" onError={() => setSrc(null)} />
      ) : src === null ? (
        <span className="flex flex-col items-center gap-1 text-xs text-gray-600 dark:text-gray-300">
          <FaImage className="text-xl" aria-hidden="true" />{t('imageGrid.previewUnavailable')}
        </span>
      ) : <span className="h-5 w-5 animate-spin rounded-full border-2 border-sky-700 border-t-transparent dark:border-sky-300 dark:border-t-transparent" aria-hidden="true" />}
    </div>
  );
}

export default function ImageGrid({ files, selectedFiles, onSelectionChange }: ImageGridProps) {
  const { t, i18n } = useTranslation();
  const [page, setPage] = useState(0);
  const selected = new Set(selectedFiles);
  const allSelected = selected.size === files.length;
  const pageCount = Math.ceil(files.length / pageSize);
  const visibleFiles = files.slice(page * pageSize, (page + 1) * pageSize);

  function toggle(name: string) {
    if (selected.has(name)) selected.delete(name);
    else selected.add(name);
    onSelectionChange(Array.from(selected));
  }

  return (
    <section aria-labelledby="images-heading" className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 lg:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="images-heading" className="text-xl font-bold">{t('imageGrid.discovered')} ({files.length})</h2>
        <button type="button" onClick={() => onSelectionChange(allSelected ? [] : files.map(file => file.name))}
          className="rounded-xl border border-gray-300 px-3 py-2 font-semibold dark:border-gray-600">
          {t(allSelected ? 'imageGrid.unselectAll' : 'imageGrid.selectAll')}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {visibleFiles.map(file => {
          const checked = selected.has(file.name);
          return (
            <label key={file.path} className={`relative min-w-0 cursor-pointer overflow-hidden rounded-xl border-2 focus-within:ring-2 focus-within:ring-sky-600 ${checked ? 'border-sky-700' : 'border-gray-200 dark:border-gray-600'}`}>
              <input type="checkbox" aria-label={file.name} checked={checked} onChange={() => toggle(file.name)} className="sr-only" />
              <Thumbnail file={file} />
              {checked && <FaCheckCircle className="absolute end-2 top-2 rounded-full bg-white text-xl text-sky-800" aria-hidden="true" />}
              <div className="p-3">
                <div className="truncate text-sm font-semibold text-gray-800 dark:text-gray-100" title={file.name}><bdi>{file.name}</bdi></div>
                <div className="mt-1 flex items-center justify-between gap-1 text-xs text-gray-600 dark:text-gray-300">
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 font-semibold uppercase dark:bg-gray-700">{file.format}</span>
                  <bdi>{formatSize(file.size, i18n.language)}</bdi>
                </div>
              </div>
            </label>
          );
        })}
      </div>
      {pageCount > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button type="button" onClick={() => setPage(page - 1)} disabled={!page} className="rounded-lg border px-3 py-2 disabled:opacity-40">{t('imageGrid.previous')}</button>
          <span role="status" className="text-sm">{t('imageGrid.page', { page: page + 1, total: pageCount })}</span>
          <button type="button" onClick={() => setPage(page + 1)} disabled={page >= pageCount - 1} className="rounded-lg border px-3 py-2 disabled:opacity-40">{t('imageGrid.next')}</button>
        </div>
      )}
    </section>
  );
}
