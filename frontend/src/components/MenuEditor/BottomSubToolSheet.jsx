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
  deletePage,
  setOrientation,
  updateElements,
  applyPrebuiltTemplate
}) {
  if (!activeBottomTab) return null

  const needsSelection = ['font', 'color', 'stroke', 'opacity', 'edit-text'].includes(activeBottomTab)
  if (needsSelection && !primarySelectedElem) return null

  if (activeBottomTab === 'templates') {
    return (
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        onClick={() => setActiveBottomTab(null)}
      >
        <div
          className="w-full max-w-[760px] h-[640px] max-h-[88vh] bg-[#161922] border-2 border-amber-500/80 p-6 sm:p-8 text-slate-100 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95)] backdrop-blur-2xl flex flex-col relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 flex-shrink-0">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>تێمپلەتە ئامادەکراوەکان (Prebuilt Templates)</span>
            </h3>
            <button
              onClick={() => setActiveBottomTab(null)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-1">
            <TemplatesSheet
              updateCurrentPage={updateCurrentPage}
              setActiveBottomTab={setActiveBottomTab}
              setOrientation={setOrientation}
              updateElements={updateElements}
              applyPrebuiltTemplate={applyPrebuiltTemplate}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed bottom-20 inset-x-3 sm:left-1/2 sm:-translate-x-1/2 sm:w-[480px] z-40 bg-[#1c202d] border-2 border-amber-500/60 shadow-[0_15px_40px_rgba(0,0,0,0.9)] p-4 text-slate-100 max-h-[60vh] overflow-y-auto rounded-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
          {activeBottomTab === 'add' && <><Plus className="w-4 h-4" /> زیادکردنی ئەندام (Add)</>}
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
