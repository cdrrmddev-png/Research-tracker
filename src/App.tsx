import { useState } from 'react';
import {
  TRACKER_RECORDS,
  type AppView,
  type DivisionCode,
  type ResearchRecord,
} from './data/libraryData';
import { Header } from './components/Header';
import { HeroOverview } from './components/HeroOverview';
import { ResearchLibraryView } from './components/ResearchLibraryView';
import { TrackerTableView } from './components/TrackerTableView';
import { DriveRepositoryView } from './components/DriveRepositoryView';
import { JotformView } from './components/JotformView';
import { GuideView } from './components/GuideView';
import { RecordDetailModal } from './components/RecordDetailModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('library');
  const [selectedDivision, setSelectedDivision] = useState<
    'ALL' | 'VALIDATION' | DivisionCode
  >('ALL');
  const [selectedRecord, setSelectedRecord] = useState<ResearchRecord | null>(null);

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowseDivision = (code: DivisionCode) => {
    setSelectedDivision(code);
    setActiveView('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FB] text-[#0F2A43]">
      <Header activeView={activeView} onSelectView={handleNavigate} />

      <main className="flex-1">
        {activeView === 'library' && (
          <>
            <HeroOverview records={TRACKER_RECORDS} onNavigate={handleNavigate} />
            <ResearchLibraryView
              records={TRACKER_RECORDS}
              selectedDivision={selectedDivision}
              onSelectDivision={setSelectedDivision}
              onSelectRecord={setSelectedRecord}
              onOpenSubmit={() => handleNavigate('submit')}
            />
          </>
        )}

        {activeView === 'tracker' && (
          <TrackerTableView
            records={TRACKER_RECORDS}
            onSelectRecord={setSelectedRecord}
          />
        )}

        {activeView === 'documents' && (
          <DriveRepositoryView
            records={TRACKER_RECORDS}
            onSelectRecord={setSelectedRecord}
          />
        )}

        {activeView === 'submit' && <JotformView />}

        {activeView === 'guide' && (
          <GuideView
            records={TRACKER_RECORDS}
            onBrowseDivision={handleBrowseDivision}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <RecordDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onOpenDocuments={() => handleNavigate('documents')}
        onOpenSubmit={() => handleNavigate('submit')}
      />
    </div>
  );
}
