import React from 'react'
import {
  Plus,
  Sparkles,
  Palette,
  Baseline,
  SlidersHorizontal,
  Sun,
  Layers,
  FilePlus,
  X
} from 'lucide-react'
import AddSheet from './sheets/AddSheet'
import TemplatesSheet from './sheets/TemplatesSheet'
import CanvasSheet from './sheets/CanvasSheet'
import LayersSheet from './sheets/LayersSheet'
import PagesSheet from './sheets/PagesSheet'
import EditTextSheet from './sheets/EditTextSheet'
import { FontSheet, ColorSheet, StrokeSheet, OpacitySheet } from './sheets/StyleSheets'

export default function BottomSubToolSheet({
  activeBottomTab,
  setActiveBottomTab,
  addStandaloneText,
  handleUploadAsset,
  handleUploadCustomFont,
  addShapeElement,
  updateCurrentPage,
  currentPage,
  handleUploadBgImage,
  handleResetProgress,
  availableFonts,
  primarySelectedElem,
  updateSelected,
  elements,
  selectedIds,
  setSelectedIds,
  bringForward,
  sendBackward,
  deleteSelected,
  pages,
  activePageIndex,
  setActivePageIndex,
  addNewPage,
  deletePage
}) {
  if (!activeBottomTab) return null

  return (
    <div
      className="fixed bottom-20 inset-x-3 sm:left-1/2 sm:-translate-x-1/2 sm:w-[480px] z-40 bg-[#1c202d] border-2 border-amber-500/60 shadow-[0_15px_40px_rgba(0,0,0,0.9)] p-4 text-slate-100 max-h-[60vh] overflow-y-auto rounded-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
          {activeBottomTab === 'add' && <><Plus className="w-4 h-4" /> زیادکردنی ئەندام (Add)</>}
          {activeBottomTab === 'templates' && <><Sparkles className="w-4 h-4" /> ڕووکارە ئامادەکراوەکان (Templates)</>}
          {activeBottomTab === 'canvas' && <><Palette className="w-4 h-4" /> پاشبنەما (Background & Canvas)</>}
          {activeBottomTab === 'font' && <><Baseline className="w-4 h-4" /> فۆنتەکان (Fonts)</>}
          {activeBottomTab === 'color' && <><Palette className="w-4 h-4" /> ڕەنگەکان (Color)</>}
          {activeBottomTab === 'stroke' && <><SlidersHorizontal className="w-4 h-4" /> چوارچێوە (Stroke & Border)</>}
          {activeBottomTab === 'opacity' && <><Sun className="w-4 h-4" /> ڕوونی (Opacity)</>}
          {activeBottomTab === 'layers' && <><Layers className="w-4 h-4" /> ڕێکخستنی چینەکان (Z-Layers)</>}
          {activeBottomTab === 'pages' && <><FilePlus className="w-4 h-4" /> پەڕەکان (Pages)</>}
          {activeBottomTab === 'edit-text' && <><Baseline className="w-4 h-4" /> دەستکاریکردنی دەق</>}
        </h3>
        <button
          onClick={() => setActiveBottomTab(null)}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {activeBottomTab === 'add' && (
        <AddSheet
          addStandaloneText={addStandaloneText}
          handleUploadAsset={handleUploadAsset}
          handleUploadCustomFont={handleUploadCustomFont}
          addShapeElement={addShapeElement}
          setActiveBottomTab={setActiveBottomTab}
        />
      )}

      {activeBottomTab === 'templates' && (
        <TemplatesSheet
          updateCurrentPage={updateCurrentPage}
          setActiveBottomTab={setActiveBottomTab}
        />
      )}

      {activeBottomTab === 'canvas' && (
        <CanvasSheet
          currentPage={currentPage}
          updateCurrentPage={updateCurrentPage}
          handleUploadBgImage={handleUploadBgImage}
          handleResetProgress={handleResetProgress}
        />
      )}

      {activeBottomTab === 'font' && (
        <FontSheet
          availableFonts={availableFonts}
          primarySelectedElem={primarySelectedElem}
          updateSelected={updateSelected}
        />
      )}

      {activeBottomTab === 'color' && (
        <ColorSheet
          primarySelectedElem={primarySelectedElem}
          updateSelected={updateSelected}
        />
      )}

      {activeBottomTab === 'stroke' && (
        <StrokeSheet
          primarySelectedElem={primarySelectedElem}
          updateSelected={updateSelected}
        />
      )}

      {activeBottomTab === 'opacity' && (
        <OpacitySheet
          primarySelectedElem={primarySelectedElem}
          updateSelected={updateSelected}
        />
      )}

      {activeBottomTab === 'layers' && (
        <LayersSheet
          elements={elements}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          bringForward={bringForward}
          sendBackward={sendBackward}
          deleteSelected={deleteSelected}
        />
      )}

      {activeBottomTab === 'pages' && (
        <PagesSheet
          pages={pages}
          activePageIndex={activePageIndex}
          setActivePageIndex={setActivePageIndex}
          setSelectedIds={setSelectedIds}
          addNewPage={addNewPage}
          deletePage={deletePage}
        />
      )}

      {activeBottomTab === 'edit-text' && (
        <EditTextSheet
          primarySelectedElem={primarySelectedElem}
          updateSelected={updateSelected}
        />
      )}
    </div>
  )
}
