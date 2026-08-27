import React, { useState } from 'react'
import { useMenuState } from './hooks/useMenuState'
import { useCanvasInteractions } from './hooks/useCanvasInteractions'
import { useMenuExport } from './hooks/useMenuExport'
import EditorHeader from './EditorHeader'
import CanvasStage from './CanvasStage'
import BottomSubToolSheet from './BottomSubToolSheet'
import BottomDockNav from './BottomDockNav'

export default function MenuEditor({ onBack }) {
  const [activeBottomTab, setActiveBottomTab] = useState(null)
  const [showZLayerMenu, setShowZLayerMenu] = useState(false)
  const [showStyleMenu, setShowStyleMenu] = useState(false)

  const menuState = useMenuState()
  const {
    orientation,
    setOrientation,
    activePageIndex,
    setActivePageIndex,
    selectedIds,
    setSelectedIds,
    clipboard,
    availableFonts,
    setAvailableFonts,
    pages,
    history,
    historyIndex,
    currentPage,
    elements,
    primarySelectedElem,
    canvasWidth,
    canvasHeight,
    handleUndo,
    handleRedo,
    handleResetProgress,
    updateCurrentPage,
    updateElements,
    bringToFront,
    sendToBack,
    moveUp,
    moveDown,
    bringForward,
    sendBackward,
    addNewPage,
    deletePage,
    duplicateSelected,
    copySelected,
    pasteClipboard,
    deleteSelected,
    addStandaloneText,
    addShapeElement,
    updateSelected,
    toggleSelectedStyle,
    applyPrebuiltTemplate
  } = menuState

  const canvasInteractions = useCanvasInteractions({
    orientation,
    canvasWidth,
    canvasHeight,
    selectedIds,
    setSelectedIds,
    elements,
    updateElements
  })

  const {
    canvasContainerRef,
    effectiveScale,
    manualZoom,
    setManualZoom,
    snapLines,
    handleStartDrag,
    handleRotateStart,
    handleResizeStart,
    handleMove,
    handleEnd
  } = canvasInteractions

  const menuExport = useMenuExport({
    selectedIds,
    setSelectedIds,
    canvasWidth,
    canvasHeight,
    orientation,
    setAvailableFonts,
    updateSelected,
    updateCurrentPage,
    elements,
    updateElements
  })

  const {
    isFullscreen,
    toggleFullScreen,
    isExporting,
    handleUploadCustomFont,
    handleUploadBgImage,
    handleUploadAsset,
    handleExportPDF
  } = menuExport

  return (
    <div
      dir="rtl"
      className="h-screen w-screen bg-[#0a0c10] text-slate-100 flex flex-col font-['Noto_Kufi_Arabic',sans-serif] select-none overflow-hidden touch-none"
      onMouseMove={handleMove}
      onMouseUp={handleEnd}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}
    >
      <EditorHeader
        onBack={onBack}
        handleUndo={handleUndo}
        handleRedo={handleRedo}
        historyIndex={historyIndex}
        historyLength={history.length}
        manualZoom={manualZoom}
        setManualZoom={setManualZoom}
        isFullscreen={isFullscreen}
        toggleFullScreen={toggleFullScreen}
        orientation={orientation}
        setOrientation={setOrientation}
        handleExportPDF={handleExportPDF}
        isExporting={isExporting}
        activeBottomTab={activeBottomTab}
        setActiveBottomTab={setActiveBottomTab}
      />

      <div className="flex-1 flex overflow-hidden relative">
        <CanvasStage
          canvasContainerRef={canvasContainerRef}
          canvasWidth={canvasWidth}
          canvasHeight={canvasHeight}
          effectiveScale={effectiveScale}
          snapLines={snapLines}
          currentPage={currentPage}
          elements={elements}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          setActiveBottomTab={setActiveBottomTab}
          handleStartDrag={handleStartDrag}
          handleRotateStart={handleRotateStart}
          handleResizeStart={handleResizeStart}
          duplicateSelected={duplicateSelected}
          copySelected={copySelected}
          pasteClipboard={pasteClipboard}
          clipboard={clipboard}
          deleteSelected={deleteSelected}
          showStyleMenu={showStyleMenu}
          setShowStyleMenu={setShowStyleMenu}
          showZLayerMenu={showZLayerMenu}
          setShowZLayerMenu={setShowZLayerMenu}
          updateSelected={updateSelected}
          toggleSelectedStyle={toggleSelectedStyle}
          updateElements={updateElements}
          bringToFront={() => bringToFront(setShowZLayerMenu)}
          moveUp={() => moveUp(setShowZLayerMenu)}
          moveDown={() => moveDown(setShowZLayerMenu)}
          sendToBack={() => sendToBack(setShowZLayerMenu)}
        />
      </div>

      <BottomSubToolSheet
        activeBottomTab={activeBottomTab}
        setActiveBottomTab={setActiveBottomTab}
        addStandaloneText={addStandaloneText}
        handleUploadAsset={handleUploadAsset}
        handleUploadCustomFont={handleUploadCustomFont}
        addShapeElement={addShapeElement}
        updateCurrentPage={updateCurrentPage}
        currentPage={currentPage}
        handleUploadBgImage={handleUploadBgImage}
        handleResetProgress={handleResetProgress}
        availableFonts={availableFonts}
        primarySelectedElem={primarySelectedElem}
        updateSelected={updateSelected}
        elements={elements}
        selectedIds={selectedIds}
        setSelectedIds={setSelectedIds}
        bringForward={bringForward}
        sendBackward={sendBackward}
        deleteSelected={deleteSelected}
        pages={pages}
        activePageIndex={activePageIndex}
        setActivePageIndex={setActivePageIndex}
        addNewPage={addNewPage}
        deletePage={deletePage}
        setOrientation={setOrientation}
        updateElements={updateElements}
        applyPrebuiltTemplate={applyPrebuiltTemplate}
      />

      <BottomDockNav
        selectedIds={selectedIds}
        setSelectedIds={setSelectedIds}
        activeBottomTab={activeBottomTab}
        setActiveBottomTab={setActiveBottomTab}
        duplicateSelected={duplicateSelected}
        deleteSelected={deleteSelected}
        pagesCount={pages.length}
      />
    </div>
  )
}
