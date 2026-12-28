import { ArrowRight, ArrowUpRight, FolderOpen, FileText } from 'lucide-react';
import {
  DIVISIONS,
  EXTERNAL_LINKS,
  type AppView,
  type DivisionCode,
  type ResearchRecord,
} from '../data/libraryData';

interface GuideViewProps {
  records: ResearchRecord[];
  onBrowseDivision: (code: DivisionCode) => void;
  onNavigate: (view: AppView) => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Submit your data request or inquiry',
    description:
      'Complete the online Jotform with your researcher details, academic institution, thesis or study title, and specific CDRRMD data requirements.',
  },
  {
    number: '02',
    title: 'Track endorsement and IC reference',
    description:
      'Incoming requests receive an IC reference number and are routed to the relevant division (Hazards Monitoring, Planning & Data Management, Disaster Preparedness, or Response Operations).',
  },
  {
    number: '03',
    title: 'Access shared files & contribute completed work',
    description:
      'Reference documents are archived in the shared Google Drive folder. Once your research is complete, share your finalized study with the department for review and inclusion.',
  },
];

export function GuideView({
  records,
  onBrowseDivision,
  onNavigate,
}: GuideViewProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-[#E2E6EC] pb-5">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#64748B]">
          Contributor &amp; Researcher Guide
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F2A43] sm:text-3xl">
          How to Request Data and Contribute Research
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
          A three-step overview of how the Butuan City CDRRMD processes academic data
          requests, instrument validations, and published research submissions.
        </p>
      </div>

      {/* 3 steps */}
      <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {STEPS.map((step) => (
          <li
            key={step.number}
            className="flex flex-col border-t border-[#0F2A43] pt-4"
          >
            <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
              {step.number}
            </span>
            <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#0F2A43]">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      {/* Quick portals */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between rounded border border-[#E2E6EC] bg-white p-5">
          <div>
            <FileText className="h-5 w-5 text-[#0F2A43]" />
            <h3 className="mt-3 font-serif text-lg font-semibold text-[#0F2A43]">
              Online Submission Form
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              File a request or research submission using the department Jotform.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('submit')}
              className="rounded bg-[#0F2A43] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E4F8A]"
            >
              Open Embedded Form
            </button>
            <a
              href={EXTERNAL_LINKS.JOTFORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1E4F8A] hover:underline"
            >
              Open Jotform
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded border border-[#E2E6EC] bg-white p-5">
          <div>
            <FolderOpen className="h-5 w-5 text-[#0F2A43]" />
            <h3 className="mt-3 font-serif text-lg font-semibold text-[#0F2A43]">
              Google Drive Repository
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              Browse archived files, scanned request letters, and shared references.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('documents')}
              className="rounded border border-[#CBD2DC] bg-white px-3.5 py-2 text-xs font-medium text-[#0F2A43] hover:bg-[#F1F4F8]"
            >
              View Repository
            </button>
            <a
              href={EXTERNAL_LINKS.DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1E4F8A] hover:underline"
            >
              Open Drive Folder
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Divisions Directory */}
      <div className="mt-12">
        <h3 className="font-serif text-xl font-semibold text-[#0F2A43]">
          CDRRMD Divisions
        </h3>
        <p className="mt-1 text-sm text-[#475569]">
          Select any division to browse its endorsed records in the research catalog.
        </p>

        <div className="mt-4 divide-y divide-[#E2E6EC] rounded border border-[#E2E6EC] bg-white">
          {DIVISIONS.map((div) => {
            const count = records.filter((r) => r.divisions.includes(div.code)).length;
            return (
              <div
                key={div.code}
                className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium text-[#64748B]">
                    {div.code} &middot; <span className="tabular-nums">{count}</span>{' '}
                    {count === 1 ? 'record' : 'records'}
                  </p>
                  <h4 className="mt-0.5 font-serif text-base font-semibold text-[#0F2A43]">
                    {div.name}
                  </h4>
                  <p className="mt-1 text-sm text-[#475569]">{div.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onBrowseDivision(div.code)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded border border-[#CBD2DC] bg-white px-3 py-1.5 text-xs font-medium text-[#0F2A43] hover:bg-[#F1F4F8] sm:self-auto"
                >
                  Browse {div.code}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
