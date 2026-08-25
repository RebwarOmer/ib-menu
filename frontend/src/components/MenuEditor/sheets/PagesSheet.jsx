import React from 'react'
import { Plus, Trash2 } from 'lucide-react'

export default function PagesSheet({
  pages,
  activePageIndex,
  setActivePageIndex,
  setSelectedIds,
  addNewPage,
  deletePage
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between pb-1 border-b border-slate-700/80">
        <span className="text-xs font-extrabold text-amber-300">سەرجەم پەڕەکانی مێنیوو ({pages.length}):</span>
        <button
          onClick={addNewPage}
          className="py-1.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition"
        >
          <Plus className="w-4 h-4" />
          <span>+ پەڕەی نوێ</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 max-h-56 overflow-y-auto p-1">
        {pages.map((p, idx) => (
          <div
            key={p.id}
            onClick={() => {
              setActivePageIndex(idx)
              setSelectedIds([])
            }}
            className={`p-3.5 rounded-xl border flex flex-col justify-between cursor-pointer transition active:scale-95 ${
              activePageIndex === idx
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-xl font-bold'
                : 'bg-[#282d3f] border-slate-700 text-white hover:border-amber-400 shadow'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold">پەڕەی {idx + 1}</span>
              {activePageIndex === idx ? (
                <span className="px-2 py-0.5 rounded-md text-[9px] font-black bg-slate-950 text-amber-400">چالاک</span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-slate-800 text-slate-300">داخراو</span>
              )}
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className={activePageIndex === idx ? 'text-slate-900 font-bold' : 'text-slate-400'}>
                {(p.elements || []).length} بڕگە/دەق
              </span>
              {pages.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deletePage(idx)
                  }}
                  className={`p-1 rounded transition ${activePageIndex === idx ? 'text-red-900 hover:text-red-950' : 'text-red-400 hover:text-red-300 hover:bg-slate-800'}`}
                  title="سڕینەوەی پەڕە"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
