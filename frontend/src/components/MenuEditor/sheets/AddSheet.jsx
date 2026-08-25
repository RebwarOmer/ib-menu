import React from 'react'
import { Type, Image as ImageIcon, Baseline, Plus } from 'lucide-react'
import { SHAPES_LIST } from '../constants'

export default function AddSheet({
  addStandaloneText,
  handleUploadAsset,
  handleUploadCustomFont,
  addShapeElement,
  setActiveBottomTab
}) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => {
            addStandaloneText()
            setActiveBottomTab(null)
          }}
          className="p-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700/80 flex flex-col items-center justify-center gap-2 text-xs font-semibold text-slate-200 transition active:scale-95"
        >
          <Type className="w-6 h-6 text-amber-400" />
          <span>+ دەق (Add Text)</span>
        </button>

        <label className="p-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700/80 flex flex-col items-center justify-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer transition active:scale-95">
          <ImageIcon className="w-6 h-6 text-emerald-400" />
          <span>+ وێنە (Upload Image)</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              handleUploadAsset(e)
              setActiveBottomTab(null)
            }}
            className="hidden"
          />
        </label>

        <label className="p-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700/80 flex flex-col items-center justify-center gap-2 text-xs font-semibold text-amber-300 cursor-pointer transition active:scale-95 col-span-2">
          <Baseline className="w-6 h-6 text-amber-400" />
          <span>+ بارکردنی فۆنتی کەسی (.ttf, .woff)</span>
          <input
            type="file"
            accept=".ttf,.otf,.woff,.woff2"
            onChange={(e) => {
              handleUploadCustomFont(e)
              setActiveBottomTab(null)
            }}
            className="hidden"
          />
        </label>
      </div>

      <div className="border-t border-slate-800 pt-3">
        <h4 className="text-[11px] font-extrabold text-slate-400 mb-2">شێوە و بڕگەکانی مێنیوو:</h4>
        <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-1">
          {SHAPES_LIST.map((shape) => (
            <button
              key={shape.id}
              onClick={() => {
                addShapeElement(shape)
                setActiveBottomTab(null)
              }}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-[11px] font-semibold text-slate-300 flex items-center justify-between transition"
            >
              <span>{shape.id === 'square' ? 'چوارگۆشە' : shape.id === 'circle' ? 'بازنەیی' : shape.id === 'rectangle' ? 'لاکێشە' : shape.id === 'line-h' ? 'هێڵی ئاسۆیی' : 'هێڵی ستونی'}</span>
              <Plus className="w-3.5 h-3.5 text-amber-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
