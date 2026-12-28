import { ArrowUpRight, FolderOpen, FileText } from 'lucide-react';
import {
  EXTERNAL_LINKS,
  type AppView,
  type ResearchRecord,
} from '../data/libraryData';

interface HeroOverviewProps {
  records: ResearchRecord[];
  onNavigate: (view: AppView) => void;
}

export function HeroOverview({ records, onNavigate }: HeroOverviewProps) {
  const totalRecords = records.length;
  const endorsedCount = records.filter((r) => r.status === 'Endorsed').length;
  const validationCount = records.filter((r) => r.status === 'Validation').length;
  const uniqueInstitutions = new Set(records.map((r) => r.institutionShort)).size;

  return (
    <section className="border-b border-[#E2E6EC] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#64748B]">
              City Government of Butuan &middot; CDRRMD
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#0F2A43] sm:text-4xl">
              Butuan City Disaster Risk Reduction and Management Department Research Library
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
              Browse academic research requests and endorsements across department
              divisions, access shared files in the Google Drive repository, or file a
              new submission online.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('submit')}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded bg-[#0F2A43] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E4F8A]"
            >
              <FileText className="h-4 w-4" />
              Open Submission Form
            </button>
            <button
              type="button"
              onClick={() => onNavigate('documents')}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded border border-[#CBD2DC] bg-white px-4 py-2.5 text-sm font-medium text-[#0F2A43] transition-colors hover:bg-[#F1F4F8]"
            >
              <FolderOpen className="h-4 w-4" />
              Browse Drive Folder
            </button>
            <a
              href={EXTERNAL_LINKS.DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-2 text-sm font-medium text-[#1E4F8A] hover:underline"
            >
              External Drive
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-[#E2E6EC] pt-6 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
              Logged Requests
            </dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#0F2A43] tabular-nums">
              {totalRecords}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
              Endorsed to Divisions
            </dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#0F2A43] tabular-nums">
              {endorsedCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
              Validation Records
            </dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#0F2A43] tabular-nums">
              {validationCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
              Partner Institutions
            </dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-[#0F2A43] tabular-nums">
              {uniqueInstitutions}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
