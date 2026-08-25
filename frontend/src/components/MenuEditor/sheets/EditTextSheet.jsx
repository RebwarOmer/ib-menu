import React from 'react'
import { AlignRight, AlignCenter, AlignLeft, Bold, Italic, Underline } from 'lucide-react'

export default function EditTextSheet({
  primarySelectedElem,
  updateSelected
}) {
  if (!primarySelectedElem) return null

  return (
    <div className="space-y-3">
      <label className="block text-xs font-bold text-slate-300">دەستکاریکردنی دەق (Edit Text):</label>
      <textarea
        rows="3"
        value={primarySelectedElem.text !== undefined ? primarySelectedElem.text : (primarySelectedElem.itemName !== undefined ? primarySelectedElem.itemName : '')}
        onChange={(e) => {
          const val = e.target.value
          if (primarySelectedElem.type === 'item') {
            updateSelected('itemName', val)
          } else {
            updateSelected('text', val)
          }
        }}
        placeholder="نووسینی دەق..."
        className="w-full p-2.5 rounded-xl bg-slate-900 border border-amber-500/40 text-sm text-white text-right focus:outline-none focus:ring-2 focus:ring-amber-400"
        autoFocus
      />
      {primarySelectedElem.type === 'item' && (
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-300">نرخ (Price):</label>
          <input
            type="text"
            value={primarySelectedElem.itemPrice || ''}
            onChange={(e) => updateSelected('itemPrice', e.target.value)}
            placeholder="نموونە: 7000 IQD"
            className="w-full p-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white text-right focus:outline-none focus:border-amber-400"
          />
        </div>
      )}
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800">
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => updateSelected('align', 'right')}
            className={`p-1.5 rounded ${primarySelectedElem.align === 'right' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            <AlignRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateSelected('align', 'center')}
            className={`p-1.5 rounded ${primarySelectedElem.align === 'center' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateSelected('align', 'left')}
            className={`p-1.5 rounded ${primarySelectedElem.align === 'left' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            <AlignLeft className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => updateSelected('isBold', !primarySelectedElem.isBold)}
            className={`p-1.5 rounded ${primarySelectedElem.isBold ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateSelected('isItalic', !primarySelectedElem.isItalic)}
            className={`p-1.5 rounded ${primarySelectedElem.isItalic ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => updateSelected('isUnderline', !primarySelectedElem.isUnderline)}
            className={`p-1.5 rounded ${primarySelectedElem.isUnderline ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
          >
            <Underline className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
