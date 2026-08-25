import { useState, useRef, useEffect } from 'react'

export function useCanvasInteractions({
  orientation,
  canvasWidth,
  canvasHeight,
  selectedIds,
  setSelectedIds,
  elements,
  updateElements
}) {
  const canvasContainerRef = useRef(null)
  const [autoScale, setAutoScale] = useState(1)
  const [manualZoom, setManualZoom] = useState(1)
  const [snapLines, setSnapLines] = useState({ x: null, y: null })

  const [draggingId, setDraggingId] = useState(null)
  const [resizing, setResizing] = useState(null)
  const [rotating, setRotating] = useState(null)

  const dragStartPos = useRef({ x: 0, y: 0, initialPositions: {} })
  const effectiveScale = autoScale * manualZoom

  useEffect(() => {
    const updateScale = () => {
      if (canvasContainerRef.current) {
        const padding = 32
        const containerW = canvasContainerRef.current.clientWidth - padding
        const containerH = canvasContainerRef.current.clientHeight - padding
        if (containerW > 0 && containerH > 0) {
          const scaleW = containerW / canvasWidth
          const scaleH = containerH / canvasHeight
          setAutoScale(Math.min(scaleW, scaleH))
        }
      }
    }
    updateScale()
    const timer1 = setTimeout(updateScale, 50)
    const timer2 = setTimeout(updateScale, 350)
    window.addEventListener('resize', updateScale)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      window.removeEventListener('resize', updateScale)
    }
  }, [orientation, canvasWidth, canvasHeight])

  useEffect(() => {
    const container = canvasContainerRef.current
    if (!container) return
    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault()
        const zoomDelta = e.deltaY < 0 ? 0.1 : -0.1
        setManualZoom(prev => Math.min(2.5, Math.max(0.3, prev + zoomDelta)))
      }
    }
    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [])

  const getEventCoords = (e) => {
    if (e.touches && e.touches.length > 0) {
      return { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY }
    }
    return { clientX: e.clientX, clientY: e.clientY }
  }

  const handleStartDrag = (e, id) => {
    e.stopPropagation()
    const coords = getEventCoords(e)
    let newSelected = [...selectedIds]
    if (e.shiftKey || e.ctrlKey || e.metaKey) {
      if (newSelected.includes(id)) {
        newSelected = newSelected.filter(item => item !== id)
      } else {
        newSelected.push(id)
      }
    } else {
      if (!newSelected.includes(id)) {
        newSelected = [id]
      }
    }
    setSelectedIds(newSelected)
    setDraggingId(id)

    const initPos = {}
    elements.forEach(el => {
      if (newSelected.includes(el.id)) {
        initPos[el.id] = { x: el.x, y: el.y }
      }
    })

    dragStartPos.current = {
      x: coords.clientX / effectiveScale,
      y: coords.clientY / effectiveScale,
      initialPositions: initPos
    }
  }

  const handleRotateStart = (e, id) => {
    e.stopPropagation()
    if (e.cancelable) e.preventDefault()
    const coords = getEventCoords(e)
    const elem = elements.find(el => el.id === id)
    if (elem) {
      const elemCenterX = elem.x + elem.width / 2
      const elemCenterY = elem.y + elem.height / 2
      setRotating({
        id,
        centerX: elemCenterX,
        centerY: elemCenterY,
        startAngle: Math.atan2((coords.clientY / effectiveScale) - elemCenterY, (coords.clientX / effectiveScale) - elemCenterX) * (180 / Math.PI),
        initialRotation: elem.rotation || 0
      })
    }
  }

  const handleResizeStart = (e, id, handle) => {
    e.stopPropagation()
    if (e.cancelable) e.preventDefault()
    const coords = getEventCoords(e)
    setSelectedIds([id])
    const elem = elements.find(el => el.id === id)
    if (elem) {
      setResizing({
        id,
        handle,
        startX: coords.clientX / effectiveScale,
        startY: coords.clientY / effectiveScale,
        startW: elem.width,
        startH: elem.height,
        startElemX: elem.x,
        startElemY: elem.y
      })
    }
  }

  const handleMove = (e) => {
    const coords = getEventCoords(e)
    if (rotating) {
      const curAngle = Math.atan2((coords.clientY / effectiveScale) - rotating.centerY, (coords.clientX / effectiveScale) - rotating.centerX) * (180 / Math.PI)
      const diff = curAngle - rotating.startAngle
      const newRotation = Math.round((rotating.initialRotation + diff) % 360)
      updateElements(elements.map(el => el.id === rotating.id ? { ...el, rotation: newRotation } : el))
      return
    }

    if (resizing) {
      const dx = (coords.clientX / effectiveScale) - resizing.startX
      const dy = (coords.clientY / effectiveScale) - resizing.startY
      updateElements(elements.map(el => {
        if (el.id === resizing.id) {
          let newW = resizing.startW
          let newH = resizing.startH
          let newX = resizing.startElemX
          let newY = resizing.startElemY

          if (resizing.handle.includes('e')) newW = Math.max(30, resizing.startW + dx)
          if (resizing.handle.includes('s')) newH = Math.max(20, resizing.startH + dy)
          if (resizing.handle.includes('w')) {
            const possibleW = Math.max(30, resizing.startW - dx)
            newX = resizing.startElemX + (resizing.startW - possibleW)
            newW = possibleW
          }
          if (resizing.handle.includes('n')) {
            const possibleH = Math.max(20, resizing.startH - dy)
            newY = resizing.startElemY + (resizing.startH - possibleH)
            newH = possibleH
          }
          return { ...el, width: newW, height: newH, x: newX, y: newY }
        }
        return el
      }))
      return
    }

    if (draggingId) {
      const dx = (coords.clientX / effectiveScale) - dragStartPos.current.x
      const dy = (coords.clientY / effectiveScale) - dragStartPos.current.y
      let snapX = null
      let snapY = null
      const SNAP_THRESH = 8

      const targetX = dragStartPos.current.initialPositions[draggingId] ? dragStartPos.current.initialPositions[draggingId].x + dx : 0
      const targetY = dragStartPos.current.initialPositions[draggingId] ? dragStartPos.current.initialPositions[draggingId].y + dy : 0
      const elem = elements.find(el => el.id === draggingId)
      const elemW = elem ? elem.width : 0
      const elemH = elem ? elem.height : 0

      if (Math.abs((targetX + elemW / 2) - (canvasWidth / 2)) < SNAP_THRESH) snapX = canvasWidth / 2
      if (Math.abs((targetY + elemH / 2) - (canvasHeight / 2)) < SNAP_THRESH) snapY = canvasHeight / 2

      setSnapLines({ x: snapX, y: snapY })

      updateElements(elements.map(el => {
        if (selectedIds.includes(el.id) && dragStartPos.current.initialPositions[el.id]) {
          const init = dragStartPos.current.initialPositions[el.id]
          let finalX = Math.max(0, Math.min(canvasWidth - el.width, init.x + dx))
          let finalY = Math.max(0, Math.min(canvasHeight - el.height, init.y + dy))
          if (snapX !== null && el.id === draggingId) finalX = snapX - el.width / 2
          if (snapY !== null && el.id === draggingId) finalY = snapY - el.height / 2
          return { ...el, x: finalX, y: finalY }
        }
        return el
      }))
    }
  }

  const handleEnd = () => {
    setDraggingId(null)
    setResizing(null)
    setRotating(null)
    setSnapLines({ x: null, y: null })
  }

  return {
    canvasContainerRef,
    autoScale,
    manualZoom,
    setManualZoom,
    effectiveScale,
    snapLines,
    handleStartDrag,
    handleRotateStart,
    handleResizeStart,
    handleMove,
    handleEnd
  }
}
