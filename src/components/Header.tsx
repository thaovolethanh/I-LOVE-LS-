import React from 'react';
import { BookOpen, Menu, RotateCcw } from 'lucide-react';
import type { AppMode } from '../types';

interface HeaderProps {
  mode: AppMode;
  masteredCount: number;
  totalSteps: number;
  seenCount: number;
  totalQuiz: number;
  totalNotes: number;
  onModeChange: (mode: AppMode) => void;
  onOpenMobileMenu: () => void;
  onOpenNotebook: () => void;
  onOpenReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  masteredCount,
  totalSteps,
  seenCount,
  totalQuiz,
  totalNotes,
  onModeChange,
  onOpenMobileMenu,
  onOpenNotebook,
  onOpenReset,
}) => {
  const pct = Math.round((masteredCount / totalSteps) * 100);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Logo & Tiêu đề */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 cursor-pointer"
            aria-label="Mở mục lục"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="w-9 h-9 rounded-xl bg-crimson text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
            SP
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-gray-900 leading-tight">
              Ôn thi Lịch sử Đảng CSVN (SP1039)
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 text-emeraldDeep font-medium border border-teal-200">
                {pct}% nắm vững ({masteredCount}/{totalSteps})
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-cobalt font-medium border border-blue-200">
                Ngân hàng: {seenCount}/{totalQuiz}
              </span>
            </div>
          </div>
        </div>

        {/* Segmented Control chuyển chế độ */}
        <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200 order-3 lg:order-2 w-full lg:w-auto justify-center">
          <button
            type="button"
            onClick={() => onModeChange('study')}
            className={`flex-1 lg:flex-none px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              mode === 'study'
                ? 'bg-crimson text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Ôn tập từng bước + Kiểm tra nhanh
          </button>
          <button
            type="button"
            onClick={() => onModeChange('quiz')}
            className={`flex-1 lg:flex-none px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              mode === 'quiz'
                ? 'bg-crimson text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Trắc nghiệm 50 câu (Ngân hàng {totalQuiz})
          </button>
        </div>

        {/* Hành động nhanh: Sổ tay & Đặt lại */}
        <div className="flex items-center gap-2 order-2 lg:order-3">
          <button
            type="button"
            onClick={onOpenNotebook}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amberGold border border-amber-200 hover:bg-amber-100 text-xs sm:text-sm font-semibold transition cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Sổ tay ghi chú</span>
            <span className="px-1.5 py-0.5 rounded-full bg-amberGold text-white text-[11px] leading-none">
              {totalNotes}
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-gray-600 border border-gray-200 hover:bg-red-50 hover:text-crimson hover:border-red-200 text-xs sm:text-sm font-medium transition cursor-pointer"
            title="Đặt lại toàn bộ tiến độ"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden md:inline">Đặt lại</span>
          </button>
        </div>
      </div>
    </header>
  );
};
