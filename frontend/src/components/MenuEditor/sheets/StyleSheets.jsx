import React from 'react'
import { Check } from 'lucide-react'

export function FontSheet({ availableFonts, primarySelectedElem, updateSelected }) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-slate-300">هەڵبژاردنی فۆنت:</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
        {availableFonts.map((font) => (
          <button
            key={font.name}
            onClick={() => {
              updateSelected('fontFamily', font.name)
            }}
            style={{ fontFamily: font.name }}
            className={`p-2.5 rounded-xl border text-right text-xs transition flex items-center justify-between ${
              primarySelectedElem && primarySelectedElem.fontFamily === font.name
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <span>{font.label}</span>
            {primarySelectedElem && primarySelectedElem.fontFamily === font.name && (
              <Check className="w-4 h-4 text-amber-400" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export function ColorSheet({ primarySelectedElem, updateSelected }) {
  return (
    <div className="space-y-3">
      <label className="block text-xs font-bold text-slate-300">ڕەنگی دەق / بڕگە:</label>
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['#fbbf24', '#ffffff', '#000000', '#f43f5e', '#3b82f6', '#10b981', '#a855f7', '#f97316', '#64748b'].map((hex) => (
          <button
            key={hex}
            onClick={() => {
              updateSelected('color', hex)
              updateSelected('nameColor', hex)
            }}
            style={{ backgroundColor: hex }}
            className="w-8 h-8 rounded-full border-2 border-slate-700 flex-shrink-0 hover:scale-110 transition shadow"
          />
        ))}
      </div>
      <div className="flex items-center justify-between bg-slate-900 p-2 rounded-xl border border-slate-800">
        <span className="text-xs text-slate-300">ڕەنگی تایبەت:</span>
        <input
          type="color"
          value={primarySelectedElem ? (primarySelectedElem.color || primarySelectedElem.nameColor || '#fbbf24') : '#fbbf24'}
          onChange={(e) => {
            updateSelected('color', e.target.value)
            updateSelected('nameColor', e.target.value)
          }}
          className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border border-slate-700"
        />
      </div>
    </div>
  )
}

export function StrokeSheet({ primarySelectedElem, updateSelected }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span>پیشاندانی چوارچێوە:</span>
        <input
          type="checkbox"
          checked={primarySelectedElem ? !!primarySelectedElem.showBorder : false}
          onChange={(e) => updateSelected('showBorder', e.target.checked)}
          className="w-4 h-4 accent-amber-400"
        />
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-slate-300">
          <span>ڕەنگی چوارچێوە:</span>
        </div>
        <input
          type="color"
          value={primarySelectedElem ? (primarySelectedElem.borderColor || '#cbd5e1') : '#cbd5e1'}
          onChange={(e) => updateSelected('borderColor', e.target.value)}
          className="w-full h-8 rounded-lg border border-slate-700 cursor-pointer bg-transparent"
        />
      </div>
    </div>
  )
}

export function OpacitySheet({ primarySelectedElem, updateSelected }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-xs text-slate-300 font-semibold">
        <span>ڕوونی (Opacity):</span>
        <span>{Math.round((primarySelectedElem?.opacity ?? 1) * 100)}%</span>
      </div>
      <input
        type="range"
        min="0.1"
        max="1"
        step="0.05"
        value={primarySelectedElem?.opacity ?? 1}
        onChange={(e) => updateSelected('opacity', parseFloat(e.target.value))}
        className="w-full accent-amber-400 cursor-pointer"
      />
    </div>
  )
}
