import React from 'react'

export default function TemplatesSheet({ updateCurrentPage, setActiveBottomTab }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        onClick={() => {
          updateCurrentPage('bgColor', '#141413')
          setActiveBottomTab(null)
        }}
        className="p-3 rounded-xl bg-[#141413] border border-amber-500/40 text-xs font-bold text-amber-400 flex flex-col items-center gap-1 active:scale-95"
      >
        <span>تاریكی ئاڵتونی</span>
        <span className="text-[10px] text-slate-400">Dark Gold Theme</span>
      </button>
      <button
        onClick={() => {
          updateCurrentPage('bgColor', '#ffffff')
          setActiveBottomTab(null)
        }}
        className="p-3 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-900 flex flex-col items-center gap-1 active:scale-95"
      >
        <span>سپی كلاسیك</span>
        <span className="text-[10px] text-slate-500">Classic White</span>
      </button>
      <button
        onClick={() => {
          updateCurrentPage('bgColor', '#0f172a')
          setActiveBottomTab(null)
        }}
        className="p-3 rounded-xl bg-[#0f172a] border border-slate-700 text-xs font-bold text-sky-400 flex flex-col items-center gap-1 active:scale-95"
      >
        <span>شینی شەو</span>
        <span className="text-[10px] text-slate-400">Midnight Slate</span>
      </button>
      <button
        onClick={() => {
          updateCurrentPage('bgColor', '#064e3b')
          setActiveBottomTab(null)
        }}
        className="p-3 rounded-xl bg-[#064e3b] border border-emerald-500/40 text-xs font-bold text-emerald-300 flex flex-col items-center gap-1 active:scale-95"
      >
        <span>سەوزی شاهانە</span>
        <span className="text-[10px] text-slate-300">Royal Emerald</span>
      </button>
    </div>
  )
}
