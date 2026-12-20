import React, { useMemo, useRef, useState } from 'react';
import { QUIZ_DATA } from '../data/quizData';
import { CATEGORY_META, type WrongAnswerEntry } from '../types';
import { DiagramRenderer } from './DiagramRenderer';
import { OptionSymbolRenderer } from './OptionSymbolRenderer';

interface WrongBankViewProps {
  wrongBank: Record<string, WrongAnswerEntry>;
  onStartRevisitQuiz: () => void;
  onMarkResolved: (questionId: string, resolved: boolean) => void;
  onRemoveEntry: (questionId: string) => void;
  onClearAll: () => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => { ok: boolean; message: string };
}

type BankFilter = 'active' | 'resolved' | 'all';
const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const WrongBankView: React.FC<WrongBankViewProps> = ({
  wrongBank,
  onStartRevisitQuiz,
  onMarkResolved,
  onRemoveEntry,
  onClearAll,
  onExportJson,
  onImportJson,
}) => {
  const [filter, setFilter] = useState<BankFilter>('active');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const enriched = useMemo(() => {
    const qMap = new Map(QUIZ_DATA.map((q) => [q.id, q]));
    return Object.values(wrongBank)
      .map((entry) => ({ entry, question: qMap.get(entry.questionId) }))
      .filter(
        (
          item
        ): item is { entry: WrongAnswerEntry; question: (typeof QUIZ_DATA)[number] } =>
          Boolean(item.question)
      )
      .sort((a, b) => b.entry.lastMissedAt.localeCompare(a.entry.lastMissedAt));
  }, [wrongBank]);

  const activeCount = enriched.filter((x) => !x.entry.resolved).length;
  const resolvedCount = enriched.filter((x) => x.entry.resolved).length;

  const visibleItems = enriched.filter(({ entry }) => {
    if (filter === 'active') return !entry.resolved;
    if (filter === 'resolved') return entry.resolved;
    return true;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportJson(String(reader.result ?? ''));
      setImportFeedback(res);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <section aria-label="Wrong-answer bank">
      <div className="section-header">
        <div>
          <h1 className="section-title">Wrong-Answer Bank</h1>
          <p className="section-desc">
            Every quiz question you miss is automatically saved in your browser (LocalStorage) with
            your wrong choice, the correct answer, its schematic diagram, and HK guideline
            reference. Export or import JSON anytime to back up your bank.
          </p>
        </div>

        <button
          id="bank-practice-btn"
          className="btn btn-primary"
          disabled={activeCount === 0}
          onClick={onStartRevisitQuiz}
        >
          Practice Wrong Bank ({activeCount}) →
        </button>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className={`stat-num ${activeCount > 0 ? 'danger' : 'ok'}`}>{activeCount}</div>
          <div className="stat-label">Active to Revisit</div>
        </div>
        <div className="stat-card">
          <div className="stat-num ok">{resolvedCount}</div>
          <div className="stat-label">Resolved</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{enriched.length}</div>
          <div className="stat-label">Total Saved in Bank</div>
        </div>
      </div>

      <div className="bank-toolbar">
        <div className="chip-row" role="group" aria-label="Filter wrong-answer bank">
          <button
            id="bank-filter-active"
            className={`chip ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active ({activeCount})
          </button>
          <button
            id="bank-filter-resolved"
            className={`chip ${filter === 'resolved' ? 'active' : ''}`}
            onClick={() => setFilter('resolved')}
          >
            Resolved ({resolvedCount})
          </button>
          <button
            id="bank-filter-all"
            className={`chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({enriched.length})
          </button>
        </div>

        <div className="chip-row">
          {importFeedback && (
            <span className={`toast-inline ${importFeedback.ok ? 'ok' : 'err'}`}>
              {importFeedback.message}
            </span>
          )}
          <button id="bank-export-btn" className="btn btn-sm" onClick={onExportJson}>
            Export JSON
          </button>
          <button
            id="bank-import-btn"
            className="btn btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          {enriched.length > 0 && (
            <button
              id="bank-clear-btn"
              className="btn btn-sm btn-danger-ghost"
              onClick={() => {
                if (window.confirm('Clear all saved entries from your Wrong-Answer Bank?')) {
                  onClearAll();
                }
              }}
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {visibleItems.length > 0 ? (
        <div className="bank-list">
          {visibleItems.map(({ entry, question }) => {
            const isOpen = expandedId === question.id || visibleItems.length <= 3;
            const dateLabel = new Date(entry.lastMissedAt).toLocaleDateString('en-HK', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            });
            const formatBadge =
              question.format === 'missing-piece'
                ? 'MISSING-PIECE'
                : question.format === 'diagram'
                ? 'DIAGRAM'
                : 'PLAIN ENGLISH';

            return (
              <article key={question.id} id={`bank-card-${question.id}`} className="bank-card">
                <div className="bank-card-header">
                  <div style={{ flex: 1, minWidth: 240 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                      <span className={`tag ${entry.resolved ? 'tag-ok' : 'tag-danger'}`}>
                        {entry.resolved ? 'RESOLVED' : `MISSED ${entry.missCount}×`}
                      </span>
                      <span className="tag tag-accent">
                        {CATEGORY_META[question.category].shortLabel}
                      </span>
                      <span className={`tag ${question.format === 'missing-piece' ? 'tag-warn' : ''}`}>
                        {formatBadge}
                      </span>
                      <span className="tag">Last: {dateLabel}</span>
                    </div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.38 }}>
                      {question.prompt}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {visibleItems.length > 3 && (
                      <button
                        className="btn btn-sm"
                        onClick={() => setExpandedId(expandedId === question.id ? null : question.id)}
                      >
                        {isOpen ? 'Collapse' : 'Details'}
                      </button>
                    )}
                    <button
                      id={`bank-resolve-${question.id}`}
                      className={`btn btn-sm ${entry.resolved ? '' : 'btn-success'}`}
                      onClick={() => onMarkResolved(question.id, !entry.resolved)}
                    >
                      {entry.resolved ? 'Reopen' : 'Mark Resolved'}
                    </button>
                    <button
                      className="btn btn-sm btn-danger-ghost"
                      onClick={() => onRemoveEntry(question.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="bank-card-body">
                    {question.diagramId && (
                      <div style={{ marginTop: 14 }}>
                        <DiagramRenderer
                          diagramId={question.diagramId}
                          resolvedLabel={question.diagramResolvedLabel}
                        />
                      </div>
                    )}

                    <div className="bank-comparison">
                      <div className="cmp-box cmp-wrong">
                        <div className="cmp-label">Your Last Wrong Choice</div>
                        <div className="cmp-symbol-row">
                          {question.optionSymbols && question.optionSymbols[entry.lastWrongIndex] && (
                            <OptionSymbolRenderer
                              symbolId={question.optionSymbols[entry.lastWrongIndex]}
                            />
                          )}
                          <div>
                            <strong>{LETTERS[entry.lastWrongIndex]}:</strong>{' '}
                            {question.options[entry.lastWrongIndex] ?? '—'}
                          </div>
                        </div>
                      </div>
                      <div className="cmp-box cmp-right">
                        <div className="cmp-label">Correct Answer</div>
                        <div className="cmp-symbol-row">
                          {question.optionSymbols && question.optionSymbols[question.correctIndex] && (
                            <OptionSymbolRenderer
                              symbolId={question.optionSymbols[question.correctIndex]}
                            />
                          )}
                          <div>
                            <strong>{LETTERS[question.correctIndex]}:</strong>{' '}
                            {question.options[question.correctIndex]}
                          </div>
                        </div>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-primary)', lineHeight: 1.55 }}>
                      {question.explanation}
                    </p>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      HK Reference: {question.hkStandard}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <h3>
            {filter === 'active'
              ? 'No active wrong answers!'
              : filter === 'resolved'
              ? 'No resolved entries yet'
              : 'Your Wrong-Answer Bank is empty'}
          </h3>
          <p>
            {filter === 'active'
              ? 'Great work — whenever you miss a question in the Quiz tab, it will automatically be saved here for future revisit.'
              : 'Switch filters or take a quiz to build your personalized revision bank.'}
          </p>
          {filter !== 'all' && enriched.length > 0 && (
            <button className="btn" onClick={() => setFilter('all')}>
              Show All Saved Entries
            </button>
          )}
        </div>
      )}
    </section>
  );
};
