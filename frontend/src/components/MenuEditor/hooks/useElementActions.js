import { useState } from 'react'

export function useElementActions({
  elements,
  updateElements,
  canvasWidth,
  canvasHeight
}) {
  const [selectedIds, setSelectedIds] = useState(['title-1'])
  const [clipboard, setClipboard] = useState(null)
  const [availableFonts, setAvailableFonts] = useState([
    { name: 'Rabar_032', label: 'ڕابەر ٠٣٢ (کوردی)' },
    { name: 'Noto Kufi Arabic', label: 'نووتۆ کوفی (کوردی)' },
    { name: 'Space Grotesk', label: 'Space Grotesk (ئینگلیزی)' }
  ])

  const primarySelectedElem = elements.find(el => selectedIds.includes(el.id))

  const bringToFront = (setShowZLayerMenu) => {
    if (selectedIds.length === 0) return
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1), 1)
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: maxZ + 1 } : el))
    if (setShowZLayerMenu) setShowZLayerMenu(false)
  }

  const sendToBack = (setShowZLayerMenu) => {
    if (selectedIds.length === 0) return
    const minZ = Math.min(...elements.map(e => e.zIndex || 1), 1)
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: Math.max(1, minZ - 1) } : el))
    if (setShowZLayerMenu) setShowZLayerMenu(false)
  }

  const moveUp = (setShowZLayerMenu) => {
    if (selectedIds.length === 0) return
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: (el.zIndex || 1) + 1 } : el))
    if (setShowZLayerMenu) setShowZLayerMenu(false)
  }

  const moveDown = (setShowZLayerMenu) => {
    if (selectedIds.length === 0) return
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: Math.max(1, (el.zIndex || 1) - 1) } : el))
    if (setShowZLayerMenu) setShowZLayerMenu(false)
  }

  const bringForward = () => {
    if (selectedIds.length === 0) return
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: (el.zIndex || 1) + 1 } : el))
  }

  const sendBackward = () => {
    if (selectedIds.length === 0) return
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: Math.max(1, (el.zIndex || 1) - 1) } : el))
  }

  const duplicateSelected = () => {
    if (selectedIds.length === 0) return
    const toDuplicate = elements.filter(el => selectedIds.includes(el.id))
    const duplicated = toDuplicate.map((el, i) => ({
      ...el,
      id: el.id + '-copy-' + Date.now() + '-' + i,
      x: Math.min(canvasWidth - el.width, el.x + 25),
      y: Math.min(canvasHeight - el.height, el.y + 25),
      zIndex: (el.zIndex || 1) + 1
    }))
    updateElements([...elements, ...duplicated])
    setSelectedIds(duplicated.map(el => el.id))
  }

  const copySelected = () => {
    const toCopy = elements.filter(el => selectedIds.includes(el.id))
    if (toCopy.length > 0) setClipboard(toCopy)
  }

  const pasteClipboard = () => {
    if (!clipboard || clipboard.length === 0) return
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1), 1)
    const pasted = clipboard.map((el, i) => ({
      ...el,
      id: el.id + '-pasted-' + Date.now() + '-' + i,
      x: Math.min(canvasWidth - el.width, el.x + 30),
      y: Math.min(canvasHeight - el.height, el.y + 30),
      zIndex: maxZ + 1 + i
    }))
    updateElements([...elements, ...pasted])
    setSelectedIds(pasted.map(el => el.id))
  }

  const deleteSelected = () => {
    if (selectedIds.length === 0) return
    updateElements(elements.filter(el => !selectedIds.includes(el.id)))
    setSelectedIds([])
  }

  const addStandaloneText = () => {
    const newId = 'text-' + Date.now()
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1), 1)
    const newElem = {
      id: newId,
      type: 'standalone-text',
      x: 150,
      y: 150,
      width: 250,
      height: 45,
      rotation: 0,
      zIndex: maxZ + 1,
      text: '',
      fontFamily: 'Rabar_032',
      fontSize: 18,
      color: '#fbbf24',
      nameColor: '#fbbf24',
      align: 'right',
      isBold: false,
      isItalic: false,
      isUnderline: false,
      isStrikethrough: false,
      bgColor: 'transparent',
      showBorder: false
    }
    updateElements([...elements, newElem])
    setSelectedIds([newId])
  }

  const addShapeElement = (shapeItem) => {
    const newId = 'shape-' + Date.now()
    const isLine = shapeItem.isLine
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1), 1)
    const newElem = {
      id: newId,
      type: isLine ? 'divider' : 'item',
      shape: shapeItem.id,
      x: 150,
      y: 150,
      width: shapeItem.width,
      height: shapeItem.height,
      radius: shapeItem.radius || '0px',
      rotation: 0,
      zIndex: maxZ + 1,
      hideFooter: !!shapeItem.hideFooter,
      itemName: '',
      itemPrice: '',
      itemDesc: '',
      fontFamily: 'Rabar_032',
      fontSize: 14,
      align: 'right',
      color: '#fbbf24',
      nameColor: '#fbbf24',
      priceColor: '#34d399',
      bgColor: isLine ? '#b45309' : '#f8fafc',
      opacity: 1,
      footerBgColor: '#1e293b',
      footerBorderColor: '#334155',
      footerRadius: '8px',
      showBorder: !isLine,
      borderColor: '#cbd5e1',
      image: null
    }
    updateElements([...elements, newElem])
    setSelectedIds([newId])
  }

  const updateSelected = (key, val) => {
    updateElements(elements.map(el => {
      if (selectedIds.includes(el.id)) {
        const updated = { ...el, [key]: val }
        if (key === 'color') updated.nameColor = val
        if (key === 'nameColor') updated.color = val
        return updated
      }
      return el
    }))
  }

  const toggleSelectedStyle = (styleKey) => {
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, [styleKey]: !el[styleKey] } : el))
  }

  return {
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
  }
}
