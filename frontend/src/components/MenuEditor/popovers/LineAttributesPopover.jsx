import React from 'react'

export default function LineAttributesPopover({
  primarySelectedElem,
  updateSelected,
  updateElements,
  elements,
  selectedIds
}) {
  return (
    <div className="absolute top-12 right-0 bg-[#161922] border border-amber-500/40 rounded-2xl p-3 shadow-2xl flex flex-col gap-3 w-64 z-[99999] text-right">
      <h4 className="text-[11px] font-bold text-amber-400 border-b border-slate-800 pb-1">
        تایبەتمەندییەکانی هێڵ:
      </h4>

      {/* Color */}
      <div>
        <label className="block text-[10px] text-slate-300 mb-1">ڕەنگی هێڵ:</label>
        <input
          type="color"
          value={primarySelectedElem.bgColor || primarySelectedElem.color || '#b45309'}
          onChange={(e) => {
            updateSelected('bgColor', e.target.value)
            updateSelected('color', e.target.value)
          }}
          className="w-full h-8 rounded-lg border border-slate-700 cursor-pointer bg-transparent"
        />
      </div>

      {/* Thickness */}
      <div>
        <div className="flex items-center justify-between text-[10px] text-slate-300 mb-1">
          <span>ئەستووری هێڵ (Thickness):</span>
          <span className="font-mono font-bold text-amber-400">
            {(primarySelectedElem.width < primarySelectedElem.height ? primarySelectedElem.width : primarySelectedElem.height) || 4}px
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="30"
          value={(primarySelectedElem.width < primarySelectedElem.height ? primarySelectedElem.width : primarySelectedElem.height) || 4}
          onChange={(e) => {
            const val = parseInt(e.target.value) || 2
            updateElements(elements.map(el => {
              if (selectedIds.includes(el.id)) {
                const isVert = el.height > el.width
                return {
                  ...el,
                  width: isVert ? val : el.width,
                  height: isVert ? el.height : val,
                  lineThickness: val
                }
              }
              return el
            }))
          }}
          className="w-full accent-amber-400 cursor-pointer"
        />
      </div>

      {/* Opacity */}
      <div>
        <div className="flex items-center justify-between text-[10px] text-slate-300 mb-1">
          <span>ڕوونی هێڵ (Opacity):</span>
          <span className="font-mono font-bold text-amber-400">
            {Math.round((primarySelectedElem.opacity !== undefined ? primarySelectedElem.opacity : 1) * 100)}%
          </span>
        </div>
        <input
          type="range"
          min="0.1"
          max="1"
          step="0.05"
          value={primarySelectedElem.opacity !== undefined ? primarySelectedElem.opacity : 1}
          onChange={(e) => updateSelected('opacity', parseFloat(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />
      </div>
    </div>
  )
}
