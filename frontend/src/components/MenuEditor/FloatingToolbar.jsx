import React from 'react'
import {
  Copy,
  Clipboard,
  ClipboardCheck,
  Sliders,
  Baseline,
  MoreHorizontal,
  Trash2,
  Image as ImageIcon
} from 'lucide-react'
import LineAttributesPopover from './popovers/LineAttributesPopover'
import TextFormattingPopover from './popovers/TextFormattingPopover'
import LayerMenuPopover from './popovers/LayerMenuPopover'

export default function FloatingToolbar({
  isSelected,
  primarySelectedElem,
  duplicateSelected,
  copySelected,
  pasteClipboard,
  clipboard,
  deleteSelected,
  showStyleMenu,
  setShowStyleMenu,
  showZLayerMenu,
  setShowZLayerMenu,
  updateSelected,
  toggleSelectedStyle,
  updateElements,
  elements,
  selectedIds,
  bringToFront,
  moveUp,
  moveDown,
  sendToBack
}) {
  if (!isSelected || !primarySelectedElem) return null

  return (
    <div
      className="absolute -top-16 left-1/2 -translate-x-1/2 bg-slate-900/95 border border-amber-500/50 shadow-2xl rounded-2xl p-1.5 flex items-center gap-1.5 z-[9999] backdrop-blur-md"
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      <button
        onClick={duplicateSelected}
        className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 flex items-center justify-center transition active:scale-95"
        title="Duplicate"
      >
        <Copy className="w-4 h-4" />
      </button>

      <button
        onClick={copySelected}
        className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition active:scale-95"
        title="Copy (Ctrl+C)"
      >
        <Clipboard className="w-4 h-4" />
      </button>

      <button
        onClick={pasteClipboard}
        disabled={!clipboard || clipboard.length === 0}
        className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-emerald-400 flex items-center justify-center transition active:scale-95"
        title="Paste (Ctrl+V)"
      >
        <ClipboardCheck className="w-4 h-4" />
      </button>

      {['item', 'asset-image'].includes(primarySelectedElem.type) && (
        <label
          className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 flex items-center justify-center cursor-pointer transition active:scale-95"
          title="بارکردن / گۆڕینی وێنەی شێوە (Upload / Change Shape Image)"
        >
          <ImageIcon className="w-4 h-4 text-emerald-400" />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0]
              if (file) {
                const reader = new FileReader()
                reader.onload = (ev) => updateSelected('image', ev.target.result)
                reader.readAsDataURL(file)
              }
            }}
            className="hidden"
          />
        </label>
      )}

      <div className="relative">
        <button
          onClick={() => {
            setShowStyleMenu(!showStyleMenu)
            setShowZLayerMenu(false)
          }}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition active:scale-95 ${
            showStyleMenu ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-amber-300'
          }`}
          title={primarySelectedElem.type === 'divider' ? 'Line Attributes' : 'Text Formatting & Alignment'}
        >
          {primarySelectedElem.type === 'divider' ? <Sliders className="w-4 h-4 text-amber-400" /> : <Baseline className="w-4 h-4" />}
        </button>

        {showStyleMenu && primarySelectedElem.type === 'divider' && (
          <LineAttributesPopover
            primarySelectedElem={primarySelectedElem}
            updateSelected={updateSelected}
            updateElements={updateElements}
            elements={elements}
            selectedIds={selectedIds}
          />
        )}

        {showStyleMenu && primarySelectedElem.type !== 'divider' && (
          <TextFormattingPopover
            primarySelectedElem={primarySelectedElem}
            updateSelected={updateSelected}
            toggleSelectedStyle={toggleSelectedStyle}
          />
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => {
            setShowZLayerMenu(!showZLayerMenu)
            setShowStyleMenu(false)
          }}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition active:scale-95 ${
            showZLayerMenu ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
          }`}
          title="Layer Controls"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>

        {showZLayerMenu && (
          <LayerMenuPopover
            bringToFront={bringToFront}
            moveUp={moveUp}
            moveDown={moveDown}
            sendToBack={sendToBack}
          />
        )}
      </div>

      <button
        onClick={deleteSelected}
        className="w-10 h-10 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 flex items-center justify-center transition active:scale-95"
        title="Delete"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}
