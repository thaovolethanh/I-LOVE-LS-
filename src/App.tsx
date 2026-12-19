import { useCallback, useEffect, useRef, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { Header } from './components/Header';
import { NotebookDrawer } from './components/NotebookDrawer';
import { QuizView } from './components/QuizView';
import { MobileSidebarDrawer, StudySidebar } from './components/StudySidebar';
import { StudyView } from './components/StudyView';
import { QUIZ_QUESTIONS, STEPS } from './data/sp1039Data';
import type {
  AppMode,
  ExamGenMode,
  GradingMode,
  QuizQuestion,
  StepItem,
  StepRating,
  StudyState,
  ToastMessage,
} from './types';
import {
  buildNotesExportText,
  buildShuffledExamItem,
  createDefaultState,
  createExam,
  loadState,
  saveState,
  shuffleArray,
} from './utils/studyUtils';

const INITIAL_TIMER_SECONDS = 50 * 60;

export default function App() {
  const [state, setState] = useState<StudyState>(() => {
    const loaded = loadState();
    if (!loaded.currentExam) {
      const { exam } = createExam(loaded.examGenMode, loaded);
      loaded.currentExam = exam;
      loaded.attemptCount = exam.id;
      saveState(loaded);
    }
    return loaded;
  });

  const [thinkingStage, setThinkingStage] = useState(0);
  const [quizHintVisible, setQuizHintVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [resetAllOpen, setResetAllOpen] = useState(false);
  const [resetBankOpen, setResetBankOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [timerSeconds, setTimerSeconds] = useState(INITIAL_TIMER_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  const toastSeqRef = useRef(0);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'info') => {
      toastSeqRef.current += 1;
      const id = toastSeqRef.current;
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2600);
    },
    []
  );

  // Persist every state change to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleSubmitExam = useCallback(() => {
    setTimerRunning(false);
    setState((prev) => {
      const exam = prev.currentExam;
      if (!exam || exam.items.length === 0) return prev;

      const seenSet = new Set(prev.seenIds);
      const masteredSet = new Set(prev.masteredIds);
      const wrongSet = new Set(prev.wrongIds);

      exam.items.forEach((item, idx) => {
        const chosen = exam.answers[idx];
        if (chosen === undefined) return;
        seenSet.add(item.qId);
        if (chosen === item.shuffledAns) {
          masteredSet.add(item.qId);
          wrongSet.delete(item.qId);
        } else {
          wrongSet.add(item.qId);
          masteredSet.delete(item.qId);
        }
      });

      return {
        ...prev,
        seenIds: Array.from(seenSet),
        masteredIds: Array.from(masteredSet),
        wrongIds: Array.from(wrongSet),
        currentExam: { ...exam, submitted: true },
      };
    });
    showToast('Đã nộp bài và hoàn tất chấm điểm!', 'success');
  }, [showToast]);

  // Countdown timer effect
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev > 1) return prev - 1;
        setTimerRunning(false);
        showToast('Hết giờ làm bài 50 phút!', 'warning');
        handleSubmitExam();
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, showToast, handleSubmitExam]);

  const masteredStepsCount = STEPS.filter(
    (s) => state.stepRatings[s.id] === 'mastered'
  ).length;
  const totalNotesCount =
    Object.values(state.stepNotes).filter((v) => v && v.trim().length > 0)
      .length + state.freeNotes.length;

  const currentStepIdx = Math.max(
    0,
    STEPS.findIndex((s) => s.id === state.currentStepId)
  );
  const currentStep = STEPS[currentStepIdx] || STEPS[0];

  const handleModeChange = (mode: AppMode) => {
    setState((prev) => ({ ...prev, mode }));
  };

  const handleSelectStep = (stepId: string) => {
    setState((prev) => ({ ...prev, currentStepId: stepId }));
    setThinkingStage(0);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMiniCheck = (key: string, optIdx: number) => {
    setState((prev) => ({
      ...prev,
      miniCheckAnswers: { ...prev.miniCheckAnswers, [key]: optIdx },
    }));
  };

  const handleResetMiniCheck = (step: StepItem) => {
    setState((prev) => {
      const nextMini = { ...prev.miniCheckAnswers };
      step.miniCheck.forEach((_, idx) => {
        delete nextMini[`${step.id}_${idx}`];
      });
      return { ...prev, miniCheckAnswers: nextMini };
    });
    showToast('Đã đặt lại 2 câu kiểm tra nhanh của bước này.', 'info');
  };

  const handleSetRating = (stepId: string, rating: StepRating) => {
    setState((prev) => ({
      ...prev,
      stepRatings: { ...prev.stepRatings, [stepId]: rating },
    }));
    const labels: Record<StepRating, string> = {
      mastered: 'Đã nắm vững',
      partial: 'Tạm hiểu',
      unclear: 'Chưa rõ',
    };
    showToast(
      `Đã đánh dấu Bước ${stepId}: ${labels[rating]}`,
      rating === 'mastered' ? 'success' : 'info'
    );
  };

  const handleUpdateStepNote = (stepId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      stepNotes: { ...prev.stepNotes, [stepId]: text },
    }));
  };

  const handleAddFreeNote = (text: string) => {
    setState((prev) => ({
      ...prev,
      freeNotes: [{ id: Date.now(), text }, ...prev.freeNotes],
    }));
    showToast('Đã thêm ghi chú tự do mới!', 'success');
  };

  const handleDeleteFreeNote = (id: number) => {
    setState((prev) => ({
      ...prev,
      freeNotes: prev.freeNotes.filter((n) => n.id !== id),
    }));
  };

  const handleCopyNotes = async () => {
    const text = buildNotesExportText(state);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('Đã sao chép toàn bộ ghi chú vào bộ nhớ tạm!', 'success');
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) {
          showToast('Đã sao chép toàn bộ ghi chú vào bộ nhớ tạm!', 'success');
        } else {
          showToast(
            'Không thể tự động sao chép, bạn hãy dùng nút Tải xuống (.txt).',
            'warning'
          );
        }
      } catch {
        showToast(
          'Trình duyệt hạn chế sao chép, bạn hãy dùng nút Tải xuống (.txt).',
          'warning'
        );
      }
    }
  };

  const handleDownloadNotes = () => {
    const content = buildNotesExportText(state);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'So_tay_Lich_su_Dang_SP1039.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file ghi chú (.txt)!', 'success');
  };

  const handleGenerateNewExam = (mode: ExamGenMode, switchToQuiz = false) => {
    setState((prev) => {
      const { exam, toastMsg, toastType } = createExam(mode, prev);
      window.setTimeout(() => showToast(toastMsg, toastType), 0);
      return {
        ...prev,
        mode: switchToQuiz ? 'quiz' : prev.mode,
        examGenMode: mode,
        attemptCount: Math.max(prev.attemptCount, exam.id),
        currentExam: exam,
      };
    });
    setQuizHintVisible(false);
    setTimerRunning(false);
    setTimerSeconds(INITIAL_TIMER_SECONDS);
    if (switchToQuiz) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryWrongInExam = (
    wrongQuestions: QuizQuestion[],
    sourceExamId: number
  ) => {
    setState((prev) => {
      const nextId = prev.attemptCount + 1;
      const items = shuffleArray(wrongQuestions).map((q) =>
        buildShuffledExamItem(q, prev.seenIds, prev.wrongIds)
      );
      return {
        ...prev,
        attemptCount: nextId,
        currentExam: {
          id: nextId,
          mode: 'wrong',
          label: `Ôn lại ${wrongQuestions.length} câu sai từ Bộ đề #${sourceExamId}`,
          items,
          answers: {},
          submitted: false,
          currentIndex: 0,
        },
      };
    });
    setQuizHintVisible(false);
    showToast(
      `Đang ôn lại ${wrongQuestions.length} câu làm sai trong đề vừa rồi!`,
      'info'
    );
  };

  const handleGradingModeChange = (gradingMode: GradingMode) => {
    setState((prev) => ({ ...prev, gradingMode }));
    showToast(
      gradingMode === 'instant'
        ? 'Đã chuyển sang chế độ Chấm tức thì từng câu.'
        : 'Đã chuyển sang chế độ Thi thử (Nộp bài mới chấm điểm).',
      'info'
    );
  };

  const handleSelectQuizAnswer = (optIdx: number) => {
    setState((prev) => {
      const exam = prev.currentExam;
      if (!exam || exam.submitted) return prev;
      const curIdx = exam.currentIndex;
      const item = exam.items[curIdx];
      if (!item) return prev;

      const nextAnswers = { ...exam.answers, [curIdx]: optIdx };
      let nextSeen = prev.seenIds;
      let nextMastered = prev.masteredIds;
      let nextWrong = prev.wrongIds;

      if (prev.gradingMode === 'instant') {
        const isCorrect = optIdx === item.shuffledAns;
        if (!nextSeen.includes(item.qId)) nextSeen = [...nextSeen, item.qId];
        if (isCorrect) {
          if (!nextMastered.includes(item.qId))
            nextMastered = [...nextMastered, item.qId];
          nextWrong = nextWrong.filter((id) => id !== item.qId);
        } else {
          if (!nextWrong.includes(item.qId)) nextWrong = [...nextWrong, item.qId];
          nextMastered = nextMastered.filter((id) => id !== item.qId);
        }
      }

      return {
        ...prev,
        seenIds: nextSeen,
        masteredIds: nextMastered,
        wrongIds: nextWrong,
        currentExam: { ...exam, answers: nextAnswers },
      };
    });
  };

  const handleJumpQuestion = (idx: number) => {
    setState((prev) => {
      if (!prev.currentExam) return prev;
      return {
        ...prev,
        currentExam: { ...prev.currentExam, currentIndex: idx },
      };
    });
    setQuizHintVisible(false);
  };

  const handleJumpToWeakStep = (stepId: string) => {
    setState((prev) => ({
      ...prev,
      mode: 'study',
      currentStepId: stepId,
    }));
    setThinkingStage(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmResetAll = () => {
    const def = createDefaultState();
    const { exam } = createExam('smart', def);
    def.currentExam = exam;
    def.attemptCount = exam.id;
    setState(def);
    setThinkingStage(0);
    setQuizHintVisible(false);
    setTimerRunning(false);
    setTimerSeconds(INITIAL_TIMER_SECONDS);
    setResetAllOpen(false);
    showToast('Đã đặt lại toàn bộ tiến độ học tập!', 'info');
  };

  const handleConfirmResetBank = () => {
    setState((prev) => {
      const cleanBase: StudyState = {
        ...prev,
        seenIds: [],
        masteredIds: [],
        wrongIds: [],
        attemptCount: 0,
        currentExam: null,
      };
      const { exam } = createExam('smart', cleanBase);
      return {
        ...cleanBase,
        attemptCount: exam.id,
        currentExam: exam,
      };
    });
    setQuizHintVisible(false);
    setTimerRunning(false);
    setTimerSeconds(INITIAL_TIMER_SECONDS);
    setResetBankOpen(false);
    showToast(
      `Đã làm mới lịch sử ngân hàng ${QUIZ_QUESTIONS.length} câu và tạo bộ đề #1 mới!`,
      'success'
    );
  };

  const toastColorMap: Record<ToastMessage['type'], string> = {
    success: 'bg-emeraldDeep text-white',
    error: 'bg-crimson text-white',
    warning: 'bg-amberGold text-white',
    info: 'bg-gray-900 text-white',
  };

  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-red-100 selection:text-crimson">
      <Header
        mode={state.mode}
        masteredCount={masteredStepsCount}
        totalSteps={STEPS.length}
        seenCount={state.seenIds.length}
        totalQuiz={QUIZ_QUESTIONS.length}
        totalNotes={totalNotesCount}
        onModeChange={handleModeChange}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenNotebook={() => setNotebookOpen(true)}
        onOpenReset={() => setResetAllOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5">
        {state.mode === 'study' ? (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <StudySidebar
              currentStepId={state.currentStepId}
              stepRatings={state.stepRatings}
              stepNotes={state.stepNotes}
              masteredCount={masteredStepsCount}
              onSelectStep={handleSelectStep}
            />
            <StudyView
              step={currentStep}
              stepIndex={currentStepIdx}
              miniCheckAnswers={state.miniCheckAnswers}
              currentRating={state.stepRatings[currentStep.id]}
              noteValue={state.stepNotes[currentStep.id] || ''}
              thinkingStage={thinkingStage}
              onThinkingStageChange={setThinkingStage}
              onSelectMiniCheck={handleSelectMiniCheck}
              onResetMiniCheck={handleResetMiniCheck}
              onSetRating={handleSetRating}
              onUpdateNote={handleUpdateStepNote}
              onSelectStep={handleSelectStep}
              onJumpToChapterQuiz={(ch) =>
                handleGenerateNewExam(`chapter${ch}` as ExamGenMode, true)
              }
            />
          </section>
        ) : (
          state.currentExam && (
            <QuizView
              currentExam={state.currentExam}
              examGenMode={state.examGenMode}
              gradingMode={state.gradingMode}
              seenIds={state.seenIds}
              masteredIds={state.masteredIds}
              wrongIds={state.wrongIds}
              hintVisible={quizHintVisible}
              timerSeconds={timerSeconds}
              timerRunning={timerRunning}
              onToggleHint={() => setQuizHintVisible((v) => !v)}
              onGenerateNewExam={(mode) => handleGenerateNewExam(mode, false)}
              onRetryWrongInExam={handleRetryWrongInExam}
              onGradingModeChange={handleGradingModeChange}
              onOpenResetBank={() => setResetBankOpen(true)}
              onSelectAnswer={handleSelectQuizAnswer}
              onJumpQuestion={handleJumpQuestion}
              onSubmitExam={handleSubmitExam}
              onToggleTimer={() => setTimerRunning((v) => !v)}
              onResetTimer={() => {
                setTimerRunning(false);
                setTimerSeconds(INITIAL_TIMER_SECONDS);
              }}
              onJumpToWeakStep={handleJumpToWeakStep}
            />
          )
        )}
      </main>

      <MobileSidebarDrawer
        isOpen={mobileMenuOpen}
        currentStepId={state.currentStepId}
        stepRatings={state.stepRatings}
        stepNotes={state.stepNotes}
        onSelectStep={handleSelectStep}
        onClose={() => setMobileMenuOpen(false)}
      />

      <NotebookDrawer
        isOpen={notebookOpen}
        stepNotes={state.stepNotes}
        freeNotes={state.freeNotes}
        onClose={() => setNotebookOpen(false)}
        onUpdateStepNote={handleUpdateStepNote}
        onAddFreeNote={handleAddFreeNote}
        onDeleteFreeNote={handleDeleteFreeNote}
        onCopyAll={handleCopyNotes}
        onDownload={handleDownloadNotes}
      />

      <ConfirmModal
        isOpen={resetAllOpen}
        variant="danger"
        title="Đặt lại toàn bộ tiến độ học tập?"
        description="Hành động này sẽ xóa toàn bộ trạng thái tự đánh giá 21 bước, kết quả 42 câu kiểm tra nhanh, lịch sử toàn bộ ngân hàng câu hỏi trắc nghiệm và sổ tay ghi chú đã lưu trên trình duyệt này."
        confirmLabel="Xác nhận đặt lại"
        onCancel={() => setResetAllOpen(false)}
        onConfirm={handleConfirmResetAll}
      />

      <ConfirmModal
        isOpen={resetBankOpen}
        variant="warning"
        title={`Làm mới lịch sử ngân hàng ${QUIZ_QUESTIONS.length} câu?`}
        description={`Hành động này chỉ đặt lại danh sách câu đã gặp, câu đã đúng và câu sai của ngân hàng ${QUIZ_QUESTIONS.length} câu để bạn bắt đầu xoay vòng mới (giữ nguyên toàn bộ tiến độ Chế độ 1 và Sổ tay ghi chú).`}
        confirmLabel="Xác nhận làm mới"
        onCancel={() => setResetBankOpen(false)}
        onConfirm={handleConfirmResetBank}
      />

      {/* Toast Notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto px-4 py-2.5 rounded-xl shadow-lg text-xs sm:text-sm font-medium fade-in ${
              toastColorMap[t.type]
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
