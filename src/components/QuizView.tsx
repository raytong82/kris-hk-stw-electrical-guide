import React, { useEffect, useMemo, useState } from 'react';
import { QUIZ_DATA } from '../data/quizData';
import {
  CATEGORY_META,
  type CategoryId,
  type QuizQuestion,
  type QuizStats,
  type WrongAnswerEntry,
} from '../types';
import { DiagramRenderer } from './DiagramRenderer';
import { OptionSymbolRenderer } from './OptionSymbolRenderer';

interface QuizViewProps {
  wrongBank: Record<string, WrongAnswerEntry>;
  quizStats: QuizStats;
  autoStartRevisitToken: number;
  onRecordWrong: (questionId: string, selectedIndex: number) => void;
  onMarkResolved: (questionId: string, resolved: boolean) => void;
  onRecordCompletion: (answered: number, correct: number) => void;
  onOpenWrongBank: () => void;
}

type FormatFilter = 'all' | 'text' | 'diagram' | 'missing-piece';
type SessionMode = 'launcher' | 'active' | 'summary';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizView: React.FC<QuizViewProps> = ({
  wrongBank,
  quizStats,
  autoStartRevisitToken,
  onRecordWrong,
  onMarkResolved,
  onRecordCompletion,
  onOpenWrongBank,
}) => {
  const [topicFilter, setTopicFilter] = useState<'all' | CategoryId>('all');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);

  const [mode, setMode] = useState<SessionMode>('launcher');
  const [isRevisitMode, setIsRevisitMode] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [resolvedThisRound, setResolvedThisRound] = useState<string[]>([]);

  const activeWrongIds = useMemo(
    () =>
      Object.values(wrongBank)
        .filter((e) => !e.resolved)
        .map((e) => e.questionId),
    [wrongBank]
  );

  const matchingPool = useMemo(
    () =>
      QUIZ_DATA.filter((q) => {
        if (topicFilter !== 'all' && q.category !== topicFilter) return false;
        if (formatFilter !== 'all' && q.format !== formatFilter) return false;
        return true;
      }),
    [topicFilter, formatFilter]
  );

  const startNormalQuiz = () => {
    const pool = [...matchingPool];
    const limit = questionCount === 0 ? pool.length : Math.min(questionCount, pool.length);
    const chosen = pool.slice(0, limit);
    if (chosen.length === 0) return;
    setIsRevisitMode(false);
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setSelectedIdx(null);
    setAnswers({});
    setResolvedThisRound([]);
    setMode('active');
  };

  const startRevisitQuiz = () => {
    const idSet = new Set(activeWrongIds);
    const pool = QUIZ_DATA.filter((q) => idSet.has(q.id));
    if (pool.length === 0) return;
    setIsRevisitMode(true);
    setSessionQuestions(pool);
    setCurrentIdx(0);
    setSelectedIdx(null);
    setAnswers({});
    setResolvedThisRound([]);
    setMode('active');
  };

  // Trigger revisit quiz when launched directly from WrongBankView
  useEffect(() => {
    if (autoStartRevisitToken > 0) {
      startRevisitQuiz();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartRevisitToken]);

  const currentQuestion = sessionQuestions[currentIdx];
  const isAnswered = selectedIdx !== null;
  const isCorrect =
    currentQuestion !== undefined && selectedIdx === currentQuestion.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedIdx(optionIndex);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));

    if (optionIndex !== currentQuestion.correctIndex) {
      onRecordWrong(currentQuestion.id, optionIndex);
    } else if (isRevisitMode) {
      onMarkResolved(currentQuestion.id, true);
      setResolvedThisRound((prev) =>
        prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
      );
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < sessionQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
    } else {
      const correctTotal = sessionQuestions.filter(
        (q) => answers[q.id] === q.correctIndex
      ).length;
      onRecordCompletion(sessionQuestions.length, correctTotal);
      setMode('summary');
    }
  };

  const overallAccuracy =
    quizStats.totalAnswered > 0
      ? Math.round((quizStats.totalCorrect / quizStats.totalAnswered) * 100)
      : 0;

  /* ---------------- LAUNCHER ---------------- */
  if (mode === 'launcher') {
    return (
      <section aria-label="Quiz launcher">
        <div className="quiz-container">
          <div className="section-header">
            <div>
              <h1 className="section-title">Multiple-Choice Quiz</h1>
              <p className="section-desc">
                Practice plain English, diagram-based, and missing-piece schematic questions aligned
                with Hong Kong EMSD CoP (Cap. 406E), DSD/ArchSD EE GS, CLP/HKE Supply Rules, and
                IEC 60079. Every wrong answer is automatically saved to your Wrong-Answer Bank.
              </p>
            </div>
          </div>

          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-num">{QUIZ_DATA.length}</div>
              <div className="stat-label">Total Questions (12 Text · 12 Diagram · 8 Missing-Piece)</div>
            </div>
            <div className="stat-card">
              <div className={`stat-num ${overallAccuracy >= 70 ? 'ok' : ''}`}>
                {quizStats.totalAnswered > 0 ? `${overallAccuracy}%` : '—'}
              </div>
              <div className="stat-label">
                Overall Accuracy ({quizStats.totalCorrect}/{quizStats.totalAnswered})
              </div>
            </div>
            <div className="stat-card">
              <div className={`stat-num ${activeWrongIds.length > 0 ? 'danger' : 'ok'}`}>
                {activeWrongIds.length}
              </div>
              <div className="stat-label">Active Wrong Answers to Revisit</div>
            </div>
          </div>

          {activeWrongIds.length > 0 && (
            <div className="bank-alert-banner">
              <div>
                <div className="bank-alert-title">
                  {activeWrongIds.length} missed question{activeWrongIds.length > 1 ? 's' : ''}{' '}
                  waiting in your Wrong-Answer Bank
                </div>
                <div className="bank-alert-sub">
                  Answer them correctly in Revisit Mode to automatically mark them resolved.
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button id="quiz-quick-revisit-btn" className="btn btn-primary" onClick={startRevisitQuiz}>
                  Practice Wrong Bank ({activeWrongIds.length})
                </button>
                <button className="btn" onClick={onOpenWrongBank}>
                  View Bank
                </button>
              </div>
            </div>
          )}

          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">Configure Quiz Session</div>
              <span className="tag tag-accent">{matchingPool.length} matching questions</span>
            </div>
            <div className="panel-body">
              <div className="config-grid">
                <div className="config-field">
                  <label htmlFor="quiz-topic-select">Topic Scope</label>
                  <div className="chip-row" id="quiz-topic-select">
                    {(['all', 'power', 'motors', 'cop', 'hazardous', 'protection'] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          id={`quiz-topic-${cat}`}
                          className={`chip ${topicFilter === cat ? 'active' : ''}`}
                          onClick={() => setTopicFilter(cat)}
                        >
                          {cat === 'all' ? 'All Topics' : CATEGORY_META[cat].shortLabel}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="config-field">
                  <label htmlFor="quiz-format-select">Question Format</label>
                  <div className="chip-row" id="quiz-format-select">
                    {(
                      [
                        ['all', 'All Formats'],
                        ['text', 'Plain English'],
                        ['diagram', 'Diagram-Based'],
                        ['missing-piece', 'Missing-Piece'],
                      ] as const
                    ).map(([val, lbl]) => (
                      <button
                        key={val}
                        id={`quiz-format-${val}`}
                        className={`chip ${formatFilter === val ? 'active' : ''}`}
                        onClick={() => setFormatFilter(val)}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="config-field" style={{ marginBottom: 22 }}>
                <label htmlFor="quiz-length-select">Session Length</label>
                <div className="chip-row" id="quiz-length-select">
                  {[
                    [5, '5 Questions'],
                    [10, '10 Questions'],
                    [15, '15 Questions'],
                    [0, 'All Matching'],
                  ].map(([val, lbl]) => (
                    <button
                      key={val}
                      id={`quiz-len-${val}`}
                      className={`chip ${questionCount === val ? 'active' : ''}`}
                      onClick={() => setQuestionCount(Number(val))}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <button
                id="quiz-start-btn"
                className="btn btn-primary"
                style={{ minWidth: 200 }}
                disabled={matchingPool.length === 0}
                onClick={startNormalQuiz}
              >
                Start Quiz ({questionCount === 0 ? matchingPool.length : Math.min(questionCount, matchingPool.length)}{' '}
                Q) →
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- ACTIVE QUIZ ---------------- */
  if (mode === 'active' && currentQuestion) {
    const progressPct = ((currentIdx + (isAnswered ? 1 : 0)) / sessionQuestions.length) * 100;

    return (
      <section aria-label="Active quiz question">
        <div className="quiz-container">
          <div className="flashcard-meta-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {isRevisitMode && <span className="tag tag-danger">REVISIT WRONG BANK</span>}
              <span className="tag tag-accent">{CATEGORY_META[currentQuestion.category].shortLabel}</span>
              <span className={`tag ${currentQuestion.format === 'missing-piece' ? 'tag-warn' : ''}`}>
                {currentQuestion.format === 'missing-piece'
                  ? 'MISSING-PIECE DIAGRAM'
                  : currentQuestion.format === 'diagram'
                  ? 'DIAGRAM QUESTION'
                  : 'PLAIN ENGLISH'}
              </span>
              <span className="tag">{currentQuestion.difficulty}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span>
                Question <strong>{currentIdx + 1}</strong> / <strong>{sessionQuestions.length}</strong>
              </span>
              <button className="btn btn-sm" onClick={() => setMode('launcher')}>
                Exit
              </button>
            </div>
          </div>

          <div className="progress-track">
            <div
              className={`progress-fill ${isRevisitMode ? 'ok' : ''}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="panel">
            <div className="panel-body">
              <h2 className="quiz-question-text">{currentQuestion.prompt}</h2>

              {currentQuestion.diagramId && (
                <DiagramRenderer
                  diagramId={currentQuestion.diagramId}
                  resolvedLabel={isAnswered ? currentQuestion.diagramResolvedLabel : undefined}
                />
              )}

              <div
                className={`options-list ${
                  currentQuestion.optionSymbols ? 'options-grid-visual' : ''
                }`}
                role="radiogroup"
                aria-label="Answer choices"
              >
                {currentQuestion.options.map((opt, i) => {
                  const hasSymbol = Boolean(currentQuestion.optionSymbols?.[i]);
                  let cls = hasSymbol ? 'option-btn option-btn-visual' : 'option-btn';
                  if (isAnswered) {
                    if (i === currentQuestion.correctIndex) cls += ' correct';
                    else if (i === selectedIdx) cls += ' wrong';
                    else cls += ' dimmed';
                  }
                  return (
                    <button
                      key={i}
                      id={`quiz-option-${i}`}
                      className={cls}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(i)}
                    >
                      <span className="option-key">{OPTION_LETTERS[i]}</span>
                      {currentQuestion.optionSymbols?.[i] && (
                        <OptionSymbolRenderer symbolId={currentQuestion.optionSymbols[i]} />
                      )}
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  id="quiz-feedback-box"
                  className={`feedback-box ${isCorrect ? 'ok' : 'wrong'}`}
                >
                  <div className="feedback-head">
                    <div className="feedback-title">
                      {isCorrect ? '✓ Correct Answer' : '✕ Incorrect Answer'}
                    </div>
                    {!isCorrect && (
                      <span id="saved-to-bank-badge" className="tag tag-danger">
                        Saved to Wrong-Answer Bank for future revisit
                      </span>
                    )}
                    {isCorrect && isRevisitMode && (
                      <span className="tag tag-ok">Marked Resolved in Wrong-Answer Bank</span>
                    )}
                  </div>
                  <p className="feedback-text">{currentQuestion.explanation}</p>
                  <div className="feedback-std">Reference: {currentQuestion.hkStandard}</div>
                </div>
              )}

              <div className="quiz-footer-bar">
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  {isAnswered
                    ? 'Review the explanation above, then continue.'
                    : 'Select one option (A–D) to check your answer.'}
                </span>
                <button
                  id="quiz-next-btn"
                  className="btn btn-primary"
                  disabled={!isAnswered}
                  onClick={handleNext}
                >
                  {currentIdx + 1 === sessionQuestions.length ? 'Finish & View Summary' : 'Next Question →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- SUMMARY ---------------- */
  const correctList = sessionQuestions.filter((q) => answers[q.id] === q.correctIndex);
  const missedList = sessionQuestions.filter((q) => answers[q.id] !== q.correctIndex);
  const pct =
    sessionQuestions.length > 0
      ? Math.round((correctList.length / sessionQuestions.length) * 100)
      : 0;

  return (
    <section aria-label="Quiz summary">
      <div className="quiz-container">
        <div className="panel">
          <div className="panel-header">
            <div className="panel-title">
              {isRevisitMode ? 'Wrong-Answer Revisit Complete' : 'Quiz Session Complete'}
            </div>
            <span className={`tag ${pct >= 70 ? 'tag-ok' : 'tag-warn'}`}>{pct}% SCORE</span>
          </div>
          <div className="panel-body">
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-num ok">{correctList.length}</div>
                <div className="stat-label">Correct Answers</div>
              </div>
              <div className="stat-card">
                <div className="stat-num danger">{missedList.length}</div>
                <div className="stat-label">Missed (Saved to Bank)</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{sessionQuestions.length}</div>
                <div className="stat-label">Total in Session</div>
              </div>
            </div>

            {isRevisitMode && resolvedThisRound.length > 0 && (
              <div className="feedback-box ok" style={{ marginBottom: 16 }}>
                <div className="feedback-title">
                  {resolvedThisRound.length} question{resolvedThisRound.length > 1 ? 's' : ''}{' '}
                  resolved!
                </div>
                <p className="feedback-text">
                  Those items have been moved to &ldquo;Resolved&rdquo; inside your Wrong-Answer
                  Bank so you can focus only on remaining weak areas.
                </p>
              </div>
            )}

            {missedList.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <h3 style={{ fontSize: '0.96rem', marginBottom: 10 }}>
                  Missed Questions Saved to Your Bank:
                </h3>
                <ul className="clean-list">
                  {missedList.map((q) => (
                    <li key={q.id}>
                      <strong>
                        [
                        {q.format === 'missing-piece'
                          ? 'Missing-Piece'
                          : q.format === 'diagram'
                          ? 'Diagram'
                          : 'Text'}
                        ]
                      </strong>{' '}
                      {q.prompt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button className="btn btn-primary" onClick={() => setMode('launcher')}>
                Start New Quiz
              </button>
              <button className="btn" onClick={onOpenWrongBank}>
                Open Wrong-Answer Bank ({activeWrongIds.length} active)
              </button>
              {activeWrongIds.length > 0 && (
                <button className="btn btn-warn" onClick={startRevisitQuiz}>
                  Revisit Active Wrong Answers
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
