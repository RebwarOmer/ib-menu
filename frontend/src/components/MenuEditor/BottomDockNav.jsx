import React from 'react'
import {
  X,
  Type,
  Baseline,
  Palette,
  SlidersHorizontal,
  Sun,
  Layers,
  Copy,
  Trash2,
  Plus,
  Sparkles,
  FilePlus
} from 'lucide-react'

export default function BottomDockNav({
  selectedIds,
  setSelectedIds,
  activeBottomTab,
  setActiveBottomTab,
  duplicateSelected,
  deleteSelected,
  pagesCount
}) {
  return (
    <nav dir="ltr" className="fixed bottom-0 inset-x-0 h-16 bg-[#12141d]/95 border-t border-slate-800/90 backdrop-blur-xl z-50 flex items-center justify-around px-2 py-1 text-slate-200 overflow-x-auto gap-1 shadow-[0_-5px_20px_rgba(0,0,0,0.6)]">
      {selectedIds.length > 0 ? (
        <>
          <button
            onClick={() => {
              setSelectedIds([])
              setActiveBottomTab(null)
            }}
            className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl hover:bg-slate-800/80 text-slate-400 hover:text-white transition active:scale-95 flex-shrink-0"
            title="Deselect"
          >
            <X className="w-5 h-5 text-red-400" />
            <span className="text-[10px] font-semibold mt-0.5">لایبە</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'edit-text' ? null : 'edit-text')}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'edit-text' ? 'bg-amber-400/20 text-amber-400 font-bold' : 'hover:bg-slate-800/80 text-slate-300'
            }`}
          >
            <Type className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-semibold mt-0.5">دەستکاری دەق</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'font' ? null : 'font')}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'font' ? 'bg-amber-400/20 text-amber-400 font-bold' : 'hover:bg-slate-800/80 text-slate-300'
            }`}
          >
            <Baseline className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">فۆنت</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'color' ? null : 'color')}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'color' ? 'bg-amber-400/20 text-amber-400 font-bold' : 'hover:bg-slate-800/80 text-slate-300'
            }`}
          >
            <Palette className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">ڕەنگ</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'stroke' ? null : 'stroke')}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'stroke' ? 'bg-amber-400/20 text-amber-400 font-bold' : 'hover:bg-slate-800/80 text-slate-300'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">چوارچێوە</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'opacity' ? null : 'opacity')}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'opacity' ? 'bg-amber-400/20 text-amber-400 font-bold' : 'hover:bg-slate-800/80 text-slate-300'
            }`}
          >
            <Sun className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">ڕوونی</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'layers' ? null : 'layers')}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'layers' ? 'bg-amber-400/20 text-amber-400 font-bold' : 'hover:bg-slate-800/80 text-slate-300'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">چینەکان</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'templates' ? null : 'templates')}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'templates' ? 'bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20' : 'hover:bg-slate-800/80 text-amber-400'
            }`}
            title="Templates"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-semibold mt-0.5">تێمپلەیت</span>
          </button>

          <button
            onClick={duplicateSelected}
            className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl hover:bg-slate-800/80 text-slate-300 hover:text-white transition active:scale-95 flex-shrink-0"
            title="Duplicate"
          >
            <Copy className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-semibold mt-0.5">دوبارە</span>
          </button>

          <button
            onClick={deleteSelected}
            className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl hover:bg-red-500/20 text-red-400 transition active:scale-95 flex-shrink-0"
            title="Delete"
          >
            <Trash2 className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">سڕینەوە</span>
          </button>
        </>
      ) : (
        <>
          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'add' ? null : 'add')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'add' ? 'bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20' : 'hover:bg-slate-800/80 text-slate-200'
            }`}
          >
            <Plus className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-semibold mt-0.5">+ زیادکردن</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'templates' ? null : 'templates')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'templates' ? 'bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20' : 'hover:bg-slate-800/80 text-slate-200'
            }`}
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-semibold mt-0.5">تێمپلەیت</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'canvas' ? null : 'canvas')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'canvas' ? 'bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20' : 'hover:bg-slate-800/80 text-slate-200'
            }`}
          >
            <Palette className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-semibold mt-0.5">پاشبنەما</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'layers' ? null : 'layers')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'layers' ? 'bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20' : 'hover:bg-slate-800/80 text-slate-200'
            }`}
          >
            <Layers className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-semibold mt-0.5">چینەکان</span>
          </button>

          <button
            onClick={() => setActiveBottomTab(activeBottomTab === 'pages' ? null : 'pages')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition active:scale-95 flex-shrink-0 ${
              activeBottomTab === 'pages' ? 'bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20' : 'hover:bg-slate-800/80 text-slate-200'
            }`}
          >
            <FilePlus className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-semibold mt-0.5">پەڕەکان ({pagesCount})</span>
          </button>
        </>
      )}
    </nav>
  )
}
