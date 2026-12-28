import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Download, Search } from 'lucide-react';
import {
  DIVISIONS,
  exportRecordsToCsv,
  formatIcLabel,
  getStatusTextClass,
  type DivisionCode,
  type RecordStatus,
  type ResearchRecord,
} from '../data/libraryData';

type SortKey = 'date' | 'ic' | 'title';

interface TrackerTableViewProps {
  records: ResearchRecord[];
  onSelectRecord: (record: ResearchRecord) => void;
}

export function TrackerTableView({
  records,
  onSelectRecord,
}: TrackerTableViewProps) {
  const [query, setQuery] = useState('');
  const [divisionFilter, setDivisionFilter] = useState<'' | DivisionCode>('');
  const [statusFilter, setStatusFilter] = useState<'' | RecordStatus>('');
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortAsc, setSortAsc] = useState(false);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'title');
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records
      .filter((r) => {
        if (divisionFilter && !r.divisions.includes(divisionFilter)) return false;
        if (statusFilter && r.status !== statusFilter) return false;
        if (!q) return true;
        const hay = [
          r.dateReceived,
          r.icNumber,
          r.routeDescription,
          r.institution,
          r.title,
          r.actionTaken,
          r.fileName,
          ...r.researchers,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        const dir = sortAsc ? 1 : -1;
        if (sortKey === 'title') return dir * a.title.localeCompare(b.title);
        if (sortKey === 'ic') return dir * a.icNumber.localeCompare(b.icNumber);
        return (
          dir *
          (a.isoDate.localeCompare(b.isoDate) ||
            a.icNumber.localeCompare(b.icNumber))
        );
      });
  }, [divisionFilter, query, records, sortAsc, sortKey, statusFilter]);

  const SortIndicator = ({ active }: { active: boolean }) => {
    if (!active) return null;
    return sortAsc ? (
      <ArrowUp className="inline h-3.5 w-3.5" />
    ) : (
      <ArrowDown className="inline h-3.5 w-3.5" />
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E6EC] pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">
            Official Log &middot; Research Tracker
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F2A43] sm:text-3xl">
            Incoming Research Request Tracker
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
            Structured register of research requests, IC numbers, division endorsements,
            and logged filenames. Click any row for full record details.
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportRecordsToCsv(filtered)}
          disabled={filtered.length === 0}
          className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded border border-[#CBD2DC] bg-white px-4 py-2 text-sm font-medium text-[#0F2A43] transition-colors hover:bg-[#F1F4F8] disabled:opacity-50 sm:self-auto"
        >
          <Download className="h-4 w-4" />
          Export CSV ({filtered.length})
        </button>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by IC number, researcher, institution, action, or filename"
            aria-label="Filter tracker table"
            className="w-full rounded border border-[#CBD2DC] bg-white py-2 pl-9 pr-3 text-sm text-[#0F2A43] placeholder:text-[#94A3B8]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={divisionFilter}
            onChange={(e) => setDivisionFilter(e.target.value as '' | DivisionCode)}
            aria-label="Filter tracker by division"
            className="rounded border border-[#CBD2DC] bg-white px-3 py-2 text-sm text-[#0F2A43]"
          >
            <option value="">All divisions</option>
            {DIVISIONS.map((d) => (
              <option key={d.code} value={d.code}>
                {d.code} — {d.shortName}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as '' | RecordStatus)}
            aria-label="Filter tracker by status"
            className="rounded border border-[#CBD2DC] bg-white px-3 py-2 text-sm text-[#0F2A43]"
          >
            <option value="">All actions</option>
            <option value="Endorsed">Endorsed</option>
            <option value="Validation">Validation</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto rounded border border-[#E2E6EC] bg-white">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E2E6EC] bg-[#F8F9FB] text-xs font-medium uppercase tracking-wider text-[#475569]">
              <th className="px-4 py-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => toggleSort('date')}
                  className="inline-flex items-center gap-1 hover:text-[#0F2A43]"
                >
                  Date Received
                  <SortIndicator active={sortKey === 'date'} />
                </button>
              </th>
              <th className="px-4 py-3 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => toggleSort('ic')}
                  className="inline-flex items-center gap-1 hover:text-[#0F2A43]"
                >
                  IC No.
                  <SortIndicator active={sortKey === 'ic'} />
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggleSort('title')}
                  className="inline-flex items-center gap-1 hover:text-[#0F2A43]"
                >
                  Research Title &amp; Route
                  <SortIndicator active={sortKey === 'title'} />
                </button>
              </th>
              <th className="px-4 py-3">Researcher(s)</th>
              <th className="px-4 py-3">Institution</th>
              <th className="px-4 py-3 whitespace-nowrap">CDRRMD Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E6EC]">
            {filtered.map((record) => (
              <tr
                key={record.id}
                onClick={() => onSelectRecord(record)}
                className="cursor-pointer transition-colors hover:bg-[#F8F9FB]"
              >
                <td className="px-4 py-3.5 align-top font-mono text-xs whitespace-nowrap text-[#475569] tabular-nums">
                  {record.dateReceived}
                </td>
                <td className="px-4 py-3.5 align-top font-mono text-xs font-medium whitespace-nowrap text-[#0F2A43] tabular-nums">
                  {formatIcLabel(record.icNumber)}
                </td>
                <td className="max-w-sm px-4 py-3.5 align-top">
                  <p className="font-medium text-[#0F2A43]">{record.title}</p>
                  {!record.fileName && (
                    <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
                      File pending upload
                    </p>
                  )}
                </td>
                <td className="px-4 py-3.5 align-top text-xs text-[#334155]">
                  {record.researchers.join(', ')}
                </td>
                <td className="px-4 py-3.5 align-top text-xs text-[#475569]">
                  {record.institutionShort}
                </td>
                <td className="px-4 py-3.5 align-top text-xs font-medium">
                  <span className={getStatusTextClass(record.status)}>
                    {record.actionTaken}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#64748B]">
                  No tracker entries match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
