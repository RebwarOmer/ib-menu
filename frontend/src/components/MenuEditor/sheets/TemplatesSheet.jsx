import React from 'react'
import { PREBUILT_TEMPLATES } from '../templates/prebuiltTemplates'
import { Sparkles, Palette } from 'lucide-react'

export default function TemplatesSheet({
  updateCurrentPage,
  setActiveBottomTab,
  setOrientation,
  updateElements,
  applyPrebuiltTemplate
}) {
  const handleSelectPrebuilt = (tpl) => {
    if (applyPrebuiltTemplate) {
      applyPrebuiltTemplate(tpl)
    } else {
      if (setOrientation && tpl.orientation) setOrientation(tpl.orientation)
      if (updateCurrentPage) {
        updateCurrentPage({
          bgColor: tpl.bgColor || '#ffffff',
          bgImage: tpl.bgImage || null
        })
      }
      if (updateElements && tpl.elements) updateElements(tpl.elements)
    }
    setActiveBottomTab(null)
  }

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-xs font-bold text-amber-400 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>مێنیوە ئامادەکراوەکان (Prebuilt Templates):</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {PREBUILT_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => handleSelectPrebuilt(tpl)}
              className="p-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border-2 border-amber-500/50 hover:border-amber-400 text-right flex items-center gap-3 transition-all active:scale-[0.98] group shadow-xl hover:shadow-amber-500/10"
            >
              {tpl.bgImage && (
                <img
                  src={tpl.bgImage}
                  alt={tpl.name}
                  className="w-14 h-20 object-cover rounded-xl border border-amber-500/40 shadow-md flex-shrink-0 group-hover:scale-105 transition-transform"
                />
              )}
              <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-0.5">
                <div>
                  <span className="block text-xs font-extrabold text-amber-300 group-hover:text-amber-200 truncate">
                    {tpl.name}
                  </span>
                  <span className="block text-[10px] text-slate-400 mt-1">
                    {tpl.orientation === 'landscape' ? 'ئاسۆیی (A4 Landscape)' : 'ستونی (A4 Portrait)'}
                  </span>
                </div>
                <span className="mt-2 inline-self-start px-3 py-1 text-[10px] font-extrabold text-slate-950 bg-amber-400 rounded-lg group-hover:bg-amber-300 transition-colors w-max">
                  بەکارهێنان (Use Template)
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-800 pt-3">
        <h4 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1.5">
          <Palette className="w-4 h-4 text-slate-400" />
          <span>ڕەنگی پاشبنەما (Color Themes):</span>
        </h4>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => {
              updateCurrentPage('bgColor', '#141413')
              updateCurrentPage('bgImage', null)
              setActiveBottomTab(null)
            }}
            className="p-2.5 rounded-xl bg-[#141413] border border-amber-500/40 text-xs font-bold text-amber-400 flex flex-col items-center gap-0.5 active:scale-95"
          >
            <span>تاریكی ئاڵتونی</span>
            <span className="text-[10px] text-slate-400">Dark Gold</span>
          </button>
          <button
            onClick={() => {
              updateCurrentPage('bgColor', '#ffffff')
              updateCurrentPage('bgImage', null)
              setActiveBottomTab(null)
            }}
            className="p-2.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-900 flex flex-col items-center gap-0.5 active:scale-95"
          >
            <span>سپی كلاسیك</span>
            <span className="text-[10px] text-slate-500">Classic White</span>
          </button>
          <button
            onClick={() => {
              updateCurrentPage('bgColor', '#0f172a')
              updateCurrentPage('bgImage', null)
              setActiveBottomTab(null)
            }}
            className="p-2.5 rounded-xl bg-[#0f172a] border border-slate-700 text-xs font-bold text-sky-400 flex flex-col items-center gap-0.5 active:scale-95"
          >
            <span>شینی شەو</span>
            <span className="text-[10px] text-slate-400">Midnight Slate</span>
          </button>
          <button
            onClick={() => {
              updateCurrentPage('bgColor', '#064e3b')
              updateCurrentPage('bgImage', null)
              setActiveBottomTab(null)
            }}
            className="p-2.5 rounded-xl bg-[#064e3b] border border-emerald-500/40 text-xs font-bold text-emerald-300 flex flex-col items-center gap-0.5 active:scale-95"
          >
            <span>سەوزی شاهانە</span>
            <span className="text-[10px] text-slate-300">Royal Emerald</span>
          </button>
        </div>
      </div>
    </div>
  )
}
