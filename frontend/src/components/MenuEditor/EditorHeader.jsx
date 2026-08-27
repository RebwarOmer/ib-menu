import React from 'react'
import {
  ArrowLeft,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Download,
  Loader2,
  Sparkles
} from 'lucide-react'

export default function EditorHeader({
  onBack,
  handleUndo,
  handleRedo,
  historyIndex,
  historyLength,
  manualZoom,
  setManualZoom,
  isFullscreen,
  toggleFullScreen,
  orientation,
  setOrientation,
  handleExportPDF,
  isExporting,
  activeBottomTab,
  setActiveBottomTab
}) {
  return (
    <header dir="ltr" className="h-14 sm:h-16 flex-shrink-0 border-b border-slate-800/80 bg-[#161922]/90 backdrop-blur-xl px-2 sm:px-4 flex items-center justify-between z-30 shadow-xl gap-1 sm:gap-2">
      <div className="flex items-center">
        <button
          onClick={onBack}
          className="p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-slate-700/80 bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-all flex items-center gap-1 hover:border-amber-500/40 shadow-sm active:scale-95 flex-shrink-0"
          title="گەڕانەوە (Back)"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">گەڕانەوە</span>
        </button>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <div className="flex items-center gap-0.5 sm:gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800/80 shadow-md">
          <button
            onClick={handleUndo}
            disabled={historyIndex <= 0}
            className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 disabled:opacity-25 text-slate-200 text-xs font-bold transition flex items-center justify-center active:scale-95"
            title="Undo"
          >
            <Undo2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
          </button>
          <div className="h-3 sm:h-4 w-px bg-slate-800" />
          <button
            onClick={handleRedo}
            disabled={historyIndex >= historyLength - 1}
            className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 disabled:opacity-25 text-slate-200 text-xs font-bold transition flex items-center justify-center active:scale-95"
            title="Redo"
          >
            <Redo2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
          </button>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800/80 shadow-md">
          <button
            onClick={() => setManualZoom(prev => Math.max(0.3, prev - 0.15))}
            className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition active:scale-95"
            title="Zoom Out"
          >
            <ZoomOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setManualZoom(1)}
            className="px-1.5 sm:px-2 py-0.5 rounded-md bg-slate-800 text-[10px] sm:text-[11px] font-mono font-bold text-amber-400 transition hover:bg-slate-700 min-w-[38px] sm:min-w-[48px] text-center"
            title="Reset Zoom (100%)"
          >
            {Math.round(manualZoom * 100)}%
          </button>
          <button
            onClick={() => setManualZoom(prev => Math.min(2.5, prev + 0.15))}
            className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition active:scale-95"
            title="Zoom In"
          >
            <ZoomIn className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <button
          onClick={toggleFullScreen}
          className={`p-1.5 sm:p-2 rounded-xl border transition-all text-xs font-bold flex items-center justify-center shadow-sm active:scale-95 ${
            isFullscreen ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-amber-500/20' : 'bg-slate-800/80 text-amber-400 border-slate-700 hover:border-amber-400'
          }`}
          title="Toggle Fullscreen App Mode"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
        </button>

        <div className="flex items-center bg-slate-900/90 p-0.5 sm:p-1 rounded-xl border border-slate-800/80 text-xs shadow-inner flex-shrink-0">
          <button
            onClick={() => setOrientation('portrait')}
            className={`px-2 sm:px-3 py-1 rounded-lg font-bold transition-all text-[10px] sm:text-xs ${
              orientation === 'portrait' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            ستونی
          </button>
          <button
            onClick={() => setOrientation('landscape')}
            className={`px-2 sm:px-3 py-1 rounded-lg font-bold transition-all text-[10px] sm:text-xs ${
              orientation === 'landscape' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            ئاسۆیی
          </button>
        </div>

        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="px-2.5 sm:px-4 py-1.5 rounded-xl font-extrabold text-xs text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 transition-all shadow-md shadow-amber-500/20 hover:shadow-amber-500/35 active:scale-95 flex items-center gap-1 sm:gap-1.5 disabled:opacity-50 flex-shrink-0"
        >
          {isExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
        </button>
      </div>
    </header>
  )
}
