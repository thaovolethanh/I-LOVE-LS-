import React, { useEffect, useState } from 'react';
import { STEPS } from '../data/sp1039Data';
import type { StepItem, StepRating } from '../types';
import { FormattedText } from './FormattedText';

interface StudyViewProps {
  step: StepItem;
  stepIndex: number;
  miniCheckAnswers: Record<string, number>;
  currentRating: StepRating | undefined;
  noteValue: string;
  thinkingStage: number;
  onThinkingStageChange: (stage: number) => void;
  onSelectMiniCheck: (key: string, optIdx: number) => void;
  onResetMiniCheck: (step: StepItem) => void;
  onSetRating: (stepId: string, rating: StepRating) => void;
  onUpdateNote: (stepId: string, text: string) => void;
  onSelectStep: (stepId: string) => void;
  onJumpToChapterQuiz: (chapter: number) => void;
}

const LEVEL_COLORS: Record<string, string> = {
  'Cơ bản': 'bg-blue-50 text-cobalt border-blue-200',
  'Trung cấp': 'bg-amber-50 text-amberGold border-amber-200',
  'Vận dụng cao': 'bg-red-50 text-crimson border-red-200',
};

export const StudyView: React.FC<StudyViewProps> = ({
  step,
  stepIndex,
  miniCheckAnswers,
  currentRating,
  noteValue,
  thinkingStage,
  onThinkingStageChange,
  onSelectMiniCheck,
  onResetMiniCheck,
  onSetRating,
  onUpdateNote,
  onSelectStep,
  onJumpToChapterQuiz,
}) => {
  const prevStep = stepIndex > 0 ? STEPS[stepIndex - 1] : null;
  const nextStep = stepIndex < STEPS.length - 1 ? STEPS[stepIndex + 1] : null;

  const [saveLabel, setSaveLabel] = useState<'Đã tự động lưu' | 'Đang lưu...'>(
    'Đã tự động lưu'
  );

  useEffect(() => {
    setSaveLabel('Đã tự động lưu');
  }, [step.id]);

  const handleNoteChange = (val: string) => {
    setSaveLabel('Đang lưu...');
    onUpdateNote(step.id, val);
    window.setTimeout(() => setSaveLabel('Đã tự động lưu'), 260);
  };

  return (
    <div className="lg:col-span-8 xl:col-span-9 space-y-5 fade-in" key={step.id}>
      {/* Thẻ tiêu đề & kiến thức cốt lõi */}
      <article className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-full bg-red-50 text-crimson border border-red-200 text-xs font-bold">
            Chương {step.chapter} • Bước {step.id}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full border text-xs font-semibold ${
              LEVEL_COLORS[step.level] || ''
            }`}
          >
            {step.level}
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
          {step.title}
        </h2>

        <div className="mt-4 space-y-2.5 text-sm text-gray-700 leading-relaxed">
          {step.summary.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson mt-2 shrink-0" />
              <div>
                <FormattedText text={item} />
              </div>
            </div>
          ))}
        </div>

        {/* Bảng so sánh (nếu có) */}
        {step.table && (
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
            <div className="bg-gray-50 px-4 py-2 text-xs font-bold text-gray-800 border-b border-gray-200">
              {step.table.title}
            </div>
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-gray-50/70 text-gray-700 border-b border-gray-200">
                <tr>
                  {step.table.headers.map((h, idx) => (
                    <th key={idx} className="px-3.5 py-2.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {step.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-gray-50/60">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 align-top ${
                          cIdx === 0
                            ? 'font-semibold text-gray-900 whitespace-nowrap'
                            : 'text-gray-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </article>

      {/* Liên hệ thực tiễn & Đời sống sinh viên */}
      <div className="bg-amber-50/70 rounded-2xl border border-amber-200/80 p-4 sm:p-5 flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amberGold/15 text-amberGold flex items-center justify-center shrink-0 font-bold text-base">
          💡
        </div>
        <div>
          <h3 className="text-sm font-bold text-amberGold">
            Liên hệ thực tiễn & Đời sống sinh viên
          </h3>
          <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-relaxed">
            {step.practice}
          </p>
        </div>
      </div>

      {/* Khối Tư duy từng nấc */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-gray-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cobalt" />
            Tư duy từng nấc (Gợi ý mở dần)
          </h3>
          {thinkingStage > 0 && (
            <button
              type="button"
              onClick={() => onThinkingStageChange(0)}
              className="text-xs font-semibold text-gray-500 hover:text-crimson underline cursor-pointer"
            >
              Thu gọn để tự nhẩm lại
            </button>
          )}
        </div>
        <p className="text-sm font-medium text-gray-800 bg-gray-50 p-3.5 rounded-xl border border-gray-200/80">
          {step.thinking.question}
        </p>
        <div className="space-y-2">
          {thinkingStage >= 1 && (
            <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-gray-800 fade-in">
              <span className="font-bold text-amberGold">Gợi ý 1:</span>{' '}
              {step.thinking.hints[0]}
            </div>
          )}
          {thinkingStage >= 2 && (
            <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200 text-xs sm:text-sm text-gray-800 fade-in">
              <span className="font-bold text-cobalt">Gợi ý 2:</span>{' '}
              {step.thinking.hints[1]}
            </div>
          )}
          {thinkingStage >= 3 && (
            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs sm:text-sm text-gray-900 fade-in">
              <span className="font-bold text-emeraldDeep">
                Lời giải & Kết luận:
              </span>{' '}
              {step.thinking.answer}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {thinkingStage === 0 && (
            <button
              type="button"
              onClick={() => onThinkingStageChange(1)}
              className="px-3.5 py-2 rounded-xl bg-amber-50 text-amberGold border border-amber-200 hover:bg-amber-100 text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              Xem Gợi ý 1
            </button>
          )}
          {thinkingStage === 1 && (
            <button
              type="button"
              onClick={() => onThinkingStageChange(2)}
              className="px-3.5 py-2 rounded-xl bg-blue-50 text-cobalt border border-blue-200 hover:bg-blue-100 text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              Xem Gợi ý 2
            </button>
          )}
          {thinkingStage === 2 && (
            <button
              type="button"
              onClick={() => onThinkingStageChange(3)}
              className="px-3.5 py-2 rounded-xl bg-teal-50 text-emeraldDeep border border-teal-200 hover:bg-teal-100 text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              Xem Lời giải & Kết luận
            </button>
          )}
        </div>
      </div>

      {/* Khối Kiểm tra nhanh tại chỗ */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-bold text-gray-900">
            Kiểm tra nhanh tại chỗ (2 câu)
          </h3>
          <button
            type="button"
            onClick={() => onResetMiniCheck(step)}
            className="text-xs font-semibold text-gray-500 hover:text-crimson cursor-pointer"
          >
            Làm lại mini-check
          </button>
        </div>
        <div className="space-y-3">
          {step.miniCheck.map((mc, idx) => {
            const key = `${step.id}_${idx}`;
            const chosen = miniCheckAnswers[key];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === mc.answer;

            return (
              <div
                key={key}
                className="p-4 rounded-xl bg-gray-50/70 border border-gray-200 space-y-2.5"
              >
                <div className="text-xs sm:text-sm font-semibold text-gray-900">
                  Câu {idx + 1}: {mc.q}
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {mc.options.map((opt, optIdx) => {
                    let btnCls =
                      'border-gray-200 bg-white hover:bg-gray-50 text-gray-800';
                    if (isAnswered) {
                      if (optIdx === mc.answer) {
                        btnCls =
                          'border-emeraldDeep bg-teal-50 text-emeraldDeep font-semibold';
                      } else if (optIdx === chosen && chosen !== mc.answer) {
                        btnCls =
                          'border-crimson bg-red-50 text-crimson font-semibold';
                      } else {
                        btnCls = 'border-gray-200 bg-gray-50 text-gray-400';
                      }
                    }
                    const letter = ['A', 'B', 'C', 'D'][optIdx];
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => onSelectMiniCheck(key, optIdx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 cursor-pointer ${btnCls}`}
                      >
                        <span className="font-bold shrink-0">{letter}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div
                    className={`p-3 rounded-xl text-xs sm:text-sm fade-in ${
                      isCorrect
                        ? 'bg-teal-50 text-emeraldDeep border border-teal-200'
                        : 'bg-red-50 text-crimson border border-red-200'
                    }`}
                  >
                    <strong>
                      {isCorrect ? 'Chính xác!' : 'Chưa đúng.'}
                    </strong>{' '}
                    {mc.explain}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Thanh Tự đánh giá mức độ hiểu & Ghi chú nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900">
              Tự đánh giá mức độ hiểu
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Đồng bộ trạng thái màu lên mục lục & tính % tiến độ.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-3.5">
            <button
              type="button"
              onClick={() => onSetRating(step.id, 'unclear')}
              className={`py-2.5 px-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                currentRating === 'unclear'
                  ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
                  : 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100'
              }`}
            >
              Chưa rõ
            </button>
            <button
              type="button"
              onClick={() => onSetRating(step.id, 'partial')}
              className={`py-2.5 px-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                currentRating === 'partial'
                  ? 'bg-cobalt text-white border-blue-800 shadow-sm'
                  : 'bg-blue-50 text-cobalt border-blue-200 hover:bg-blue-100'
              }`}
            >
              Tạm hiểu
            </button>
            <button
              type="button"
              onClick={() => onSetRating(step.id, 'mastered')}
              className={`py-2.5 px-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                currentRating === 'mastered'
                  ? 'bg-emeraldDeep text-white border-teal-800 shadow-sm'
                  : 'bg-teal-50 text-emeraldDeep border-teal-200 hover:bg-teal-100'
              }`}
            >
              Đã nắm vững
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="step-note-textarea"
              className="text-sm font-bold text-gray-900"
            >
              Ghi chú nhanh cho mục {step.id}
            </label>
            <span className="text-[11px] text-emeraldDeep font-medium">
              {saveLabel}
            </span>
          </div>
          <textarea
            id="step-note-textarea"
            rows={3}
            value={noteValue}
            onChange={(e) => handleNoteChange(e.target.value)}
            placeholder="Ghi lại từ khóa, mốc năm hoặc mẹo nhớ riêng của bạn..."
            className="w-full p-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-crimson/30 resize-none"
          />
        </div>
      </div>

      {/* Điều hướng Bước trước / Bước sau / Làm trắc nghiệm chuyên đề */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevStep}
            onClick={() => prevStep && onSelectStep(prevStep.id)}
            className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            ← Bước trước
          </button>
          <button
            type="button"
            disabled={!nextStep}
            onClick={() => nextStep && onSelectStep(nextStep.id)}
            className="px-4 py-2.5 rounded-xl bg-crimson hover:bg-crimsonDark text-white text-xs sm:text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed shadow-sm cursor-pointer"
          >
            Bước tiếp theo →
          </button>
        </div>
        <button
          type="button"
          onClick={() => onJumpToChapterQuiz(step.chapter)}
          className="px-4 py-2.5 rounded-xl bg-blue-50 text-cobalt border border-blue-200 hover:bg-blue-100 text-xs sm:text-sm font-semibold transition cursor-pointer"
        >
          Làm trắc nghiệm chuyên đề {step.id} →
        </button>
      </div>
    </div>
  );
};
