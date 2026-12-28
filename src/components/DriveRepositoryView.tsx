import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  FileText,
  LayoutGrid,
  List,
  RefreshCw,
  Search,
} from 'lucide-react';
import {
  EXTERNAL_LINKS,
  formatIcLabel,
  type ResearchRecord,
} from '../data/libraryData';

interface DriveRepositoryViewProps {
  records: ResearchRecord[];
  onSelectRecord: (record: ResearchRecord) => void;
}

export function DriveRepositoryView({
  records,
  onSelectRecord,
}: DriveRepositoryViewProps) {
  const [driveLayout, setDriveLayout] = useState<'list' | 'grid'>('list');
  const [frameKey, setFrameKey] = useState(0);
  const [fileQuery, setFileQuery] = useState('');

  const embedUrl =
    driveLayout === 'list'
      ? EXTERNAL_LINKS.DRIVE_EMBED_LIST_URL
      : EXTERNAL_LINKS.DRIVE_EMBED_GRID_URL;

  const indexedFiles = useMemo(() => {
    const q = fileQuery.trim().toLowerCase();
    return records.filter((r) => {
      if (!q) return true;
      return [r.fileName, r.icNumber, r.title, ...r.researchers]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [fileQuery, records]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E6EC] pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">
            Shared Folder &middot; Google Drive
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F2A43] sm:text-3xl">
            Department Document Repository
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
            Direct view of the CDRRMD Google Drive folder alongside a searchable index
            of filenames recorded in the research tracker.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded border border-[#CBD2DC] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setDriveLayout('list')}
              aria-pressed={driveLayout === 'list'}
              className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                driveLayout === 'list'
                  ? 'bg-[#0F2A43] text-white'
                  : 'text-[#475569] hover:text-[#0F2A43]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>
            <button
              type="button"
              onClick={() => setDriveLayout('grid')}
              aria-pressed={driveLayout === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                driveLayout === 'grid'
                  ? 'bg-[#0F2A43] text-white'
                  : 'text-[#475569] hover:text-[#0F2A43]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFrameKey((k) => k + 1)}
            aria-label="Reload Google Drive preview"
            className="inline-flex items-center gap-1.5 rounded border border-[#CBD2DC] bg-white px-3 py-2 text-xs font-medium text-[#0F2A43] hover:bg-[#F1F4F8]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>

          <a
            href={EXTERNAL_LINKS.DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded bg-[#0F2A43] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E4F8A]"
          >
            Open in Google Drive
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Live embedded Google Drive folder view */}
      <div className="mt-6 overflow-hidden rounded border border-[#E2E6EC] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6EC] bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#475569]">
          <span className="font-mono">
            Folder ID: {EXTERNAL_LINKS.DRIVE_FOLDER_ID}
          </span>
          <span>
            If the preview stays blank or requests sign-in,{' '}
            <a
              href={EXTERNAL_LINKS.DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1E4F8A] underline"
            >
              open the folder directly in Google Drive
            </a>
            .
          </span>
        </div>

        <iframe
          key={`${driveLayout}-${frameKey}`}
          src={embedUrl}
          title="CDRRMD Research Library Google Drive Repository"
          className="h-[460px] w-full border-0 bg-white"
          loading="lazy"
        />
      </div>

      {/* Indexed filenames from tracker CSV */}
      <div className="mt-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#0F2A43]">
              Tracker File Index
            </h3>
            <p className="mt-0.5 text-sm text-[#475569]">
              Exact document references logged in the department research tracker.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={fileQuery}
              onChange={(e) => setFileQuery(e.target.value)}
              placeholder="Search filenames or IC numbers"
              aria-label="Search tracker file index"
              className="w-full rounded border border-[#CBD2DC] bg-white py-2 pl-9 pr-3 text-sm text-[#0F2A43] placeholder:text-[#94A3B8]"
            />
          </div>
        </div>

        <div className="mt-4 divide-y divide-[#E2E6EC] rounded border border-[#E2E6EC] bg-white">
          {indexedFiles.map((record) => (
            <button
              key={record.id}
              type="button"
              onClick={() => onSelectRecord(record)}
              className="flex w-full flex-col justify-between gap-2 px-4 py-3.5 text-left transition-colors hover:bg-[#F8F9FB] sm:flex-row sm:items-center sm:gap-4"
            >
              <div className="flex min-w-0 items-start gap-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" />
                <div className="min-w-0">
                  <p className="break-all font-mono text-xs font-medium text-[#0F2A43]">
                    {record.fileName || 'No filename recorded yet'}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#64748B]">
                    {record.researchers.join(', ')} &middot; {record.institutionShort}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-4 pl-7 font-mono text-xs text-[#64748B] tabular-nums sm:pl-0">
                <span>{formatIcLabel(record.icNumber)}</span>
                <span>{record.dateReceived}</span>
              </div>
            </button>
          ))}
          {indexedFiles.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-[#64748B]">
              No logged files match your search.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
