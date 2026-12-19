import React from 'react';
import { X } from 'lucide-react';
import { CHAPTERS, STEPS } from '../data/sp1039Data';
import type { StepRating } from '../types';

interface SidebarListProps {
  currentStepId: string;
  stepRatings: Record<string, StepRating>;
  stepNotes: Record<string, string>;
  onSelectStep: (stepId: string) => void;
}

const SidebarList: React.FC<SidebarListProps> = ({
  currentStepId,
  stepRatings,
  stepNotes,
  onSelectStep,
}) => {
  return (
    <>
      {CHAPTERS.map((ch) => {
        const chSteps = STEPS.filter((s) => s.chapter === ch.id);
        return (
          <div key={ch.id}>
            <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-crimson bg-red-50/50 rounded-lg mb-1">
              Chương {ch.id}
            </div>
            <div className="space-y-1">
              {chSteps.map((s) => {
                const isActive = s.id === currentStepId;
                const rating = stepRatings[s.id];
                let dotClass = 'bg-gray-300';
                if (rating === 'mastered') dotClass = 'bg-emeraldDeep';
                else if (rating === 'partial') dotClass = 'bg-cobalt';
                else if (rating === 'unclear') dotClass = 'bg-orange-500';

                const hasNote = Boolean(
                  stepNotes[s.id] && stepNotes[s.id].trim().length > 0
                );

                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onSelectStep(s.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition flex items-start gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-red-50 text-crimson font-semibold border border-red-200'
                        : 'text-gray-700 hover:bg-gray-100 border border-transparent'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${dotClass}`}
                    />
                    <span className="flex-1 leading-snug">
                      <span className="font-bold">Bước {s.id}:</span> {s.title}
                    </span>
                    {hasNote && (
                      <span
                        className="text-amberGold text-[10px] shrink-0"
                        title="Có ghi chú"
                      >
                        ✎
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
};

interface StudySidebarProps {
  currentStepId: string;
  stepRatings: Record<string, StepRating>;
  stepNotes: Record<string, string>;
  masteredCount: number;
  onSelectStep: (stepId: string) => void;
}

export const StudySidebar: React.FC<StudySidebarProps> = ({
  currentStepId,
  stepRatings,
  stepNotes,
  masteredCount,
  onSelectStep,
}) => {
  const pct = Math.round((masteredCount / STEPS.length) * 100);

  return (
    <aside className="hidden lg:flex lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden sticky top-24 max-h-[calc(100vh-7rem)] flex-col">
      <div className="p-4 border-b border-gray-200 bg-gray-50/70">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-gray-900">
            Mục lục 21 Chuẩn đầu ra
          </h2>
          <span className="text-xs font-semibold text-emeraldDeep">
            {masteredCount}/{STEPS.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-emeraldDeep h-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="overflow-y-auto p-3 space-y-3 flex-1">
        <SidebarList
          currentStepId={currentStepId}
          stepRatings={stepRatings}
          stepNotes={stepNotes}
          onSelectStep={onSelectStep}
        />
      </div>
    </aside>
  );
};

interface MobileSidebarDrawerProps {
  isOpen: boolean;
  currentStepId: string;
  stepRatings: Record<string, StepRating>;
  stepNotes: Record<string, string>;
  onSelectStep: (stepId: string) => void;
  onClose: () => void;
}

export const MobileSidebarDrawer: React.FC<MobileSidebarDrawerProps> = ({
  isOpen,
  currentStepId,
  stepRatings,
  stepNotes,
  onSelectStep,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative w-80 max-w-[85vw] h-full bg-white shadow-xl flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gray-50">
          <h2 className="text-sm font-bold text-gray-900">
            Mục lục 21 Chuẩn đầu ra
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-200 cursor-pointer"
            aria-label="Đóng mục lục"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-3 space-y-3 flex-1">
          <SidebarList
            currentStepId={currentStepId}
            stepRatings={stepRatings}
            stepNotes={stepNotes}
            onSelectStep={onSelectStep}
          />
        </div>
      </div>
    </div>
  );
};
