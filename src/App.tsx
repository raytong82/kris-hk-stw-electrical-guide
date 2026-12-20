import { useState } from 'react';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizView } from './components/QuizView';
import { SchematicsView } from './components/SchematicsView';
import { WrongBankView } from './components/WrongBankView';
import { useStudyStore } from './hooks/useStudyStore';
import type { MainTab } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('schematics');
  const [revisitToken, setRevisitToken] = useState(0);

  const {
    state,
    activeWrongCount,
    recordWrongAnswer,
    markWrongResolved,
    removeWrongEntry,
    clearWrongBank,
    setFlashcardStatus,
    recordQuizCompletion,
    exportDataJson,
    importDataJson,
  } = useStudyStore();

  const handleLaunchRevisitFromBank = () => {
    setActiveTab('quiz');
    setRevisitToken((n) => n + 1);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <a
            href="#schematics"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('schematics');
            }}
          >
            <div className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-title">HK STW Electrical Guide</span>
              <span className="brand-sub">EMSD CoP · DSD · CLP/HKE · IEC 60079</span>
            </div>
          </a>

          <nav className="top-nav" aria-label="Primary navigation">
            <button
              id="nav-schematics"
              className={`nav-btn ${activeTab === 'schematics' ? 'active' : ''}`}
              onClick={() => setActiveTab('schematics')}
            >
              Schematics
            </button>
            <button
              id="nav-flashcards"
              className={`nav-btn ${activeTab === 'flashcards' ? 'active' : ''}`}
              onClick={() => setActiveTab('flashcards')}
            >
              Flashcards
            </button>
            <button
              id="nav-quiz"
              className={`nav-btn ${activeTab === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveTab('quiz')}
            >
              Quiz
            </button>
            <button
              id="nav-wrong-bank"
              className={`nav-btn ${activeTab === 'wrong-bank' ? 'active' : ''}`}
              onClick={() => setActiveTab('wrong-bank')}
            >
              Wrong Bank
              <span
                id="nav-wrong-bank-badge"
                className={`nav-badge ${activeWrongCount === 0 ? 'muted' : ''}`}
              >
                {activeWrongCount}
              </span>
            </button>
          </nav>
        </div>
        {/* Subtle HK 3-phase + N + PE indicator rule */}
        <div className="hk-phase-bar" aria-hidden="true">
          <span title="L1 Brown" />
          <span title="L2 Black" />
          <span title="L3 Grey" />
          <span title="N Blue" />
          <span title="PE Green/Yellow" />
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'schematics' && <SchematicsView />}
        {activeTab === 'flashcards' && (
          <FlashcardsView
            flashcardStatus={state.flashcardStatus}
            onSetStatus={setFlashcardStatus}
          />
        )}
        {activeTab === 'quiz' && (
          <QuizView
            wrongBank={state.wrongBank}
            quizStats={state.quizStats}
            autoStartRevisitToken={revisitToken}
            onRecordWrong={recordWrongAnswer}
            onMarkResolved={markWrongResolved}
            onRecordCompletion={recordQuizCompletion}
            onOpenWrongBank={() => setActiveTab('wrong-bank')}
          />
        )}
        {activeTab === 'wrong-bank' && (
          <WrongBankView
            wrongBank={state.wrongBank}
            onStartRevisitQuiz={handleLaunchRevisitFromBank}
            onMarkResolved={markWrongResolved}
            onRemoveEntry={removeWrongEntry}
            onClearAll={clearWrongBank}
            onExportJson={exportDataJson}
            onImportJson={importDataJson}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <span>
            Educational engineering reference for Hong Kong Sewage Treatment Works (STW). Always
            verify site-specific statutory submissions with a Registered Electrical Worker (REW).
          </span>
          <span className="footer-codes">
            Cap. 406E · ArchSD EE GS · DSD E&amp;M Spec · CLP/HKE Supply Rules · IEC 60079
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
