import React from 'react'
import CanvasElement from './CanvasElement'

export default function CanvasStage({
  canvasContainerRef,
  canvasWidth,
  canvasHeight,
  effectiveScale,
  snapLines,
  currentPage,
  elements,
  selectedIds,
  setSelectedIds,
  setActiveBottomTab,
  handleStartDrag,
  handleRotateStart,
  handleResizeStart,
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
  bringToFront,
  moveUp,
  moveDown,
  sendToBack
}) {
  return (
    <div
      ref={canvasContainerRef}
      className="flex-1 h-full overflow-auto overscroll-contain bg-[#0a0c10] relative min-w-0 flex items-center justify-center p-4 pb-24"
      onClick={() => {
        setSelectedIds([])
        setActiveBottomTab(null)
      }}
    >
      <div
        className="relative flex items-center justify-center flex-shrink-0 m-auto"
        style={{
          width: `${canvasWidth * effectiveScale}px`,
          height: `${canvasHeight * effectiveScale}px`
        }}
      >
        {snapLines.x !== null && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-50 pointer-events-none shadow-[0_0_8px_rgba(251,191,36,0.8)]"
            style={{ left: `${snapLines.x * effectiveScale}px` }}
          />
        )}
        {snapLines.y !== null && (
          <div
            className="absolute left-0 right-0 h-0.5 bg-amber-400 z-50 pointer-events-none shadow-[0_0_8px_rgba(251,191,36,0.8)]"
            style={{ top: `${snapLines.y * effectiveScale}px` }}
          />
        )}

        <div
          id="a4-menu-canvas"
          onClick={(e) => e.stopPropagation()}
          className="relative shadow-2xl rounded-sm transition-transform select-none overflow-visible flex-shrink-0"
          style={{
            width: `${canvasWidth}px`,
            height: `${canvasHeight}px`,
            transform: `scale(${effectiveScale})`,
            transformOrigin: 'center center',
            backgroundColor: currentPage ? (currentPage.bgColor || '#ffffff') : '#ffffff',
            backgroundImage: currentPage && currentPage.bgImage ? `url(${currentPage.bgImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {[...elements].sort((a, b) => (a.zIndex || 1) - (b.zIndex || 1)).map((el) => (
            <CanvasElement
              key={el.id}
              el={el}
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
              elements={elements}
              bringToFront={bringToFront}
              moveUp={moveUp}
              moveDown={moveDown}
              sendToBack={sendToBack}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
