import React from 'react'
import { ArrowUp, ArrowDown, Layers, Trash2 } from 'lucide-react'

export default function LayersSheet({
  elements,
  selectedIds,
  setSelectedIds,
  bringForward,
  sendBackward,
  deleteSelected
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between pb-1 border-b border-slate-700/80">
        <span className="text-xs font-extrabold text-amber-300">سەرجەم چینەکانی سەر پەڕە ({elements.length}):</span>
        {selectedIds.length > 0 && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={bringForward}
              className="px-2 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition flex items-center gap-1 shadow-sm active:scale-95"
              title="یەک چین سەرکەوتن"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>سەرکەوتن</span>
            </button>
            <button
              onClick={sendBackward}
              className="px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold transition flex items-center gap-1 shadow-sm active:scale-95"
              title="یەک چین داگرتن"
            >
              <ArrowDown className="w-3.5 h-3.5" />
              <span>داگرتن</span>
            </button>
          </div>
        )}
      </div>

      {elements.length === 0 ? (
        <div className="bg-[#282d3f] rounded-xl p-4 text-center">
          <p className="text-xs text-slate-300 font-semibold">هیچ چینێک/ئەندامێک لەسەر پەڕە نییە</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {[...elements].sort((a, b) => (b.zIndex || 1) - (a.zIndex || 1)).map((el) => {
            const isSel = selectedIds.includes(el.id)
            const typeName = el.type === 'standalone-text' ? 'دەقی سەربەخۆ'
              : el.type === 'title' ? 'سەر دێڕ'
              : el.type === 'item' ? 'بڕگەی مێنیوو'
              : el.type === 'asset-image' ? 'وێنە'
              : el.type === 'divider' ? 'هێڵی جیاکەرەوە'
              : el.type === 'svg-icon' ? 'ئایکۆن' : 'چین'
            
            const labelText = el.text || el.itemName || typeName

            return (
              <div
                key={el.id}
                onClick={() => setSelectedIds([el.id])}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition active:scale-95 ${
                  isSel
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg font-bold'
                    : 'bg-[#282d3f] border-slate-700 hover:border-amber-400 text-white shadow'
                }`}
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className={`p-1.5 rounded-lg ${isSel ? 'bg-slate-950 text-amber-400' : 'bg-slate-800 text-amber-400'}`}>
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col text-right overflow-hidden">
                    <span className="text-xs font-bold truncate max-w-[200px]">{labelText}</span>
                    <span className={`text-[10px] ${isSel ? 'text-slate-800' : 'text-slate-400'}`}>{typeName}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isSel ? 'bg-slate-950 text-amber-300' : 'bg-slate-900 text-amber-400'}`}>
                    Z:{el.zIndex || 1}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteSelected()
                    }}
                    className={`p-1.5 rounded-lg transition ${isSel ? 'text-red-900 hover:text-red-950' : 'text-red-400 hover:text-red-300 hover:bg-slate-800'}`}
                    title="سڕینەوە"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
