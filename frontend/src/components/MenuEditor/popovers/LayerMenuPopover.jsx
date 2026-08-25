import React from 'react'
import { ChevronsUp, ArrowUp, ArrowDown, ChevronsDown } from 'lucide-react'

export default function LayerMenuPopover({
  bringToFront,
  moveUp,
  moveDown,
  sendToBack
}) {
  return (
    <div className="absolute top-12 right-0 bg-[#161922] border border-slate-700 rounded-2xl p-2 shadow-2xl flex flex-col gap-1 w-36 z-50">
      <button
        onClick={bringToFront}
        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300 flex items-center gap-2"
      >
        <ChevronsUp className="w-4 h-4" /> بەرەوە پێشەوە
      </button>
      <button
        onClick={moveUp}
        className="px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2"
      >
        <ArrowUp className="w-4 h-4" /> یەک هەنگاو پێش
      </button>
      <button
        onClick={moveDown}
        className="px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2"
      >
        <ArrowDown className="w-4 h-4" /> یەک هەنگاو دوا
      </button>
      <button
        onClick={sendToBack}
        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-400 flex items-center gap-2"
      >
        <ChevronsDown className="w-4 h-4" /> ببەرەوە دواوە
      </button>
    </div>
  )
}
