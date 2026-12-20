import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FLASHCARDS_DATA } from '../data/flashcardsData';
import { CATEGORY_META, type CategoryId } from '../types';
import { DiagramRenderer } from './DiagramRenderer';

interface FlashcardsViewProps {
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  onSetStatus: (cardId: string, status: 'mastered' | 'review' | undefined) => void;
}

const CATEGORIES: Array<'all' | CategoryId> = [
  'all',
  'power',
  'motors',
  'cop',
  'hazardous',
  'protection',
];

function shuffleIds(ids: string[]): string[] {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  flashcardStatus,
  onSetStatus,
}) => {
  const [category, setCategory] = useState<'all' | CategoryId>('all');
  const [reviewOnly, setReviewOnly] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffleOrder, setShuffleOrder] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filteredCards = useMemo(() => {
    const base = FLASHCARDS_DATA.filter((card) => {
      if (category !== 'all' && card.category !== category) return false;
      if (reviewOnly && flashcardStatus[card.id] === 'mastered') return false;
      return true;
    });
    if (!isShuffled || shuffleOrder.length === 0) return base;
    const rank = new Map(shuffleOrder.map((id, i) => [id, i]));
    return [...base].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
  }, [category, reviewOnly, flashcardStatus, isShuffled, shuffleOrder]);

  const safeIndex = filteredCards.length > 0 ? Math.min(index, filteredCards.length - 1) : 0;
  const activeCard = filteredCards[safeIndex];

  const masteredInAll = useMemo(
    () => FLASHCARDS_DATA.filter((c) => flashcardStatus[c.id] === 'mastered').length,
    [flashcardStatus]
  );

  const goNext = useCallback(() => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setIndex((prev) => (prev + 1) % filteredCards.length);
  }, [filteredCards.length]);

  const goPrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  }, [filteredCards.length]);

  const handleRate = useCallback(
    (status: 'mastered' | 'review') => {
      if (!activeCard) return;
      onSetStatus(activeCard.id, status);
      if (filteredCards.length > 1) {
        setFlipped(false);
        setIndex((prev) => (prev + 1) % filteredCards.length);
      }
    },
    [activeCard, onSetStatus, filteredCards.length]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === '1') {
        handleRate('review');
      } else if (e.key === '2') {
        handleRate('mastered');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, handleRate]);

  const toggleShuffle = () => {
    if (!isShuffled) {
      setShuffleOrder(shuffleIds(FLASHCARDS_DATA.map((c) => c.id)));
      setIsShuffled(true);
    } else {
      setIsShuffled(false);
    }
    setIndex(0);
    setFlipped(false);
  };

  return (
    <section aria-label="Study flashcards">
      <div className="section-header">
        <div>
          <h1 className="section-title">Engineering Flashcards</h1>
          <p className="section-desc">
            Active recall deck covering 11kV/380V distribution, VFD harmonics, EMSD CoP (Cap. 406E),
            IEC 60079 Ex zones, and TN-S protection — with inline schematics on visual cards.
          </p>
        </div>
        <div className="chip-row">
          <span className="tag tag-ok">
            {masteredInAll} / {FLASHCARDS_DATA.length} Mastered
          </span>
          <button
            id="fc-toggle-shuffle"
            className={`btn btn-sm ${isShuffled ? 'btn-primary' : ''}`}
            onClick={toggleShuffle}
          >
            {isShuffled ? 'Shuffled' : 'Shuffle Deck'}
          </button>
        </div>
      </div>

      <div className="flashcard-controls">
        <div className="chip-row" role="group" aria-label="Filter flashcards by topic">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`fc-cat-${cat}`}
              className={`chip ${category === cat ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat);
                setIndex(0);
                setFlipped(false);
              }}
            >
              {cat === 'all' ? `All (${FLASHCARDS_DATA.length})` : CATEGORY_META[cat].shortLabel}
            </button>
          ))}
        </div>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.84rem',
            color: 'var(--ink-secondary)',
            cursor: 'pointer',
          }}
        >
          <input
            id="fc-review-only"
            type="checkbox"
            checked={reviewOnly}
            onChange={(e) => {
              setReviewOnly(e.target.checked);
              setIndex(0);
              setFlipped(false);
            }}
          />
          Hide Mastered Cards
        </label>
      </div>

      {activeCard ? (
        <>
          <div className="flashcard-meta-bar">
            <span>
              Card <strong>{safeIndex + 1}</strong> of <strong>{filteredCards.length}</strong>
            </span>
            <span>
              {flashcardStatus[activeCard.id] === 'mastered' && (
                <span className="tag tag-ok">Mastered</span>
              )}
              {flashcardStatus[activeCard.id] === 'review' && (
                <span className="tag tag-warn">Still Learning</span>
              )}
              {!flashcardStatus[activeCard.id] && <span className="tag">Unrated</span>}
            </span>
          </div>

          <div className="progress-track" aria-hidden="true">
            <div
              className="progress-fill"
              style={{ width: `${((safeIndex + 1) / filteredCards.length) * 100}%` }}
            />
          </div>

          <div className="flashcard-scene">
            <div
              id="flashcard-flip-surface"
              role="button"
              tabIndex={0}
              aria-label={flipped ? 'Show question side' : 'Reveal answer side'}
              className={`flashcard-3d ${flipped ? 'flipped' : ''}`}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              {/* FRONT */}
              <div className="flashcard-face">
                <div className="fc-top">
                  <span className="tag tag-accent">
                    {CATEGORY_META[activeCard.category].label}
                  </span>
                  <span className="tag">{activeCard.diagramId ? 'WITH DIAGRAM' : 'CONCEPT'}</span>
                </div>

                <div className="fc-center">
                  <h2 className="fc-title">{activeCard.title}</h2>
                  <p className="fc-prompt">{activeCard.frontPrompt}</p>
                  {activeCard.diagramId && <DiagramRenderer diagramId={activeCard.diagramId} />}
                </div>

                <div className="fc-footer">
                  <span>{activeCard.hkStandard}</span>
                  <strong>Click or press Space to flip →</strong>
                </div>
              </div>

              {/* BACK */}
              <div className="flashcard-face flashcard-face-back">
                <div className="fc-top">
                  <span className="tag tag-ok">Engineering Answer</span>
                  <span className="tag">{activeCard.title}</span>
                </div>

                <div className="fc-center">
                  <p className="fc-answer">{activeCard.backAnswer}</p>
                  {activeCard.keyFormulaOrRule && (
                    <div className="fc-formula">{activeCard.keyFormulaOrRule}</div>
                  )}
                </div>

                <div className="fc-footer">
                  <span>Ref: {activeCard.hkStandard}</span>
                  <strong>Click or press Space for question</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="fc-actions">
            <div className="fc-nav-group">
              <button id="fc-prev-btn" className="btn" onClick={goPrev}>
                ← Prev
              </button>
              <button id="fc-flip-btn" className="btn btn-primary" onClick={() => setFlipped((f) => !f)}>
                {flipped ? 'Show Question' : 'Flip Card'}
              </button>
              <button id="fc-next-btn" className="btn" onClick={goNext}>
                Next →
              </button>
            </div>

            <div className="fc-rate-group">
              <button
                id="fc-rate-review"
                className="btn btn-warn"
                onClick={() => handleRate('review')}
              >
                Still Learning
              </button>
              <button
                id="fc-rate-mastered"
                className="btn btn-success"
                onClick={() => handleRate('mastered')}
              >
                Mastered ✓
              </button>
            </div>
          </div>

          <p className="kbd-hint">
            Shortcuts: <span className="kbd">Space</span> Flip · <span className="kbd">←</span>{' '}
            <span className="kbd">→</span> Navigate · <span className="kbd">1</span> Still Learning ·{' '}
            <span className="kbd">2</span> Mastered
          </p>
        </>
      ) : (
        <div className="empty-state">
          <h3>No cards match this filter</h3>
          <p>
            You have marked every card in this category as Mastered. Uncheck &ldquo;Hide Mastered
            Cards&rdquo; or pick another topic to keep reviewing.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setCategory('all');
              setReviewOnly(false);
            }}
          >
            Show All Cards
          </button>
        </div>
      )}
    </section>
  );
};
