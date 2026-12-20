import { useCallback, useEffect, useState } from 'react';
import type { StudyState, WrongAnswerEntry } from '../types';

const STORAGE_KEY = 'hk_stw_electrical_study_v1';

const DEFAULT_STATE: StudyState = {
  wrongBank: {},
  flashcardStatus: {},
  quizStats: {
    totalAnswered: 0,
    totalCorrect: 0,
    sessionsCompleted: 0,
  },
};

function loadInitialState(): StudyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      wrongBank: parsed.wrongBank && typeof parsed.wrongBank === 'object' ? parsed.wrongBank : {},
      flashcardStatus:
        parsed.flashcardStatus && typeof parsed.flashcardStatus === 'object'
          ? parsed.flashcardStatus
          : {},
      quizStats: {
        totalAnswered: Number(parsed.quizStats?.totalAnswered) || 0,
        totalCorrect: Number(parsed.quizStats?.totalCorrect) || 0,
        sessionsCompleted: Number(parsed.quizStats?.sessionsCompleted) || 0,
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in private browsing modes
    }
  }, [state]);

  const recordWrongAnswer = useCallback((questionId: string, selectedIndex: number) => {
    setState((prev) => {
      const existing: WrongAnswerEntry | undefined = prev.wrongBank[questionId];
      return {
        ...prev,
        wrongBank: {
          ...prev.wrongBank,
          [questionId]: {
            questionId,
            missCount: (existing?.missCount ?? 0) + 1,
            lastWrongIndex: selectedIndex,
            lastMissedAt: new Date().toISOString(),
            resolved: false,
          },
        },
      };
    });
  }, []);

  const markWrongResolved = useCallback((questionId: string, resolved = true) => {
    setState((prev) => {
      const existing = prev.wrongBank[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        wrongBank: {
          ...prev.wrongBank,
          [questionId]: {
            ...existing,
            resolved,
          },
        },
      };
    });
  }, []);

  const removeWrongEntry = useCallback((questionId: string) => {
    setState((prev) => {
      const next = { ...prev.wrongBank };
      delete next[questionId];
      return { ...prev, wrongBank: next };
    });
  }, []);

  const clearWrongBank = useCallback(() => {
    setState((prev) => ({ ...prev, wrongBank: {} }));
  }, []);

  const setFlashcardStatus = useCallback(
    (cardId: string, status: 'mastered' | 'review' | undefined) => {
      setState((prev) => {
        const next = { ...prev.flashcardStatus };
        if (status) {
          next[cardId] = status;
        } else {
          delete next[cardId];
        }
        return { ...prev, flashcardStatus: next };
      });
    },
    []
  );

  const recordQuizCompletion = useCallback((answeredCount: number, correctCount: number) => {
    setState((prev) => ({
      ...prev,
      quizStats: {
        totalAnswered: prev.quizStats.totalAnswered + answeredCount,
        totalCorrect: prev.quizStats.totalCorrect + correctCount,
        sessionsCompleted: prev.quizStats.sessionsCompleted + 1,
      },
    }));
  }, []);

  const exportDataJson = useCallback(() => {
    const payload = {
      app: 'hk-stw-electrical-guide',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hk-stw-study-bank-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [state]);

  const importDataJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(rawJson);
        const candidate = (parsed?.data ?? parsed) as Partial<StudyState>;
        if (!candidate || typeof candidate !== 'object') {
          return { ok: false, message: 'Invalid JSON structure.' };
        }
        if (candidate.wrongBank && typeof candidate.wrongBank !== 'object') {
          return { ok: false, message: 'Invalid wrongBank field in JSON.' };
        }

        const mergedWrong: Record<string, WrongAnswerEntry> = {};
        if (candidate.wrongBank) {
          for (const [id, entry] of Object.entries(candidate.wrongBank)) {
            if (entry && typeof entry === 'object' && typeof entry.questionId === 'string') {
              mergedWrong[id] = {
                questionId: entry.questionId,
                missCount: Math.max(1, Number(entry.missCount) || 1),
                lastWrongIndex: Number(entry.lastWrongIndex) || 0,
                lastMissedAt:
                  typeof entry.lastMissedAt === 'string'
                    ? entry.lastMissedAt
                    : new Date().toISOString(),
                resolved: Boolean(entry.resolved),
              };
            }
          }
        }

        const nextFlashcards: Record<string, 'mastered' | 'review'> = {};
        if (candidate.flashcardStatus && typeof candidate.flashcardStatus === 'object') {
          for (const [id, status] of Object.entries(candidate.flashcardStatus)) {
            if (status === 'mastered' || status === 'review') {
              nextFlashcards[id] = status;
            }
          }
        }

        setState((prev) => ({
          wrongBank: { ...prev.wrongBank, ...mergedWrong },
          flashcardStatus: { ...prev.flashcardStatus, ...nextFlashcards },
          quizStats: {
            totalAnswered: Math.max(
              prev.quizStats.totalAnswered,
              Number(candidate.quizStats?.totalAnswered) || 0
            ),
            totalCorrect: Math.max(
              prev.quizStats.totalCorrect,
              Number(candidate.quizStats?.totalCorrect) || 0
            ),
            sessionsCompleted: Math.max(
              prev.quizStats.sessionsCompleted,
              Number(candidate.quizStats?.sessionsCompleted) || 0
            ),
          },
        }));

        return {
          ok: true,
          message: `Imported ${Object.keys(mergedWrong).length} wrong-answer entries and ${
            Object.keys(nextFlashcards).length
          } flashcard marks.`,
        };
      } catch {
        return { ok: false, message: 'Could not parse JSON file.' };
      }
    },
    []
  );

  const wrongEntries = Object.values(state.wrongBank);
  const activeWrongCount = wrongEntries.filter((e) => !e.resolved).length;
  const resolvedWrongCount = wrongEntries.filter((e) => e.resolved).length;

  return {
    state,
    activeWrongCount,
    resolvedWrongCount,
    recordWrongAnswer,
    markWrongResolved,
    removeWrongEntry,
    clearWrongBank,
    setFlashcardStatus,
    recordQuizCompletion,
    exportDataJson,
    importDataJson,
  };
}
