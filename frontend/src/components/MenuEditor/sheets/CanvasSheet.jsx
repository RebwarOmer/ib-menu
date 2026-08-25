import React from 'react'
import { Upload, RotateCcw } from 'lucide-react'

export default function CanvasSheet({
  currentPage,
  updateCurrentPage,
  handleUploadBgImage,
  handleResetProgress
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-200 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
        <span>ڕەنگی پاشبنەمای پەڕە:</span>
        <input
          type="color"
          value={currentPage ? (currentPage.bgColor || '#ffffff') : '#ffffff'}
          onChange={(e) => updateCurrentPage('bgColor', e.target.value)}
          className="w-9 h-9 rounded-lg border border-slate-700 cursor-pointer bg-transparent"
        />
      </div>

      <label className="w-full py-2 px-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition">
        <Upload className="w-4 h-4 text-amber-400" />
        <span>+ بارکردنی وێنەی پاشبنەما</span>
        <input type="file" accept="image/*" onChange={handleUploadBgImage} className="hidden" />
      </label>

      {currentPage && currentPage.bgImage && (
        <button
          onClick={() => updateCurrentPage('bgImage', null)}
          className="w-full py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 border border-red-500/30 transition"
        >
          سڕینەوەی وێنەی پاشبنەما
        </button>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-slate-800">
        <button
          onClick={handleResetProgress}
          className="py-2 px-3 rounded-xl bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-xs font-semibold text-red-400 flex items-center gap-1.5 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>سڕینەوەی هەمووی (Reset All)</span>
        </button>
      </div>
    </div>
  )
}
