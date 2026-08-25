import { useState, useEffect } from 'react'
import { domToJpeg } from 'modern-screenshot'
import jsPDF from 'jspdf'

export function useMenuExport({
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
}) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.log('Fullscreen error:', err))
    } else {
      if (document.exitFullscreen) document.exitFullscreen()
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const handleUploadCustomFont = (e) => {
    const file = e.target.files[0]
    if (file) {
      const fontName = 'CustomFont_' + Date.now()
      const reader = new FileReader()
      reader.onload = async (evt) => {
        try {
          const dataUrl = evt.target.result
          const styleEl = document.createElement('style')
          styleEl.setAttribute('data-custom-font', fontName)
          styleEl.textContent = `@font-face { font-family: '${fontName}'; src: url('${dataUrl}'); font-weight: normal; font-style: normal; }`
          document.head.appendChild(styleEl)

          const customFont = new FontFace(fontName, `url(${dataUrl})`)
          await customFont.load()
          document.fonts.add(customFont)

          const cleanLabel = file.name.replace(/\.[^/.]+$/, "")
          setAvailableFonts(prev => [...prev, { name: fontName, label: cleanLabel }])
          if (selectedIds.length > 0) updateSelected('fontFamily', fontName)
        } catch (err) {
          console.error('Failed to load custom font file:', err)
          alert('نەتوانرا فۆنتەکە باربکرێت. تکایە دڵنیا ببەرەوە لە فایلی .ttf یان .woff')
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUploadBgImage = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (evt) => updateCurrentPage('bgImage', evt.target.result)
      reader.readAsDataURL(file)
    }
  }

  const handleUploadAsset = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (evt) => {
        const newId = 'asset-' + Date.now()
        const maxZ = Math.max(...elements.map(e => e.zIndex || 1), 1)
        const newElem = {
          id: newId,
          type: 'asset-image',
          x: 150,
          y: 150,
          width: 140,
          height: 140,
          rotation: 0,
          zIndex: maxZ + 1,
          image: evt.target.result
        }
        updateElements([...elements, newElem])
        setSelectedIds([newId])
      }
      reader.readAsDataURL(file)
    }
  }

  const handleExportPDF = async () => {
    setIsExporting(true)
    const currentSelection = [...selectedIds]
    setSelectedIds([])
    await document.fonts.ready
    await new Promise(res => setTimeout(res, 300))

    const canvasElem = document.getElementById('a4-menu-canvas')
    if (canvasElem) {
      try {
        const imgData = await domToJpeg(canvasElem, {
          scale: 2,
          quality: 0.95,
          width: canvasWidth,
          height: canvasHeight
        })
        const pdf = new jsPDF({
          orientation: orientation === 'portrait' ? 'p' : 'l',
          unit: 'pt',
          format: [canvasWidth, canvasHeight]
        })
        pdf.addImage(imgData, 'JPEG', 0, 0, canvasWidth, canvasHeight)
        pdf.save(`IB_Menu_${orientation}.pdf`)
      } catch (err) {
        console.error('PDF Export Error:', err)
        window.print()
      }
    }
    setSelectedIds(currentSelection)
    setIsExporting(false)
  }

  return {
    isFullscreen,
    toggleFullScreen,
    isExporting,
    handleUploadCustomFont,
    handleUploadBgImage,
    handleUploadAsset,
    handleExportPDF
  }
}
