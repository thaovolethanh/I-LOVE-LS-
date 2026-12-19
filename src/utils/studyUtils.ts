import { QUIZ_QUESTIONS, STEPS } from '../data/sp1039Data';
import type {
  CurrentExam,
  ExamGenMode,
  ExamItem,
  QuizQuestion,
  StepRating,
  StudyState,
} from '../types';

export const STORAGE_KEY = 'lsd_sp1039_study_state_v2';

export function createDefaultState(): StudyState {
  return {
    mode: 'study',
    currentStepId: '1.1',
    stepRatings: {},
    miniCheckAnswers: {},
    stepNotes: {},
    freeNotes: [],
    seenIds: [],
    masteredIds: [],
    wrongIds: [],
    attemptCount: 0,
    examGenMode: 'smart',
    gradingMode: 'instant',
    currentExam: null,
  };
}

export function sanitizeState(raw: unknown): StudyState {
  const def = createDefaultState();
  if (!raw || typeof raw !== 'object') return def;

  const r = raw as Record<string, unknown>;
  const validStepIds = new Set(STEPS.map((s) => s.id));
  const validQuizIds = new Set(QUIZ_QUESTIONS.map((q) => q.id));
  const validGenModes: ExamGenMode[] = [
    'smart',
    'fresh',
    'chapter1',
    'chapter2',
    'chapter3',
    'wrong',
  ];

  const cleanIdArr = (arr: unknown): number[] =>
    Array.isArray(arr)
      ? Array.from(new Set(arr.map(Number).filter((id) => validQuizIds.has(id))))
      : [];

  let exam: CurrentExam | null = null;
  if (r.currentExam && typeof r.currentExam === 'object') {
    const rawExam = r.currentExam as Record<string, unknown>;
    if (Array.isArray(rawExam.items) && rawExam.items.length > 0) {
      const validItems = rawExam.items.filter((it): it is ExamItem => {
        if (!it || typeof it !== 'object') return false;
        const item = it as Record<string, unknown>;
        return (
          typeof item.qId === 'number' &&
          validQuizIds.has(item.qId) &&
          Array.isArray(item.shuffledOpts) &&
          item.shuffledOpts.length === 4
        );
      });
      if (validItems.length > 0) {
        const mode = validGenModes.includes(rawExam.mode as ExamGenMode)
          ? (rawExam.mode as ExamGenMode)
          : 'smart';
        exam = {
          id: Number(rawExam.id) || 1,
          mode,
          label: typeof rawExam.label === 'string' ? rawExam.label : 'Bộ đề 50 câu',
          items: validItems,
          answers:
            rawExam.answers && typeof rawExam.answers === 'object'
              ? (rawExam.answers as Record<number, number>)
              : {},
          submitted: Boolean(rawExam.submitted),
          currentIndex: Math.min(
            Math.max(0, Number(rawExam.currentIndex) || 0),
            validItems.length - 1
          ),
        };
      }
    }
  }

  return {
    mode: r.mode === 'quiz' ? 'quiz' : 'study',
    currentStepId:
      typeof r.currentStepId === 'string' && validStepIds.has(r.currentStepId)
        ? r.currentStepId
        : '1.1',
    stepRatings:
      r.stepRatings && typeof r.stepRatings === 'object'
        ? (r.stepRatings as Record<string, StepRating>)
        : {},
    miniCheckAnswers:
      r.miniCheckAnswers && typeof r.miniCheckAnswers === 'object'
        ? (r.miniCheckAnswers as Record<string, number>)
        : {},
    stepNotes:
      r.stepNotes && typeof r.stepNotes === 'object'
        ? (r.stepNotes as Record<string, string>)
        : {},
    freeNotes: Array.isArray(r.freeNotes)
      ? r.freeNotes.filter(
          (n): n is { id: number; text: string } =>
            Boolean(n) &&
            typeof n === 'object' &&
            typeof (n as { text?: unknown }).text === 'string'
        )
      : [],
    seenIds: cleanIdArr(r.seenIds),
    masteredIds: cleanIdArr(r.masteredIds),
    wrongIds: cleanIdArr(r.wrongIds),
    attemptCount: Math.max(0, Number(r.attemptCount) || 0),
    examGenMode: validGenModes.includes(r.examGenMode as ExamGenMode)
      ? (r.examGenMode as ExamGenMode)
      : 'smart',
    gradingMode: r.gradingMode === 'exam' ? 'exam' : 'instant',
    currentExam: exam,
  };
}

export function loadState(): StudyState {
  try {
    const str = localStorage.getItem(STORAGE_KEY);
    if (!str) return createDefaultState();
    return sanitizeState(JSON.parse(str));
  } catch {
    return createDefaultState();
  }
}

export function saveState(state: StudyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors safely (e.g. private browsing quota)
  }
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildShuffledExamItem(
  q: QuizQuestion,
  seenIds: number[],
  wrongIds: number[]
): ExamItem {
  const seenSet = new Set(seenIds);
  const wrongSet = new Set(wrongIds);
  let tag: ExamItem['tag'] = 'new';
  if (wrongSet.has(q.id)) tag = 'wrong';
  else if (seenSet.has(q.id)) tag = 'review';

  const indexedOpts = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.answer,
  }));
  const shuffled = shuffleArray(indexedOpts);
  const shuffledAns = shuffled.findIndex((o) => o.isCorrect);

  return {
    qId: q.id,
    shuffledOpts: shuffled.map((o) => o.text),
    shuffledAns,
    tag,
  };
}

function pickSmartForChapter(
  ch: number,
  quota: number,
  seenIds: number[],
  wrongIds: number[]
): QuizQuestion[] {
  const pool = QUIZ_QUESTIONS.filter((q) => q.chapter === ch);
  const seenSet = new Set(seenIds);
  const wrongSet = new Set(wrongIds);

  const wrongPool = shuffleArray(pool.filter((q) => wrongSet.has(q.id)));
  const unseenPool = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
  const oldPool = shuffleArray(
    pool.filter((q) => seenSet.has(q.id) && !wrongSet.has(q.id))
  );

  const picked: QuizQuestion[] = [];
  const pickedIds = new Set<number>();

  const addFrom = (src: QuizQuestion[], maxCount: number) => {
    let remaining = maxCount;
    for (const item of src) {
      if (picked.length >= quota || remaining <= 0) break;
      if (!pickedIds.has(item.id)) {
        picked.push(item);
        pickedIds.add(item.id);
        remaining--;
      }
    }
  };

  const targetUnseen = Math.round(quota * 0.65);
  const targetWrong = Math.min(
    wrongPool.length,
    Math.max(2, Math.round(quota * 0.25))
  );

  addFrom(unseenPool, targetUnseen);
  addFrom(wrongPool, targetWrong);
  addFrom(oldPool, quota - picked.length);
  addFrom(unseenPool, quota - picked.length);
  addFrom(wrongPool, quota - picked.length);
  addFrom(shuffleArray(pool), quota - picked.length);

  return picked;
}

function pickFreshForChapter(ch: number, quota: number, seenIds: number[]) {
  const pool = QUIZ_QUESTIONS.filter((q) => q.chapter === ch);
  const seenSet = new Set(seenIds);
  const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
  const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id)));

  const freshPicked = unseen.slice(0, quota);
  const supplementCount = Math.max(0, quota - freshPicked.length);
  const supplement = seen.slice(0, supplementCount);
  return {
    picked: [...freshPicked, ...supplement],
    freshCount: freshPicked.length,
    supplementCount: supplement.length,
  };
}

export function createExam(
  mode: ExamGenMode,
  state: StudyState
): { exam: CurrentExam; toastMsg: string; toastType: 'success' | 'info' } {
  let selectedQuestions: QuizQuestion[] = [];
  let label = '';
  let toastMsg = '';
  const toastType: 'success' | 'info' = 'success';

  if (mode === 'smart') {
    const c1 = pickSmartForChapter(1, 17, state.seenIds, state.wrongIds);
    const c2 = pickSmartForChapter(2, 17, state.seenIds, state.wrongIds);
    const c3 = pickSmartForChapter(3, 16, state.seenIds, state.wrongIds);
    selectedQuestions = shuffleArray([...c1, ...c2, ...c3]);
    label = 'Đề 50 câu xen kẽ thông minh (17 C1 • 17 C2 • 16 C3)';
    toastMsg =
      'Đã tạo bộ đề 50 câu xen kẽ thông minh mới (đã xáo trộn câu hỏi & đáp án)!';
  } else if (mode === 'fresh') {
    const r1 = pickFreshForChapter(1, 17, state.seenIds);
    const r2 = pickFreshForChapter(2, 17, state.seenIds);
    const r3 = pickFreshForChapter(3, 16, state.seenIds);
    selectedQuestions = shuffleArray([...r1.picked, ...r2.picked, ...r3.picked]);
    const totalFresh = r1.freshCount + r2.freshCount + r3.freshCount;
    const totalSupp =
      r1.supplementCount + r2.supplementCount + r3.supplementCount;
    label = `Đề 50 câu mới hoàn toàn (${totalFresh} mới${
      totalSupp > 0 ? ` + ${totalSupp} bổ sung` : ''
    })`;
    toastMsg =
      totalSupp > 0
        ? `Ngân hàng còn ${totalFresh} câu chưa gặp, đã tự động bổ sung ${totalSupp} câu ngẫu nhiên cho đủ 50 câu.`
        : 'Đã tạo bộ đề 50 câu MỚI 100% chưa từng gặp!';
  } else if (mode === 'chapter1' || mode === 'chapter2' || mode === 'chapter3') {
    const chNum = Number(mode.replace('chapter', ''));
    const chTotal = QUIZ_QUESTIONS.filter((q) => q.chapter === chNum).length;
    const quota = Math.min(50, chTotal);
    selectedQuestions = shuffleArray(
      pickSmartForChapter(chNum, quota, state.seenIds, state.wrongIds)
    );
    label = `Đề ${quota} câu riêng Chương ${chNum} (bốc thông minh từ kho ${chTotal} câu)`;
    toastMsg = `Đã tạo bộ đề ${quota} câu riêng Chương ${chNum} (ưu tiên câu mới & câu từng sai)!`;
  } else {
    const wrongSet = new Set(state.wrongIds);
    selectedQuestions = shuffleArray(
      QUIZ_QUESTIONS.filter((q) => wrongSet.has(q.id))
    );
    label = `Ôn lại toàn bộ câu làm sai (${selectedQuestions.length} câu)`;
    if (selectedQuestions.length === 0) {
      return {
        exam: {
          id: state.attemptCount,
          mode: 'wrong',
          label,
          items: [],
          answers: {},
          submitted: false,
          currentIndex: 0,
        },
        toastMsg:
          'Tuyệt vời! Bạn hiện không có câu làm sai nào trong ngân hàng.',
        toastType: 'success',
      };
    }
    toastMsg = `Đã gom ${selectedQuestions.length} câu làm sai để bạn ôn luyện!`;
  }

  return {
    exam: {
      id: state.attemptCount + 1,
      mode,
      label,
      items: selectedQuestions.map((q) =>
        buildShuffledExamItem(q, state.seenIds, state.wrongIds)
      ),
      answers: {},
      submitted: false,
      currentIndex: 0,
    },
    toastMsg,
    toastType,
  };
}

export function buildNotesExportText(state: StudyState): string {
  const lines = ['=== SỔ TAY GHI CHÚ ÔN THI LỊCH SỬ ĐẢNG CSVN (SP1039) ===', ''];
  STEPS.forEach((s) => {
    const txt = state.stepNotes[s.id];
    if (txt && txt.trim()) {
      lines.push(`[Chương ${s.chapter} - Bước ${s.id}] ${s.title}`);
      lines.push(txt.trim());
      lines.push('');
    }
  });
  if (state.freeNotes.length > 0) {
    lines.push('--- GHI CHÚ TỰ DO ---');
    state.freeNotes.forEach((fn, i) => {
      lines.push(`${i + 1}. ${fn.text}`);
    });
  }
  return lines.join('\n');
}
