import React from 'react'
import {
  AlignRight,
  AlignCenter,
  AlignLeft,
  AlignJustify,
  Bold,
  Italic,
  Underline,
  Strikethrough
} from 'lucide-react'

export default function TextFormattingPopover({
  primarySelectedElem,
  updateSelected,
  toggleSelectedStyle
}) {
  return (
    <div className="absolute top-12 right-0 bg-[#161922] border border-slate-700 rounded-2xl p-3 shadow-2xl flex flex-col gap-2.5 w-64 z-[99999] text-right">
      {/* ALIGNMENT */}
      <div>
        <label className="block text-[10px] font-bold text-amber-400 mb-1">
          ڕێکخستنی شوێنی دەق (Alignment):
        </label>
        <div className="grid grid-cols-4 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => updateSelected('align', 'right')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'right' || !primarySelectedElem.align ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateSelected('align', 'center')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'center' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateSelected('align', 'left')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'left' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateSelected('align', 'justify')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'justify' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Justify (Full Width)"
          >
            <AlignJustify className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* BOLD / ITALIC / UNDERLINE / STRIKETHROUGH */}
      <div>
        <label className="block text-[10px] font-bold text-amber-400 mb-1">
          دیزاینی نووسین:
        </label>
        <div className="grid grid-cols-4 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => toggleSelectedStyle('isBold')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isBold ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleSelectedStyle('isItalic')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isItalic ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleSelectedStyle('isUnderline')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isUnderline ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Underline"
          >
            <Underline className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleSelectedStyle('isStrikethrough')}
            className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isStrikethrough ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
            title="Strikethrough"
          >
            <Strikethrough className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* FONT SIZE SLIDER */}
      <div>
        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
          <span>قەبارەی فۆنت:</span>
          <span className="font-bold text-amber-400">{primarySelectedElem.fontSize || 14}px</span>
        </div>
        <input
          type="range"
          min="10"
          max="72"
          value={primarySelectedElem.fontSize || 14}
          onChange={(e) => updateSelected('fontSize', parseInt(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />
      </div>

      {/* COLOR PICKERS */}
      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
        <div>
          <label className="block text-[9px] text-slate-400">ڕەنگی دەق:</label>
          <input
            type="color"
            value={primarySelectedElem.color || primarySelectedElem.nameColor || '#fbbf24'}
            onChange={(e) => updateSelected('color', e.target.value)}
            className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
          />
        </div>
        <div>
          <label className="block text-[9px] text-slate-400">ڕەنگی پاشبنەما:</label>
          <input
            type="color"
            value={primarySelectedElem.footerBgColor || '#1e293b'}
            onChange={(e) => updateSelected('footerBgColor', e.target.value)}
            className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
          />
        </div>
      </div>
    </div>
  )
}
