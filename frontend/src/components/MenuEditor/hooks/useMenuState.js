import { usePageHistory } from './usePageHistory'
import { useElementActions } from './useElementActions'

export function useMenuState() {
  const pageHistory = usePageHistory()
  const {
    orientation,
    setOrientation,
    activePageIndex,
    setActivePageIndex,
    pages,
    setPages,
    history,
    historyIndex,
    currentPage,
    elements,
    canvasWidth,
    canvasHeight,
    pushState,
    handleUndo,
    handleRedo,
    handleResetProgress,
    updateCurrentPage,
    updateElements,
    applyPrebuiltTemplate,
    addNewPage,
    deletePage
  } = pageHistory

  const elementActions = useElementActions({
    elements,
    updateElements,
    canvasWidth,
    canvasHeight
  })

  const {
    selectedIds,
    setSelectedIds,
    clipboard,
    availableFonts,
    setAvailableFonts,
    primarySelectedElem,
    bringToFront,
    sendToBack,
    moveUp,
    moveDown,
    bringForward,
    sendBackward,
    duplicateSelected,
    copySelected,
    pasteClipboard,
    deleteSelected,
    addStandaloneText,
    addShapeElement,
    updateSelected,
    toggleSelectedStyle
  } = elementActions

  return {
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
    setPages,
    history,
    historyIndex,
    currentPage,
    elements,
    primarySelectedElem,
    canvasWidth,
    canvasHeight,
    pushState,
    handleUndo,
    handleRedo,
    handleResetProgress: () => handleResetProgress(setSelectedIds),
    updateCurrentPage,
    updateElements,
    applyPrebuiltTemplate,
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
    toggleSelectedStyle
  }
}
