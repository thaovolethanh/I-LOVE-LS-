import React, { useState } from 'react';
import { X } from 'lucide-react';
import { STEPS } from '../data/sp1039Data';
import type { FreeNote } from '../types';

interface NotebookDrawerProps {
  isOpen: boolean;
  stepNotes: Record<string, string>;
  freeNotes: FreeNote[];
  onClose: () => void;
  onUpdateStepNote: (stepId: string, text: string) => void;
  onAddFreeNote: (text: string) => void;
  onDeleteFreeNote: (id: number) => void;
  onCopyAll: () => void;
  onDownload: () => void;
}

export const NotebookDrawer: React.FC<NotebookDrawerProps> = ({
  isOpen,
  stepNotes,
  freeNotes,
  onClose,
  onUpdateStepNote,
  onAddFreeNote,
  onDeleteFreeNote,
  onCopyAll,
  onDownload,
}) => {
  const [filter, setFilter] = useState<string>('all');
  const [newFreeNote, setNewFreeNote] = useState('');

  if (!isOpen) return null;

  const stepsToShow =
    filter === 'free'
      ? []
      : STEPS.filter((s) => {
          const txt = stepNotes[s.id];
          if (!txt || !txt.trim()) return false;
          if (filter === 'all') return true;
          return String(s.chapter) === filter;
        });

  const showFreeNotes = filter === 'all' || filter === 'free';
  const hasAnyContent =
    stepsToShow.length > 0 || (showFreeNotes && freeNotes.length > 0);

  const handleAdd = () => {
    const trimmed = newFreeNote.trim();
    if (!trimmed) return;
    onAddFreeNote(trimmed);
    setNewFreeNote('');
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-xl bg-white shadow-2xl flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-amber-50/60">
          <div>
            <h2 className="text-base font-bold text-gray-900">
              Sổ tay ghi chú ôn thi SP1039
            </h2>
            <p className="text-xs text-gray-500">
              Tự động đồng bộ theo từng chuyên đề & ghi chú tự do
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-200 cursor-pointer"
            aria-label="Đóng sổ tay"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Thanh công cụ sổ tay */}
        <div className="p-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 bg-gray-50/70">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm text-gray-700"
          >
            <option value="all">Tất cả ghi chú</option>
            <option value="1">Chương 1</option>
            <option value="2">Chương 2</option>
            <option value="3">Chương 3</option>
            <option value="free">Ghi chú tự do</option>
          </select>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCopyAll}
              className="px-3 py-1.5 rounded-xl bg-white border border-gray-300 hover:bg-gray-100 text-xs font-semibold text-gray-700 cursor-pointer"
            >
              Sao chép toàn bộ
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="px-3 py-1.5 rounded-xl bg-crimson hover:bg-crimsonDark text-white text-xs font-semibold cursor-pointer"
            >
              Tải xuống (.txt)
            </button>
          </div>
        </div>

        {/* Nội dung sổ tay */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!hasAnyContent ? (
            <div className="text-center py-12 text-gray-400 text-sm">
              Chưa có ghi chú nào trong mục này.
              <br />
              Bạn có thể viết ghi chú ngay ở cuối mỗi bước học hoặc thêm ghi
              chú tự do bên dưới.
            </div>
          ) : (
            <>
              {stepsToShow.length > 0 && (
                <>
                  <div className="text-xs font-bold uppercase text-gray-500">
                    Ghi chú theo chuyên đề ({stepsToShow.length})
                  </div>
                  {stepsToShow.map((s) => (
                    <div
                      key={s.id}
                      className="p-3.5 rounded-xl border border-gray-200 bg-white space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-crimson">
                          Chương {s.chapter} • Bước {s.id}: {s.title}
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={stepNotes[s.id] || ''}
                        onChange={(e) => onUpdateStepNote(s.id, e.target.value)}
                        className="w-full p-2 rounded-lg border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-crimson/30"
                      />
                    </div>
                  ))}
                </>
              )}

              {showFreeNotes && freeNotes.length > 0 && (
                <>
                  <div className="text-xs font-bold uppercase text-gray-500 pt-2">
                    Ghi chú tự do ({freeNotes.length})
                  </div>
                  {freeNotes.map((fn) => (
                    <div
                      key={fn.id}
                      className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-start justify-between gap-2"
                    >
                      <div className="text-xs sm:text-sm text-gray-800 whitespace-pre-wrap">
                        {fn.text}
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteFreeNote(fn.id)}
                        className="text-xs text-gray-400 hover:text-crimson shrink-0 px-1.5 cursor-pointer"
                        title="Xóa"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </>
              )}
            </>
          )}
        </div>

        {/* Thêm ghi chú tự do */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Thêm ghi chú tự do (mẹo nhớ, mốc năm quan trọng...)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newFreeNote}
              onChange={(e) => setNewFreeNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAdd();
              }}
              placeholder="Nhập ghi chú mới rồi bấm Thêm..."
              className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-crimson/30"
            />
            <button
              type="button"
              onClick={handleAdd}
              className="px-4 py-2 rounded-xl bg-amberGold hover:bg-amber-800 text-white text-sm font-semibold cursor-pointer"
            >
              Thêm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
