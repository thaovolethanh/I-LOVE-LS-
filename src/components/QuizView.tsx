import React, { useMemo, useRef } from 'react';
import { RefreshCw } from 'lucide-react';
import { QUIZ_QUESTIONS, STEPS } from '../data/sp1039Data';
import type {
  CurrentExam,
  ExamGenMode,
  GradingMode,
  QuizQuestion,
} from '../types';

interface QuizViewProps {
  currentExam: CurrentExam;
  examGenMode: ExamGenMode;
  gradingMode: GradingMode;
  seenIds: number[];
  masteredIds: number[];
  wrongIds: number[];
  hintVisible: boolean;
  timerSeconds: number;
  timerRunning: boolean;
  onToggleHint: () => void;
  onGenerateNewExam: (mode: ExamGenMode) => void;
  onRetryWrongInExam: (wrongQuestions: QuizQuestion[], sourceExamId: number) => void;
  onGradingModeChange: (mode: GradingMode) => void;
  onOpenResetBank: () => void;
  onSelectAnswer: (optIdx: number) => void;
  onJumpQuestion: (idx: number) => void;
  onSubmitExam: () => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onJumpToWeakStep: (stepId: string) => void;
}

const QUESTION_MAP = new Map<number, QuizQuestion>(
  QUIZ_QUESTIONS.map((q) => [q.id, q])
);
const STEP_MAP = new Map(STEPS.map((s) => [s.id, s]));

export const QuizView: React.FC<QuizViewProps> = ({
  currentExam,
  examGenMode,
  gradingMode,
  seenIds,
  masteredIds,
  wrongIds,
  hintVisible,
  timerSeconds,
  timerRunning,
  onToggleHint,
  onGenerateNewExam,
  onRetryWrongInExam,
  onGradingModeChange,
  onOpenResetBank,
  onSelectAnswer,
  onJumpQuestion,
  onSubmitExam,
  onToggleTimer,
  onResetTimer,
  onJumpToWeakStep,
}) => {
  const summaryRef = useRef<HTMLDivElement>(null);

  const totalBank = QUIZ_QUESTIONS.length;
  const chTotals = useMemo(
    () => ({
      1: QUIZ_QUESTIONS.filter((q) => q.chapter === 1).length,
      2: QUIZ_QUESTIONS.filter((q) => q.chapter === 2).length,
      3: QUIZ_QUESTIONS.filter((q) => q.chapter === 3).length,
    }),
    []
  );

  const seenCount = seenIds.length;
  const masteredCount = masteredIds.length;
  const wrongCount = wrongIds.length;
  const coveragePct = Math.round((seenCount / totalBank) * 100);

  const timerDisplay = `${String(Math.floor(timerSeconds / 60)).padStart(
    2,
    '0'
  )}:${String(timerSeconds % 60).padStart(2, '0')}`;

  const totalItems = currentExam.items.length;
  const answeredCount = Object.keys(currentExam.answers).length;
  const liveCorrectCount = useMemo(() => {
    let c = 0;
    currentExam.items.forEach((it, idx) => {
      if (currentExam.answers[idx] === it.shuffledAns) c++;
    });
    return c;
  }, [currentExam.items, currentExam.answers]);

  const showLiveScore = gradingMode === 'instant' || currentExam.submitted;

  const summaryData = useMemo(() => {
    if (!currentExam.submitted || currentExam.items.length === 0) return null;

    let correct = 0;
    const chStats: Record<number, { c: number; t: number }> = {
      1: { c: 0, t: 0 },
      2: { c: 0, t: 0 },
      3: { c: 0, t: 0 },
    };
    const weakStepMap: Record<string, number> = {};
    const wrongInThisExam: QuizQuestion[] = [];

    currentExam.items.forEach((item, idx) => {
      const q = QUESTION_MAP.get(item.qId);
      if (!q) return;
      chStats[q.chapter].t += 1;
      if (currentExam.answers[idx] === item.shuffledAns) {
        correct += 1;
        chStats[q.chapter].c += 1;
      } else {
        weakStepMap[q.stepId] = (weakStepMap[q.stepId] || 0) + 1;
        wrongInThisExam.push(q);
      }
    });

    const total = currentExam.items.length;
    const score10 = ((correct / total) * 10).toFixed(2);
    const pct = Math.round((correct / total) * 100);
    const weakSteps = Object.entries(weakStepMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return { correct, total, score10, pct, chStats, weakSteps, wrongInThisExam };
  }, [currentExam]);

  const handleSubmitClick = () => {
    onSubmitExam();
    window.setTimeout(() => {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const genModes: Array<{ id: ExamGenMode; label: string }> = [
    { id: 'smart', label: 'Xen kẽ thông minh (50 câu)' },
    { id: 'fresh', label: '50 câu mới hoàn toàn' },
    { id: 'chapter1', label: `Riêng Chương 1 (50/${chTotals[1]})` },
    { id: 'chapter2', label: `Riêng Chương 2 (50/${chTotals[2]})` },
    { id: 'chapter3', label: `Riêng Chương 3 (50/${chTotals[3]})` },
    { id: 'wrong', label: `Ôn toàn bộ câu sai (${wrongCount})` },
  ];

  const curIdx = currentExam.currentIndex;
  const activeItem = currentExam.items[curIdx];
  const activeQuestion = activeItem ? QUESTION_MAP.get(activeItem.qId) : undefined;
  const activeStep = activeQuestion ? STEP_MAP.get(activeQuestion.stepId) : undefined;
  const chosen = currentExam.answers[curIdx];
  const isAnswered = chosen !== undefined;
  const revealFeedback =
    (gradingMode === 'instant' && isAnswered) || currentExam.submitted;
  const isCorrect = activeItem ? chosen === activeItem.shuffledAns : false;

  const tagMeta =
    activeItem?.tag === 'wrong'
      ? { text: 'Từng sai', cls: 'bg-orange-50 text-orange-700 border-orange-200' }
      : activeItem?.tag === 'review'
      ? { text: 'Ôn lại', cls: 'bg-blue-50 text-cobalt border-blue-200' }
      : {
          text: 'Câu mới',
          cls: 'bg-emerald-50 text-emeraldDeep border-emerald-200',
        };

  return (
    <section className="space-y-5 fade-in">
      {/* 1. Bank Coverage Tracker & Điều khiển Tạo bộ đề 50 câu mới */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-gray-100">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900">
                Luyện đề Trắc nghiệm SP1039 (Format 50 câu)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-crimson border border-red-200 text-xs font-bold">
                Bộ đề #{currentExam.id}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Độ phủ ngân hàng đề: {seenCount} / {totalBank} câu đã gặp •{' '}
              {masteredCount} câu đúng • {wrongCount} câu cần ôn lại
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenResetBank}
              className="px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-600 transition cursor-pointer"
            >
              Làm mới lịch sử ngân hàng câu
            </button>
            <button
              type="button"
              onClick={() => onGenerateNewExam(examGenMode)}
              className="px-4 py-2 rounded-xl bg-crimson hover:bg-crimsonDark text-white text-xs sm:text-sm font-bold transition shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Tạo bộ đề 50 câu mới</span>
            </button>
          </div>
        </div>

        {/* Thanh tiến độ độ phủ ngân hàng câu hỏi */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-gray-500">
            <span>
              Tiến độ phủ ngân hàng {totalBank} câu hỏi (C1: {chTotals[1]} • C2:{' '}
              {chTotals[2]} • C3: {chTotals[3]})
            </span>
            <span className="font-bold text-emeraldDeep">{coveragePct}%</span>
          </div>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden flex">
            <div
              className="bg-emeraldDeep h-full transition-all duration-300"
              style={{ width: `${(masteredCount / totalBank) * 100}%` }}
              title="Đã làm đúng"
            />
            <div
              className="bg-crimson h-full transition-all duration-300"
              style={{ width: `${(wrongCount / totalBank) * 100}%` }}
              title="Cần ôn lại"
            />
          </div>
        </div>

        {/* Bộ chọn chế độ bốc đề + Chế độ chấm điểm + Đồng hồ bấm giờ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-2 border-t border-gray-100">
          <div className="lg:col-span-6 space-y-1.5">
            <label className="block text-xs font-bold text-gray-700">
              Chế độ bốc đề 50 câu từ ngân hàng {totalBank} câu:
            </label>
            <div className="flex flex-wrap gap-1.5">
              {genModes.map((m) => {
                const isAct = m.id === examGenMode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onGenerateNewExam(m.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      isAct
                        ? 'bg-crimson text-white border-crimson shadow-xs'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700">
                Chế độ chấm điểm:
              </label>
              <div className="inline-flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                <button
                  type="button"
                  onClick={() => onGradingModeChange('instant')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    gradingMode === 'instant'
                      ? 'bg-white text-crimson shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Chấm tức thì
                </button>
                <button
                  type="button"
                  onClick={() => onGradingModeChange('exam')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    gradingMode === 'exam'
                      ? 'bg-white text-crimson shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Thi thử (Nộp mới chấm)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200">
              <button
                type="button"
                onClick={onResetTimer}
                className="text-xs font-semibold text-gray-700 hover:text-crimson flex items-center gap-1.5 cursor-pointer"
                title="Bấm để đặt lại 50:00"
              >
                <span>⏱</span>
                <span className="font-mono text-sm font-bold text-gray-900">
                  {timerDisplay}
                </span>
              </button>
              <button
                type="button"
                onClick={onToggleTimer}
                className="px-2 py-0.5 rounded-lg bg-white border border-gray-300 text-[11px] font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                {timerRunning ? 'Tạm dừng' : 'Bắt đầu'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Bảng tổng kết sau khi nộp/hoàn thành đề */}
      {summaryData && (
        <div
          ref={summaryRef}
          className="bg-white rounded-2xl border-2 border-emeraldDeep/40 shadow-md p-5 sm:p-6 space-y-5 fade-in"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-emeraldDeep border border-teal-200 text-xs font-bold">
                KẾT QUẢ BỘ ĐỀ #{currentExam.id}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mt-1.5">
                Điểm của bạn:{' '}
                <span className="text-crimson">{summaryData.score10} / 10</span>{' '}
                ({summaryData.correct}/{summaryData.total} câu đúng •{' '}
                {summaryData.pct}%)
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                {currentExam.label}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {summaryData.wrongInThisExam.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onRetryWrongInExam(
                      summaryData.wrongInThisExam,
                      currentExam.id
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-amber-50 text-amberGold border border-amber-200 hover:bg-amber-100 text-xs sm:text-sm font-bold transition cursor-pointer"
                >
                  Ôn lại {summaryData.wrongInThisExam.length} câu sai trong đề
                  này
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  onGenerateNewExam(examGenMode === 'wrong' ? 'smart' : examGenMode)
                }
                className="px-4 py-2.5 rounded-xl bg-crimson hover:bg-crimsonDark text-white text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer"
              >
                Tạo bộ đề 50 câu mới ngay →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[1, 2, 3].map((ch) => {
              const st = summaryData.chStats[ch];
              const chPct = st.t > 0 ? Math.round((st.c / st.t) * 100) : 0;
              const barColor =
                ch === 1
                  ? 'bg-crimson'
                  : ch === 2
                  ? 'bg-amberGold'
                  : 'bg-emeraldDeep';
              return (
                <div
                  key={ch}
                  className="p-3 rounded-xl bg-gray-50 border border-gray-200/80"
                >
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-gray-800">Chương {ch}</span>
                    <span className="text-gray-600">
                      {st.c}/{st.t} đúng ({chPct}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`${barColor} h-full`}
                      style={{ width: `${chPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {summaryData.weakSteps.length > 0 ? (
            <div className="p-4 rounded-xl bg-red-50/60 border border-red-200/80 space-y-2">
              <div className="text-xs font-bold text-crimson">
                Các Chuẩn đầu ra (CĐR) còn yếu trong đề này — bấm để quay lại
                Chế độ 1 ôn ngay:
              </div>
              <div className="flex flex-wrap gap-2">
                {summaryData.weakSteps.map(([sId, cnt]) => {
                  const sObj = STEP_MAP.get(sId);
                  return (
                    <button
                      key={sId}
                      type="button"
                      onClick={() => onJumpToWeakStep(sId)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-red-200 hover:bg-red-100 text-xs font-semibold text-gray-800 transition text-left cursor-pointer"
                    >
                      Bước {sId} (sai {cnt} câu):{' '}
                      {sObj ? `${sObj.title.slice(0, 38)}...` : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm font-semibold text-emeraldDeep">
              🎉 Xuất sắc! Bạn đã trả lời đúng tuyệt đối 100% câu hỏi trong bộ
              đề này!
            </div>
          )}
        </div>
      )}

      {/* 3. Thanh trạng thái nhanh của bộ đề hiện tại */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <span className="font-bold text-crimson">{currentExam.label}</span>
          <span className="text-gray-300">|</span>
          <span className="text-gray-600">
            Đã chọn:{' '}
            <strong className="text-gray-900">
              {totalItems === 0 ? '0/0' : `${answeredCount}/${totalItems}`}
            </strong>
          </span>
          {showLiveScore && totalItems > 0 && (
            <span className="text-gray-600">
              Đúng:{' '}
              <strong className="text-emeraldDeep">{liveCorrectCount}</strong> •
              Điểm:{' '}
              <strong className="text-amberGold">
                {((liveCorrectCount / totalItems) * 10).toFixed(2)}/10
              </strong>
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={totalItems === 0}
            onClick={handleSubmitClick}
            className="px-4 py-1.5 rounded-xl bg-emeraldDeep hover:bg-teal-800 disabled:opacity-40 text-white text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer"
          >
            Nộp bài & Xem tổng kết
          </button>
        </div>
      </div>

      {/* 4. Khu vực làm bài + Bảng điều hướng nhanh 50 câu */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6">
          {totalItems === 0 || !activeQuestion || !activeItem ? (
            <div className="text-center py-10 space-y-3">
              <div className="text-3xl">🎉</div>
              <h3 className="text-base font-bold text-gray-900">
                Không có câu làm sai nào cần ôn!
              </h3>
              <p className="text-sm text-gray-500">
                Bạn có thể tạo ngay một bộ đề 50 câu mới để tiếp tục luyện tập.
              </p>
              <button
                type="button"
                onClick={() => onGenerateNewExam('smart')}
                className="px-4 py-2.5 rounded-xl bg-crimson hover:bg-crimsonDark text-white text-sm font-bold cursor-pointer"
              >
                Tạo bộ đề 50 câu xen kẽ thông minh
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-red-50 text-crimson border border-red-200 text-xs font-bold">
                    Câu {curIdx + 1} / {totalItems}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
                    Chương {activeQuestion.chapter} • CĐR{' '}
                    {activeQuestion.stepId}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full border text-xs font-semibold ${tagMeta.cls}`}
                  >
                    {tagMeta.text}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onToggleHint}
                  className="px-3 py-1 rounded-xl bg-amber-50 text-amberGold border border-amber-200 hover:bg-amber-100 text-xs font-semibold transition cursor-pointer"
                >
                  {hintVisible ? 'Ẩn gợi ý' : '💡 Gợi ý khi bí'}
                </button>
              </div>

              {activeStep && (
                <div className="text-xs text-gray-500 mt-2">
                  Chuyên đề: {activeStep.title}
                </div>
              )}

              <h3 className="text-base sm:text-lg font-bold text-gray-900 mt-3 leading-snug">
                {activeQuestion.q}
              </h3>

              {hintVisible && (
                <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 fade-in">
                  <strong>Gợi ý tư duy:</strong> {activeQuestion.hint}
                </div>
              )}

              <div className="mt-4 space-y-2.5">
                {activeItem.shuffledOpts.map((optText, optIdx) => {
                  const letter = ['A', 'B', 'C', 'D'][optIdx];
                  let btnCls =
                    'border-gray-200 bg-white hover:bg-gray-50 text-gray-800';
                  if (revealFeedback) {
                    if (optIdx === activeItem.shuffledAns) {
                      btnCls =
                        'border-emeraldDeep bg-teal-50 text-emeraldDeep font-semibold';
                    } else if (
                      optIdx === chosen &&
                      chosen !== activeItem.shuffledAns
                    ) {
                      btnCls =
                        'border-crimson bg-red-50 text-crimson font-semibold';
                    } else {
                      btnCls = 'border-gray-200 bg-gray-50 text-gray-400';
                    }
                  } else if (optIdx === chosen) {
                    btnCls =
                      'border-cobalt bg-blue-50 text-cobalt font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => onSelectAnswer(optIdx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition flex items-start gap-3 cursor-pointer ${btnCls}`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-black/5 flex items-center justify-center font-bold text-xs shrink-0">
                        {letter}
                      </span>
                      <span className="leading-snug">{optText}</span>
                    </button>
                  );
                })}
              </div>

              {revealFeedback && (
                <div
                  className={`mt-4 p-4 rounded-xl border fade-in ${
                    isCorrect
                      ? 'bg-teal-50 border-teal-200 text-teal-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  <div className="font-bold text-sm mb-1">
                    {isAnswered
                      ? isCorrect
                        ? '✔ Chính xác!'
                        : '✘ Chưa chính xác.'
                      : '⚠ Bạn chưa chọn đáp án cho câu này.'}
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong>Giải thích chi tiết:</strong>{' '}
                    {activeQuestion.explain}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 mt-5 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={curIdx === 0}
                    onClick={() => onJumpQuestion(curIdx - 1)}
                    className="px-3.5 py-2 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                  >
                    ← Câu trước
                  </button>
                  <button
                    type="button"
                    disabled={curIdx === totalItems - 1}
                    onClick={() => onJumpQuestion(curIdx + 1)}
                    className="px-3.5 py-2 rounded-xl bg-crimson hover:bg-crimsonDark text-white text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    Câu tiếp →
                  </button>
                </div>
                {curIdx === totalItems - 1 && !currentExam.submitted && (
                  <button
                    type="button"
                    onClick={handleSubmitClick}
                    className="px-4 py-2 rounded-xl bg-emeraldDeep hover:bg-teal-800 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
                  >
                    Nộp bài & Xem tổng kết ✔
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Bảng điều hướng 50 câu */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sticky top-24">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-900">
              Bảng điều hướng đề thi
            </h3>
            <span className="text-xs font-semibold text-gray-500">
              {totalItems} câu
            </span>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 max-h-96 overflow-y-auto pr-1">
            {currentExam.items.map((item, idx) => {
              const ans = currentExam.answers[idx];
              const isCurrent = idx === currentExam.currentIndex;
              let cls =
                'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200';
              if (ans !== undefined) {
                if (gradingMode === 'instant' || currentExam.submitted) {
                  cls =
                    ans === item.shuffledAns
                      ? 'bg-emeraldDeep text-white border-emeraldDeep'
                      : 'bg-crimson text-white border-crimson';
                } else {
                  cls = 'bg-blue-100 text-cobalt border-cobalt font-bold';
                }
              }
              if (isCurrent) cls += ' ring-2 ring-cobalt ring-offset-1';

              return (
                <button
                  key={`${item.qId}-${idx}`}
                  type="button"
                  onClick={() => onJumpQuestion(idx)}
                  className={`h-9 rounded-lg border text-xs font-bold transition cursor-pointer ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-gray-100 text-[11px] text-gray-500">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-emeraldDeep" />
              Đúng
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-crimson" />
              Sai
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-blue-100 border border-cobalt" />
              Đã chọn (Thi thử)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-gray-100 border border-gray-300" />
              Chưa làm
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
