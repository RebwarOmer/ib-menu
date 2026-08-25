import React, { useState, useRef, useEffect } from 'react'
import { domToJpeg } from 'modern-screenshot'
import jsPDF from 'jspdf'
import {
  Flame,
  Leaf,
  Utensils,
  Wine,
  Pizza,
  Coffee,
  Star,
  Tag,
  Zap,
  Sparkles,
  ChefHat,
  Dumbbell,
  Apple,
  Wheat,
  Droplet,
  Copy,
  Clipboard,
  ClipboardCheck,
  Trash2,
  Upload,
  Type,
  RotateCw,
  Sliders,
  Maximize2,
  Minimize2,
  Undo2,
  Redo2,
  ArrowUp,
  ArrowDown,
  ChevronsUp,
  ChevronsDown,
  ChevronDown,
  MoreHorizontal,
  Download,
  ArrowLeft,
  ArrowRight,
  Loader2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Palette,
  Baseline,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  RotateCcw,
  Image as ImageIcon
} from 'lucide-react'

// Social Media Vector Icons
const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
)

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
)

const SnapchatIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
    <path d="M12.067 2c-3.774 0-6.176 2.593-6.176 5.867 0 1.258.423 2.518.898 3.498.2.412.382.788.382 1.05 0 .343-.377.674-.954 1.157-1.12.937-2.191.737-2.73.541-.212-.078-.4-.145-.55-.145-.371 0-.71.306-.71.745 0 .548.572.939 1.34 1.229 1.265.478 2.656.326 3.654.195.344-.045.642-.084.845-.084.223 0 .424.053.645.176.685.38 1.488 1.42 2.052 2.152.434.564.887 1.152 1.304 1.152.417 0 .87-.588 1.304-1.152.564-.732 1.367-1.772 2.052-2.152.221-.123.422-.176.645-.176.203 0 .501.039.845.084.998.131 2.389.283 3.654-.195.768-.29 1.34-.681 1.34-1.229 0-.439-.339-.745-.71-.745-.15 0-.338.067-.55.145-.539.196-1.61.396-2.73-.541-.577-.483-.954-.814-.954-1.157 0-.262.182-.638.382-1.05.475-.98.898-2.24.898-3.498C18.243 4.593 15.841 2 12.067 2z"/>
  </svg>
)

const TelegramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .54-1.43.53-.47-.01-1.37-.27-2.04-.49-.82-.27-1.47-.42-1.42-.88.03-.24.37-.49 1.02-.75 3.99-1.74 6.66-2.89 8.01-3.45 3.82-1.59 4.61-1.87 5.13-1.88.11 0 .37.03.54.17.14.12.18.28.2.4.01.06.02.2.01.32z"/>
  </svg>
)

const XTwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const DEFAULT_PAGES = [
  {
    id: 'page-1',
    bgColor: '#ffffff',
    bgImage: null,
    elements: [
      {
        id: 'title-1',
        type: 'title',
        x: 200,
        y: 40,
        width: 442,
        height: 60,
        rotation: 0,
        zIndex: 1,
        text: 'مێنیوی چێشتخانە',
        fontFamily: 'Noto Kufi Arabic',
        fontSize: 28,
        color: '#0f172a',
        nameColor: '#0f172a',
        align: 'center',
        isBold: true,
        isItalic: false,
        isUnderline: false,
        isStrikethrough: false
      }
    ]
  }
]

export default function MenuEditor({ onBack }) {
  // PERSISTENT LOCAL STORAGE INITIALIZATION (Orientation & Pages)
  const [orientation, setOrientation] = useState(() => {
    return localStorage.getItem('ib_menu_orientation') || 'landscape'
  })
  
  const [activePageIndex, setActivePageIndex] = useState(0)

  // Mobile portrait orientation & Fullscreen states
  const [isMobilePortrait, setIsMobilePortrait] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Side Tools Panel State
  const [toolsOpen, setToolsOpen] = useState(true)
  const [showAddMenu, setShowAddMenu] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  // Contextual Floating Tool Popovers
  const [showZLayerMenu, setShowZLayerMenu] = useState(false)
  const [showStyleMenu, setShowStyleMenu] = useState(false)

  // Custom Font Library State
  const [availableFonts, setAvailableFonts] = useState([
    { name: 'Noto Kufi Arabic', label: 'نووتۆ کوفی (کوردی)' },
    { name: 'Space Grotesk', label: 'Space Grotesk (ئینگلیزی)' }
  ])

  // Auto-Scaling & Manual Pinch/Wheel Stage Zoom
  const canvasContainerRef = useRef(null)
  const [autoScale, setAutoScale] = useState(1)
  const [manualZoom, setManualZoom] = useState(1)

  // UNDO / REDO HISTORY SYSTEM
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  // Canvas Snap Lines State
  const [snapLines, setSnapLines] = useState({ x: null, y: null })

  // PAGES STATE WITH LOCALSTORAGE INITIALIZATION
  const [pages, setPages] = useState(() => {
    try {
      const saved = localStorage.getItem('ib_menu_pages')
      return saved ? JSON.parse(saved) : DEFAULT_PAGES
    } catch (e) {
      console.error('Failed to parse saved pages:', e)
      return DEFAULT_PAGES
    }
  })

  // AUTO-SAVE TO LOCALSTORAGE ON CHANGES
  useEffect(() => {
    try {
      localStorage.setItem('ib_menu_pages', JSON.stringify(pages))
    } catch (e) {
      console.error('Failed to save pages to localStorage:', e)
    }
  }, [pages])

  useEffect(() => {
    try {
      localStorage.setItem('ib_menu_orientation', orientation)
    } catch (e) {
      console.error('Failed to save orientation to localStorage:', e)
    }
  }, [orientation])

  // Multi-Selection State & Clipboard State
  const [selectedIds, setSelectedIds] = useState(['title-1'])
  const [clipboard, setClipboard] = useState(null)
  const [draggingId, setDraggingId] = useState(null)
  const [resizing, setResizing] = useState(null)
  const [rotating, setRotating] = useState(null)

  const dragStartPos = useRef({ x: 0, y: 0, initialPositions: {} })

  const currentPage = pages[activePageIndex] || pages[0]
  const elements = currentPage ? currentPage.elements : []
  const primarySelectedElem = elements.find(el => selectedIds.includes(el.id))

  // Canvas dimensions
  const canvasWidth = orientation === 'portrait' ? 595 : 842
  const canvasHeight = orientation === 'portrait' ? 842 : 595

  // Combined scale factor
  const effectiveScale = autoScale * manualZoom

  // IMMERSIVE BLOXORZ-LIKE FULLSCREEN ENGINE FOR MOBILE LANDSCAPE APP EXPERIENCE
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.log('Fullscreen error:', err)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  // Mobile Orientation Detector & Auto Fullscreen
  useEffect(() => {
    const checkOrientation = () => {
      const isPortrait = window.innerWidth < 768 && window.innerHeight > window.innerWidth
      setIsMobilePortrait(isPortrait)
    }
    checkOrientation()
    window.addEventListener('resize', checkOrientation)
    return () => window.removeEventListener('resize', checkOrientation)
  }, [])

  // Keyboard Shortcuts (Ctrl+C, Ctrl+V, Delete)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        copySelected()
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        pasteClipboard()
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        deleteSelected()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIds, clipboard, elements])

  // History Push
  const pushState = (newPages) => {
    const nextHistory = history.slice(0, historyIndex + 1)
    setHistory([...nextHistory, JSON.stringify(newPages)])
    setHistoryIndex(nextHistory.length)
  }

  useEffect(() => {
    if (history.length === 0) {
      setHistory([JSON.stringify(pages)])
      setHistoryIndex(0)
    }
  }, [])

  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1
      setPages(JSON.parse(history[prevIndex]))
      setHistoryIndex(prevIndex)
    }
  }

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1
      setPages(JSON.parse(history[nextIndex]))
      setHistoryIndex(nextIndex)
    }
  }

  // RESET MENU / CLEAR LOCAL STORAGE PROGRESS
  const handleResetProgress = () => {
    if (window.confirm('ئایا دڵنیایت لە سڕینەوەی سەرجەم کارەکان و دەستپێکردنەوە لە سەرەتاوە؟')) {
      localStorage.removeItem('ib_menu_pages')
      localStorage.removeItem('ib_menu_orientation')
      setPages(DEFAULT_PAGES)
      setOrientation('landscape')
      setSelectedIds(['title-1'])
      setHistory([JSON.stringify(DEFAULT_PAGES)])
      setHistoryIndex(0)
    }
  }

  // Calculate Responsive Canvas Auto-Scaling to Fill Space
  useEffect(() => {
    const updateScale = () => {
      if (canvasContainerRef.current) {
        const padding = 32
        const containerW = canvasContainerRef.current.clientWidth - padding
        const containerH = canvasContainerRef.current.clientHeight - padding
        if (containerW > 0 && containerH > 0) {
          const scaleW = containerW / canvasWidth
          const scaleH = containerH / canvasHeight
          const fitScale = Math.min(scaleW, scaleH)
          setAutoScale(fitScale)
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
  }, [orientation, canvasWidth, canvasHeight, toolsOpen])

  // SCOPED WHEEL & PINCH ZOOM LISTENER ON CANVAS CONTAINER ONLY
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

  // DYNAMIC BASE64 EMBEDDED FONT UPLOAD HANDLER (.ttf, .otf, .woff, .woff2)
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

          if (selectedIds.length > 0) {
            updateSelected('fontFamily', fontName)
          }
        } catch (err) {
          console.error('Failed to load custom font file:', err)
          alert('نەتوانرا فۆنتەکە باربکرێت. تکایە دڵنیا ببەرەوە لە فایلی .ttf یان .woff')
        }
      }
      reader.readAsDataURL(file)
    }
  }

  // BACKGROUND IMAGE UPLOAD HANDLER
  const handleUploadBgImage = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (evt) => {
        updateCurrentPage('bgImage', evt.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  // NATIVE BROWSER TEXT SHAPING HIGH-DPI PDF EXPORT
  const handleExportPDF = async () => {
    setIsExporting(true)
    const currentSelection = [...selectedIds]
    setSelectedIds([])

    await document.fonts.ready
    await new Promise((res) => setTimeout(res, 300))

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

  // Vector SVG Symbols
  const vectorSymbols = [
    { id: 'instagram', name: 'Instagram', icon: InstagramIcon, color: '#e1306c' },
    { id: 'facebook', name: 'Facebook', icon: FacebookIcon, color: '#1877f2' },
    { id: 'snapchat', name: 'Snapchat', icon: SnapchatIcon, color: '#fffc00' },
    { id: 'telegram', name: 'Telegram', icon: TelegramIcon, color: '#229ed9' },
    { id: 'x', name: 'X / Twitter', icon: XTwitterIcon, color: '#ffffff' },
    { id: 'flame', name: 'Spicy', icon: Flame, color: '#ef4444' },
    { id: 'leaf', name: 'Vegan', icon: Leaf, color: '#22c55e' },
    { id: 'utensils', name: 'Dining', icon: Utensils, color: '#f59e0b' },
    { id: 'wine', name: 'Drink', icon: Wine, color: '#a855f7' },
    { id: 'pizza', name: 'Pizza', icon: Pizza, color: '#eab308' },
    { id: 'coffee', name: 'Coffee', icon: Coffee, color: '#78350f' },
    { id: 'star', name: 'Star', icon: Star, color: '#eab308' },
    { id: 'tag', name: 'Discount', icon: Tag, color: '#3b82f6' },
    { id: 'zap', name: 'Fast', icon: Zap, color: '#eab308' },
    { id: 'sparkles', name: 'Special', icon: Sparkles, color: '#ec4899' },
    { id: 'chef', name: 'Chef', icon: ChefHat, color: '#f97316' },
    { id: 'dumbbell', name: 'Fitness', icon: Dumbbell, color: '#06b6d4' }
  ]

  const updateCurrentPage = (key, val) => {
    const updated = pages.map((p, idx) => idx === activePageIndex ? { ...p, [key]: val } : p)
    setPages(updated)
    pushState(updated)
  }

  const updateElements = (newElems) => {
    const updated = pages.map((p, idx) => idx === activePageIndex ? { ...p, elements: newElems } : p)
    setPages(updated)
    pushState(updated)
  }

  // Z-INDEX CONTROLS
  const bringToFront = () => {
    if (selectedIds.length === 0) return
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1), 1)
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: maxZ + 1 } : el))
    setShowZLayerMenu(false)
  }

  const sendToBack = () => {
    if (selectedIds.length === 0) return
    const minZ = Math.min(...elements.map(e => e.zIndex || 1), 1)
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: Math.max(1, minZ - 1) } : el))
    setShowZLayerMenu(false)
  }

  const moveUp = () => {
    if (selectedIds.length === 0) return
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: (el.zIndex || 1) + 1 } : el))
    setShowZLayerMenu(false)
  }

  const moveDown = () => {
    if (selectedIds.length === 0) return
    updateElements(elements.map(el => selectedIds.includes(el.id) ? { ...el, zIndex: Math.max(1, (el.zIndex || 1) - 1) } : el))
    setShowZLayerMenu(false)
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
    if (toCopy.length > 0) {
      setClipboard(toCopy)
    }
  }

  // PASTE COPIED ELEMENTS SYSTEM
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

  // 5 Clean Shapes: Square, Circle, Rectangle, Horizontal Line, Vertical Line
  const shapesList = [
    { id: 'square', width: 180, height: 210, radius: '12px', isLine: false },
    { id: 'circle', width: 180, height: 210, radius: '50%', isLine: false },
    { id: 'rectangle', width: 340, height: 140, radius: '12px', isLine: false },
    { id: 'line-h', width: 360, height: 4, radius: '2px', isLine: true, lineOrientation: 'horizontal' },
    { id: 'line-v', width: 4, height: 260, radius: '2px', isLine: true, lineOrientation: 'vertical' }
  ]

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
      fontFamily: 'Noto Kufi Arabic',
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
      itemName: '',
      itemPrice: '',
      itemDesc: '',
      fontFamily: 'Noto Kufi Arabic',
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

  const handleUploadImageIntoShape = (e) => {
    const file = e.target.files[0]
    if (file && selectedIds.length > 0) {
      const reader = new FileReader()
      reader.onload = (evt) => {
        updateSelected('image', evt.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const addVectorSymbol = (symObj) => {
    const newId = 'svg-symbol-' + Date.now()
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1), 1)
    const newElem = {
      id: newId,
      type: 'svg-icon',
      iconId: symObj.id,
      x: 100,
      y: 100,
      width: 50,
      height: 50,
      rotation: 0,
      zIndex: maxZ + 1,
      color: symObj.color,
      bgColor: 'transparent'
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

      if (Math.abs((targetX + elemW / 2) - (canvasWidth / 2)) < SNAP_THRESH) {
        snapX = canvasWidth / 2
      }
      if (Math.abs((targetY + elemH / 2) - (canvasHeight / 2)) < SNAP_THRESH) {
        snapY = canvasHeight / 2
      }

      setSnapLines({ x: snapX, y: snapY })

      updateElements(elements.map(el => {
        if (selectedIds.includes(el.id) && dragStartPos.current.initialPositions[el.id]) {
          const init = dragStartPos.current.initialPositions[el.id]
          let finalX = Math.max(0, Math.min(canvasWidth - el.width, init.x + dx))
          let finalY = Math.max(0, Math.min(canvasHeight - el.height, init.y + dy))

          if (snapX !== null && el.id === draggingId) {
            finalX = snapX - el.width / 2
          }
          if (snapY !== null && el.id === draggingId) {
            finalY = snapY - el.height / 2
          }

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

  return (
    <div
      dir="rtl"
      className="h-screen w-screen bg-[#0a0c10] text-slate-100 flex flex-col font-['Noto_Kufi_Arabic',sans-serif] select-none overflow-hidden touch-none"
      onMouseMove={handleMove}
      onMouseUp={handleEnd}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}
    >
      {/* MOBILE PORTRAIT WARNING OVERLAY WITH GAME-LIKE FULLSCREEN TRIGGER */}
      {isMobilePortrait && (
        <div className="fixed inset-0 z-50 bg-[#0f1117]/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-6 animate-pulse">
            <RotateCw className="w-10 h-10 animate-spin" />
          </div>
          <h2 className="text-2xl font-extrabold text-white mb-3">
            مۆبایلەکەت بکە بە باری ئاسۆیی (Landscape)
          </h2>
          <p className="text-sm text-slate-300 max-w-xs leading-relaxed mb-6">
            تکایە مۆبایلەکەت بچەرخێنە بۆ باری ئاسۆیی تاوەکو بتوانیت بە شێوازی بەرنامە (App Mode) ستۆدیۆکە بەکاربهێنیت.
          </p>
          <button
            onClick={toggleFullScreen}
            className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs shadow-lg flex items-center gap-2 active:scale-95"
          >
            <Maximize2 className="w-4 h-4" />
            <span>چوونە ناو باری سەرتاسەری (Fullscreen App)</span>
          </button>
        </div>
      )}

      {/* FIXED LTR STUDIO NAVBAR WITH CLEAN EMBEDDED ZOOM CONTROLS */}
      <header dir="ltr" className="h-14 sm:h-16 flex-shrink-0 border-b border-slate-800/80 bg-[#161922]/90 backdrop-blur-xl px-2 sm:px-4 flex items-center justify-between z-30 shadow-xl gap-1 sm:gap-2">
        {/* Left Section: Compact Back Button (No logo in studio mode as requested) */}
        <div className="flex items-center">
          <button
            onClick={onBack}
            className="p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-slate-700/80 bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-all flex items-center gap-1 hover:border-amber-500/40 shadow-sm active:scale-95 flex-shrink-0"
            title="گەڕانەوە (Back)"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">گەڕانەوە</span>
          </button>
        </div>

        {/* Center Section: Compact History Controls + EMBEDDED STAGE ZOOM PILL */}
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="flex items-center gap-0.5 sm:gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800/80 shadow-md">
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 disabled:opacity-25 text-slate-200 text-xs font-bold transition flex items-center justify-center active:scale-95"
              title="Undo"
            >
              <Undo2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
            </button>
            <div className="h-3 sm:h-4 w-px bg-slate-800" />
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 disabled:opacity-25 text-slate-200 text-xs font-bold transition flex items-center justify-center active:scale-95"
              title="Redo"
            >
              <Redo2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
            </button>
          </div>

          {/* EMBEDDED HEADER ZOOM PILL (- 100% +) ALWAYS VISIBLE, WASTES ZERO SPACE */}
          <div className="flex items-center gap-0.5 sm:gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800/80 shadow-md">
            <button
              onClick={() => setManualZoom(prev => Math.max(0.3, prev - 0.15))}
              className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition active:scale-95"
              title="Zoom Out"
            >
              <ZoomOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
            <button
              onClick={() => setManualZoom(1)}
              className="px-1.5 sm:px-2 py-0.5 rounded-md bg-slate-800 text-[10px] sm:text-[11px] font-mono font-bold text-amber-400 transition hover:bg-slate-700 min-w-[38px] sm:min-w-[48px] text-center"
              title="Reset Zoom (100%)"
            >
              {Math.round(manualZoom * 100)}%
            </button>
            <button
              onClick={() => setManualZoom(prev => Math.min(2.5, prev + 0.15))}
              className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition active:scale-95"
              title="Zoom In"
            >
              <ZoomIn className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Section: Orientation, FULLSCREEN APP MODE, Tools & PDF Export */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* BLOXORZ IMMERSIVE FULLSCREEN APP TOGGLE BUTTON */}
          <button
            onClick={toggleFullScreen}
            className={`p-1.5 sm:p-2 rounded-xl border transition-all text-xs font-bold flex items-center justify-center shadow-sm active:scale-95 ${
              isFullscreen ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-amber-500/20' : 'bg-slate-800/80 text-amber-400 border-slate-700 hover:border-amber-400'
            }`}
            title="Toggle Fullscreen App Mode"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>

          {/* PORTRAIT VS LANDSCAPE A4 TOGGLE */}
          <div className="flex items-center bg-slate-900/90 p-0.5 sm:p-1 rounded-xl border border-slate-800/80 text-xs shadow-inner flex-shrink-0">
            <button
              onClick={() => setOrientation('portrait')}
              className={`px-2 sm:px-3 py-1 rounded-lg font-bold transition-all text-[10px] sm:text-xs ${
                orientation === 'portrait' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              ستونی
            </button>
            <button
              onClick={() => setOrientation('landscape')}
              className={`px-2 sm:px-3 py-1 rounded-lg font-bold transition-all text-[10px] sm:text-xs ${
                orientation === 'landscape' ? 'bg-amber-400 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              ئاسۆیی
            </button>
          </div>

          {/* TOGGLE TOOLS PANEL */}
          <button
            onClick={() => setToolsOpen(!toolsOpen)}
            className={`p-1.5 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1 sm:gap-1.5 shadow-sm active:scale-95 flex-shrink-0 ${
              toolsOpen ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-amber-500/20' : 'bg-slate-800/80 text-slate-300 border-slate-700'
            }`}
            title="ئامرازەکان (Tools)"
          >
            <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">ئامرازەکان</span>
          </button>

          {/* RENAMED KURDISH PDF EXPORT BUTTON: داگرتنی pdf */}
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="px-2.5 sm:px-4 py-1.5 rounded-xl font-extrabold text-xs text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 transition-all shadow-md shadow-amber-500/20 hover:shadow-amber-500/35 active:scale-95 flex items-center gap-1 sm:gap-1.5 disabled:opacity-50 flex-shrink-0"
          >
            {isExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isExporting ? 'داگرتن...' : 'داگرتنی pdf'}</span>
            <span className="sm:hidden">{isExporting ? '...' : 'PDF'}</span>
          </button>
        </div>
      </header>

      {/* Editor Workspace with Isolated Scroll Areas */}
      <div className="flex-1 flex overflow-hidden relative h-[calc(100vh-4rem)]">
        {/* COLLAPSABLE TOOLS PANEL WITH INDEPENDENT ISOLATED SCROLL */}
        <div
          className={`bg-[#161922] border-r border-slate-800 flex flex-col h-full overflow-y-auto overscroll-contain z-20 flex-shrink-0 transition-all duration-300 ${
            toolsOpen ? 'w-full sm:w-80 p-4 relative' : 'w-0 p-0 overflow-hidden border-none'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {toolsOpen && (
            <div className="space-y-4 min-w-[280px] pb-8">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  ئامرازەکان و کۆنترۆڵەکان
                </h3>
                <div className="flex items-center gap-1">
                  <button
                    onClick={handleResetProgress}
                    className="p-1 text-slate-400 hover:text-red-400 transition"
                    title="سڕینەوەی سەرجەم کارەکان (Reset Progress)"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setToolsOpen(false)} className="text-xs text-slate-400 hover:text-white p-1">
                    &times;
                  </button>
                </div>
              </div>

              {/* SINGLE COMBINED ADD MENU BUTTON (Add Text, Add Image, Upload Font) */}
              <div className="relative">
                <button
                  onClick={() => setShowAddMenu(!showAddMenu)}
                  className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border border-amber-500/40 text-xs font-extrabold text-amber-300 flex items-center justify-between transition shadow-sm active:scale-95"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>+ زیادکردنی دەق / وێنە / فۆنت</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-amber-400 transition-transform duration-200 ${showAddMenu ? 'rotate-180' : ''}`} />
                </button>

                {showAddMenu && (
                  <div className="mt-2 p-2 bg-[#1c202c] border border-amber-500/30 rounded-xl space-y-1.5 shadow-xl">
                    {/* 1. Add Text */}
                    <button
                      onClick={() => {
                        addStandaloneText()
                        setShowAddMenu(false)
                      }}
                      className="w-full py-2 px-3 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2.5 transition text-right"
                    >
                      <Type className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>+ زیادکردنی دەق</span>
                    </button>

                    {/* 2. Add Image (Renamed to زیادکردنی وێنە) */}
                    <label className="w-full py-2 px-3 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2.5 cursor-pointer transition text-right">
                      <ImageIcon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>+ زیادکردنی وێنە</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          handleUploadAsset(e)
                          setShowAddMenu(false)
                        }}
                        className="hidden"
                      />
                    </label>

                    {/* 3. Upload Font */}
                    <label className="w-full py-2 px-3 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-xs font-semibold text-amber-300 flex items-center gap-2.5 cursor-pointer transition text-right">
                      <Baseline className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>+ بارکردنی فۆنت (.ttf, .woff)</span>
                      <input
                        type="file"
                        accept=".ttf,.otf,.woff,.woff2"
                        onChange={(e) => {
                          handleUploadCustomFont(e)
                          setShowAddMenu(false)
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* PASTE BUTTON IN SIDEBAR */}
              {clipboard && clipboard.length > 0 && (
                <button
                  onClick={pasteClipboard}
                  className="w-full py-2 px-3 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-xs font-semibold text-emerald-300 flex items-center justify-center gap-2 transition"
                >
                  <ClipboardCheck className="w-4 h-4 text-emerald-400" />
                  لکاندن ({clipboard.length})
                </button>
              )}

              {/* CANVAS BACKGROUND SETTINGS (Color & Background Image Option) */}
              <div className="bg-[#1c202c] p-3 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-amber-400" />
                  <span>پاشبنەمای پەڕە (Background)</span>
                </h4>

                <div className="flex items-center justify-between text-xs text-slate-300 bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <span>ڕەنگی پاشبنەما:</span>
                  <input
                    type="color"
                    value={currentPage ? (currentPage.bgColor || '#ffffff') : '#ffffff'}
                    onChange={(e) => updateCurrentPage('bgColor', e.target.value)}
                    className="w-8 h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                  />
                </div>

                {/* Background Image Upload */}
                <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800 space-y-1.5">
                  <label className="w-full py-1.5 px-2.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition">
                    <Upload className="w-3.5 h-3.5 text-amber-400" />
                    <span>+ بارکردنی وێنەی پاشبنەما</span>
                    <input type="file" accept="image/*" onChange={handleUploadBgImage} className="hidden" />
                  </label>

                  {currentPage && currentPage.bgImage && (
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-emerald-400 font-semibold">وێنەی پاشبنەما چالاکە</span>
                      <button
                        onClick={() => updateCurrentPage('bgImage', null)}
                        className="text-[10px] text-red-400 hover:underline"
                      >
                        سڕینەوەی وێنە
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Shapes & Lines Palette (Square, Circle, Rectangle, Horizontal Line, Vertical Line) */}
              <div className="bg-[#1c202c] p-3 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  شێوەکان و هێڵەکان
                </h4>
                <div className="grid grid-cols-5 gap-1.5">
                  {shapesList.map((shapeItem) => (
                    <button
                      key={shapeItem.id}
                      onClick={() => addShapeElement(shapeItem)}
                      className="h-11 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 hover:border-amber-400 flex items-center justify-center transition active:scale-95 shadow-sm p-1"
                      title={
                        shapeItem.id === 'square' ? 'چوارگۆشە' :
                        shapeItem.id === 'circle' ? 'بازنە' :
                        shapeItem.id === 'rectangle' ? 'لاڕێک' :
                        shapeItem.id === 'line-h' ? 'هێڵی ئاسۆیی' : 'هێڵی ستوونی'
                      }
                    >
                      {shapeItem.id === 'square' && (
                        <div className="w-5 h-5 border-2 border-amber-400 bg-amber-400/20 rounded-md" />
                      )}
                      {shapeItem.id === 'circle' && (
                        <div className="w-5 h-5 border-2 border-amber-400 bg-amber-400/20 rounded-full" />
                      )}
                      {shapeItem.id === 'rectangle' && (
                        <div className="w-7 h-4 border-2 border-amber-400 bg-amber-400/20 rounded-md" />
                      )}
                      {shapeItem.id === 'line-h' && (
                        <div className="w-6 h-1 bg-amber-400 rounded-full" />
                      )}
                      {shapeItem.id === 'line-v' && (
                        <div className="w-1 h-6 bg-amber-400 rounded-full" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Vector Symbols */}
              <div className="bg-[#1c202c] p-3 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  هێماکان و ڕەمزەکان
                </h4>
                <div className="grid grid-cols-6 gap-1 pt-1">
                  {vectorSymbols.map((symObj) => {
                    const IconComp = symObj.icon
                    return (
                      <button
                        key={symObj.id}
                        onClick={() => addVectorSymbol(symObj)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-amber-500/20 border border-slate-700 flex items-center justify-center transition"
                      >
                        <IconComp className="w-4 h-4" style={{ color: symObj.color }} />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Element Properties Inspector */}
              {primarySelectedElem && (
                <div className="bg-[#1c202c] p-3 rounded-xl border border-amber-500/40 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      دەستکاری هەڵبژێردراو
                    </h4>
                    <button onClick={deleteSelected} className="text-xs font-bold text-red-400 hover:text-red-300">
                      سڕینەوە
                    </button>
                  </div>

                  {/* LINE PROPERTIES INSPECTOR (For Horizontal / Vertical Lines) */}
                  {primarySelectedElem.type === 'divider' && (
                    <div className="p-2.5 bg-slate-900/90 rounded-xl border border-amber-500/30 space-y-3">
                      <label className="block text-[10px] font-bold text-amber-400 border-b border-slate-800 pb-1">
                        تایبەتمەندییەکانی هێڵ:
                      </label>
                      
                      {/* Line Color */}
                      <div>
                        <label className="block text-[9px] text-slate-300 mb-1">ڕەنگی هێڵ:</label>
                        <input
                          type="color"
                          value={primarySelectedElem.bgColor || primarySelectedElem.color || '#b45309'}
                          onChange={(e) => {
                            updateSelected('bgColor', e.target.value)
                            updateSelected('color', e.target.value)
                          }}
                          className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                        />
                      </div>

                      {/* Line Thickness */}
                      <div>
                        <div className="flex items-center justify-between text-[9px] text-slate-300 mb-1">
                          <span>ئەستووری هێڵ (Width/Thickness):</span>
                          <span className="font-mono font-bold text-amber-400">
                            {(primarySelectedElem.width < primarySelectedElem.height ? primarySelectedElem.width : primarySelectedElem.height) || 4}px
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="30"
                          value={(primarySelectedElem.width < primarySelectedElem.height ? primarySelectedElem.width : primarySelectedElem.height) || 4}
                          onChange={(e) => {
                            const val = parseInt(e.target.value) || 2
                            updateElements(elements.map(el => {
                              if (selectedIds.includes(el.id)) {
                                const isVert = el.height > el.width
                                return {
                                  ...el,
                                  width: isVert ? val : el.width,
                                  height: isVert ? el.height : val,
                                  lineThickness: val
                                }
                              }
                              return el
                            }))
                          }}
                          className="w-full accent-amber-400 cursor-pointer"
                        />
                      </div>

                      {/* Line Opacity */}
                      <div>
                        <div className="flex items-center justify-between text-[9px] text-slate-300 mb-1">
                          <span>ڕوونی هێڵ (Opacity):</span>
                          <span className="font-mono font-bold text-amber-400">
                            {Math.round((primarySelectedElem.opacity !== undefined ? primarySelectedElem.opacity : 1) * 100)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="1"
                          step="0.05"
                          value={primarySelectedElem.opacity !== undefined ? primarySelectedElem.opacity : 1}
                          onChange={(e) => updateSelected('opacity', parseFloat(e.target.value))}
                          className="w-full accent-amber-400 cursor-pointer"
                        />
                      </div>
                    </div>
                  )}

                  {/* FONT FAMILY SELECTOR DROPDOWN IN INSPECTOR */}
                  {(primarySelectedElem.type === 'title' || primarySelectedElem.type === 'standalone-text' || primarySelectedElem.type === 'item') && (
                    <div className="p-2 bg-slate-900/80 rounded-lg border border-slate-800 space-y-1">
                      <label className="block text-[10px] font-bold text-amber-400">
                        فۆنت (Font Family):
                      </label>
                      <select
                        value={primarySelectedElem.fontFamily || 'Noto Kufi Arabic'}
                        onChange={(e) => updateSelected('fontFamily', e.target.value)}
                        className="w-full px-2 py-1 bg-slate-900 rounded border border-slate-700 text-xs text-white"
                      >
                        {availableFonts.map((fObj) => (
                          <option key={fObj.name} value={fObj.name}>
                            {fObj.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* VECTOR SYMBOL COLOR PICKER */}
                  {primarySelectedElem.type === 'svg-icon' && (
                    <div className="p-2 bg-slate-900/80 rounded-lg border border-slate-800 space-y-1.5">
                      <label className="block text-[10px] font-bold text-amber-400">
                        ڕەنگی هێما / ڕەمز:
                      </label>
                      <input
                        type="color"
                        value={primarySelectedElem.color || '#ef4444'}
                        onChange={(e) => updateSelected('color', e.target.value)}
                        className="w-full h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                      />
                    </div>
                  )}

                  {/* UPLOAD IMAGE INTO ALL SHAPES */}
                  {primarySelectedElem.type === 'item' && (
                    <div className="p-2 bg-slate-900/80 rounded-lg border border-slate-800 space-y-1">
                      <label className="block text-[10px] font-bold text-amber-400">
                        + بارکردنی وێنە بۆ ناو شێوەکە:
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUploadImageIntoShape}
                        className="text-[11px] text-slate-400 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:bg-amber-500/20 file:text-amber-300 cursor-pointer"
                      />
                      {primarySelectedElem.image && (
                        <button
                          onClick={() => updateSelected('image', null)}
                          className="text-[10px] text-red-400 hover:underline block mt-1"
                        >
                          سڕینەوەی وێنەی ناو شێوە
                        </button>
                      )}
                    </div>
                  )}

                  {/* STANDALONE TEXT & TITLE COLOR CONTROLS */}
                  {(primarySelectedElem.type === 'title' || primarySelectedElem.type === 'standalone-text') && (
                    <div className="space-y-2">
                      <label className="block text-[10px] text-slate-400">دەق:</label>
                      <textarea
                        rows="2"
                        placeholder="نووسینی دەق..."
                        value={primarySelectedElem.text || ''}
                        onChange={(e) => updateSelected('text', e.target.value)}
                        className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-white resize-none text-right"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-400">ڕەنگی دەق:</label>
                          <input
                            type="color"
                            value={primarySelectedElem.color || primarySelectedElem.nameColor || '#fbbf24'}
                            onChange={(e) => updateSelected('color', e.target.value)}
                            className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400">قەبارەی فۆنت:</label>
                          <input
                            type="number"
                            value={primarySelectedElem.fontSize || 18}
                            onChange={(e) => updateSelected('fontSize', parseInt(e.target.value) || 14)}
                            className="w-full px-2 py-1 bg-slate-900 rounded border border-slate-700 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SHAPE ITEM & FOOTER STRIP CUSTOMIZATION */}
                  {primarySelectedElem.type === 'item' && (
                    <div className="space-y-2">
                      <label className="block text-[10px] text-slate-400">ناوی بڕگە:</label>
                      <input
                        type="text"
                        placeholder="نووسینی ناوی بڕگە..."
                        value={primarySelectedElem.itemName || ''}
                        onChange={(e) => updateSelected('itemName', e.target.value)}
                        className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-white text-right"
                      />
                      <label className="block text-[10px] text-slate-400">نرخ:</label>
                      <input
                        type="text"
                        placeholder="نموونە: 7000 IQD"
                        value={primarySelectedElem.itemPrice || ''}
                        onChange={(e) => updateSelected('itemPrice', e.target.value)}
                        className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-white text-right"
                      />
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div>
                          <label className="block text-[10px] text-amber-400 font-bold">ڕەنگی ناوی بڕگە:</label>
                          <input
                            type="color"
                            value={primarySelectedElem.nameColor || primarySelectedElem.color || '#fbbf24'}
                            onChange={(e) => updateSelected('nameColor', e.target.value)}
                            className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-emerald-400 font-bold">ڕەنگی نرخ:</label>
                          <input
                            type="color"
                            value={primarySelectedElem.priceColor || '#34d399'}
                            onChange={(e) => updateSelected('priceColor', e.target.value)}
                            className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                          />
                        </div>
                      </div>

                      {/* EDIT FOOTER CONTAINER SHAPE & BACKGROUND COLOR */}
                      <div className="p-2 bg-slate-900/90 rounded-lg border border-slate-800 space-y-2 mt-2">
                        <label className="block text-[10px] font-bold text-amber-300">
                          دەستکاری ڕەنگی نیشانەی نرخ و ناو:
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] text-slate-400">ڕەنگی پاشبنەما:</label>
                            <input
                              type="color"
                              value={primarySelectedElem.footerBgColor || '#1e293b'}
                              onChange={(e) => updateSelected('footerBgColor', e.target.value)}
                              className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] text-slate-400">ڕەنگی چوارچێوە:</label>
                            <input
                              type="color"
                              value={primarySelectedElem.footerBorderColor || '#334155'}
                              onChange={(e) => updateSelected('footerBorderColor', e.target.value)}
                              className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* CENTER CANVAS STAGE AREA WITH INDEPENDENT WHEEL & PINCH ZOOM */}
        <div
          ref={canvasContainerRef}
          className="flex-1 h-full overflow-auto overscroll-contain bg-[#0a0c10] relative min-w-0 flex items-center justify-center p-4"
        >
          <div
            className="relative flex items-center justify-center flex-shrink-0 m-auto"
            style={{
              width: `${canvasWidth * effectiveScale}px`,
              height: `${canvasHeight * effectiveScale}px`
            }}
          >
            {/* SNAP GUIDES LINES */}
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
              {[...elements].sort((a, b) => (a.zIndex || 1) - (b.zIndex || 1)).map((el) => {
                const isSelected = selectedIds.includes(el.id)
                const iconObj = vectorSymbols.find(s => s.id === el.iconId)
                const IconComp = iconObj ? iconObj.icon : Flame
                const fontStyle = el.fontFamily || 'Noto Kufi Arabic'

                // Alignment Class Mapping
                const alignClass = el.align === 'left' ? 'text-left justify-start'
                  : el.align === 'center' ? 'text-center justify-center'
                  : el.align === 'justify' ? 'text-justify justify-between'
                  : 'text-right justify-end'

                // Text Styling Classes
                const textStyleClasses = `
                  ${el.isBold ? 'font-bold' : 'font-normal'}
                  ${el.isItalic ? 'italic' : ''}
                  ${el.isUnderline ? 'underline underline-offset-4' : ''}
                  ${el.isStrikethrough ? 'line-through' : ''}
                `

                const textColorValue = el.color || el.nameColor || '#0f172a'

                return (
                  <div
                    key={el.id}
                    onMouseDown={(e) => handleStartDrag(e, el.id)}
                    onTouchStart={(e) => handleStartDrag(e, el.id)}
                    style={{
                      position: 'absolute',
                      left: `${el.x}px`,
                      top: `${el.y}px`,
                      width: `${el.width}px`,
                      height: `${el.height}px`,
                      zIndex: isSelected ? 9999 : (el.zIndex || 1),
                      transform: `rotate(${el.rotation || 0}deg)`,
                      transformOrigin: 'center center',
                      fontFamily: `${fontStyle}, 'Noto Kufi Arabic', sans-serif`,
                      fontSize: `${el.fontSize || 14}px`,
                      boxSizing: 'border-box'
                    }}
                    className={`cursor-move transition-shadow flex flex-col overflow-visible relative p-1 ${
                      isSelected ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-950 shadow-2xl z-50' : ''
                    }`}
                  >
                    {/* Standalone Freeform Text */}
                    {el.type === 'standalone-text' && (
                      <div
                        className={`w-full h-full flex items-center tracking-normal leading-relaxed whitespace-pre-wrap ${alignClass} ${textStyleClasses}`}
                        style={{ color: textColorValue, fontFamily: fontStyle }}
                      >
                        {el.text || <span className="opacity-40 italic">نووسینی دەق...</span>}
                      </div>
                    )}

                    {/* Custom Uploaded Graphic Asset */}
                    {el.type === 'asset-image' && (
                      <img src={el.image} alt="asset" className="w-full h-full object-contain pointer-events-none" />
                    )}

                    {/* Title Element */}
                    {el.type === 'title' && (
                      <div
                        className={`w-full h-full flex items-center font-bold tracking-tight ${alignClass} ${textStyleClasses}`}
                        style={{ color: textColorValue, fontFamily: fontStyle }}
                      >
                        {el.text || <span className="opacity-40 italic">سەر دێڕ...</span>}
                      </div>
                    )}

                    {/* SVG Icon Element WITH CUSTOM COLOR */}
                    {el.type === 'svg-icon' && (
                      <div className="w-full h-full flex items-center justify-center">
                        <IconComp className="w-full h-full object-contain transition-colors" style={{ color: el.color || '#ef4444' }} />
                      </div>
                    )}

                    {/* Divider / Line Element */}
                    {el.type === 'divider' && (
                      <div
                        className="w-full h-full rounded-full transition-all"
                        style={{
                          backgroundColor: el.bgColor || el.color || '#b45309',
                          opacity: el.opacity !== undefined ? el.opacity : 1
                        }}
                      />
                    )}

                    {/* EVERY SHAPE ITEM HAS IMAGE CONTAINER + NAME | PRICE FOOTER STRIP */}
                    {el.type === 'item' && (
                      <div className="w-full h-full flex flex-col justify-between">
                        {/* Main Shape Image Container */}
                        <div
                          className="flex-1 w-full relative overflow-hidden flex items-center justify-center transition-all"
                          style={{
                            backgroundColor: el.bgColor || '#f8fafc',
                            border: el.showBorder ? `2px solid ${el.borderColor || '#cbd5e1'}` : 'none',
                            borderRadius: el.radius || '12px'
                          }}
                        >
                          {el.image ? (
                            <img
                              src={el.image}
                              alt="shape-img"
                              className="w-full h-full object-cover pointer-events-none"
                              style={{ borderRadius: el.radius || '12px' }}
                            />
                          ) : (
                            <span className="text-[10px] text-slate-400 font-semibold italic p-1 text-center">
                              وێنە باربکە
                            </span>
                          )}
                        </div>

                        {/* ALL SHAPES HAVE NAME | PRICE FOOTER UNDERNEATH */}
                        <div className="mt-1 flex items-center justify-center w-full">
                          <div
                            className="px-3 py-1 flex items-center justify-between gap-2.5 text-xs font-bold shadow-md transition-all max-w-full"
                            style={{
                              backgroundColor: el.footerBgColor || '#1e293b',
                              border: `1px solid ${el.footerBorderColor || '#334155'}`,
                              borderRadius: el.footerRadius || '8px'
                            }}
                          >
                            <span
                              className={`whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px] ${alignClass} ${textStyleClasses}`}
                              style={{ color: el.nameColor || el.color || '#fbbf24', fontFamily: fontStyle }}
                            >
                              {el.itemName || 'ناوی بڕگە'}
                            </span>
                            <span className="text-slate-400 font-normal">|</span>
                            <span
                              className="font-mono font-bold whitespace-nowrap flex-shrink-0"
                              style={{ color: el.priceColor || '#34d399' }}
                            >
                              {el.itemPrice || '0.00'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* PICSART FLOATING CONTEXTUAL TOOLBAR ANCHORED DIRECTLY ABOVE ELEMENT */}
                    {isSelected && (
                      <div
                        className="absolute -top-16 left-1/2 -translate-x-1/2 bg-slate-900/95 border border-amber-500/50 shadow-2xl rounded-2xl p-1.5 flex items-center gap-1.5 z-[9999] backdrop-blur-md"
                        onMouseDown={(e) => e.stopPropagation()}
                        onTouchStart={(e) => e.stopPropagation()}
                      >
                        {/* Duplicate */}
                        <button
                          onClick={duplicateSelected}
                          className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 flex items-center justify-center transition active:scale-95"
                          title="Duplicate"
                        >
                          <Copy className="w-4 h-4" />
                        </button>

                        {/* Copy */}
                        <button
                          onClick={copySelected}
                          className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition active:scale-95"
                          title="Copy (Ctrl+C)"
                        >
                          <Clipboard className="w-4 h-4" />
                        </button>

                        {/* PASTE BUTTON IN FLOATING TOOLBAR */}
                        <button
                          onClick={pasteClipboard}
                          disabled={!clipboard || clipboard.length === 0}
                          className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-emerald-400 flex items-center justify-center transition active:scale-95"
                          title="Paste (Ctrl+V)"
                        >
                          <ClipboardCheck className="w-4 h-4" />
                        </button>

                        {/* DISTINCT TEXT FORMATTING OR LINE ATTRIBUTES POPOVER BUTTON */}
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

                          {/* LINE ATTRIBUTES POPOVER (FOR HORIZONTAL/VERTICAL LINES) */}
                          {showStyleMenu && primarySelectedElem && primarySelectedElem.type === 'divider' && (
                            <div className="absolute top-12 right-0 bg-[#161922] border border-amber-500/40 rounded-2xl p-3 shadow-2xl flex flex-col gap-3 w-64 z-[99999] text-right">
                              <h4 className="text-[11px] font-bold text-amber-400 border-b border-slate-800 pb-1">
                                تایبەتمەندییەکانی هێڵ:
                              </h4>

                              {/* Color */}
                              <div>
                                <label className="block text-[10px] text-slate-300 mb-1">ڕەنگی هێڵ:</label>
                                <input
                                  type="color"
                                  value={primarySelectedElem.bgColor || primarySelectedElem.color || '#b45309'}
                                  onChange={(e) => {
                                    updateSelected('bgColor', e.target.value)
                                    updateSelected('color', e.target.value)
                                  }}
                                  className="w-full h-8 rounded-lg border border-slate-700 cursor-pointer bg-transparent"
                                />
                              </div>

                              {/* Thickness */}
                              <div>
                                <div className="flex items-center justify-between text-[10px] text-slate-300 mb-1">
                                  <span>ئەستووری هێڵ (Thickness):</span>
                                  <span className="font-mono font-bold text-amber-400">
                                    {(primarySelectedElem.width < primarySelectedElem.height ? primarySelectedElem.width : primarySelectedElem.height) || 4}px
                                  </span>
                                </div>
                                <input
                                  type="range"
                                  min="1"
                                  max="30"
                                  value={(primarySelectedElem.width < primarySelectedElem.height ? primarySelectedElem.width : primarySelectedElem.height) || 4}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value) || 2
                                    updateElements(elements.map(el => {
                                      if (selectedIds.includes(el.id)) {
                                        const isVert = el.height > el.width
                                        return {
                                          ...el,
                                          width: isVert ? val : el.width,
                                          height: isVert ? el.height : val,
                                          lineThickness: val
                                        }
                                      }
                                      return el
                                    }))
                                  }}
                                  className="w-full accent-amber-400 cursor-pointer"
                                />
                              </div>

                              {/* Opacity */}
                              <div>
                                <div className="flex items-center justify-between text-[10px] text-slate-300 mb-1">
                                  <span>ڕوونی هێڵ (Opacity):</span>
                                  <span className="font-mono font-bold text-amber-400">
                                    {Math.round((primarySelectedElem.opacity !== undefined ? primarySelectedElem.opacity : 1) * 100)}%
                                  </span>
                                </div>
                                <input
                                  type="range"
                                  min="0.1"
                                  max="1"
                                  step="0.05"
                                  value={primarySelectedElem.opacity !== undefined ? primarySelectedElem.opacity : 1}
                                  onChange={(e) => updateSelected('opacity', parseFloat(e.target.value))}
                                  className="w-full accent-amber-400 cursor-pointer"
                                />
                              </div>
                            </div>
                          )}

                          {/* TEXT FORMATTING & ALIGNMENT QUICK EDIT POPOVER */}
                          {showStyleMenu && primarySelectedElem && primarySelectedElem.type !== 'divider' && (
                            <div className="absolute top-12 right-0 bg-[#161922] border border-slate-700 rounded-2xl p-3 shadow-2xl flex flex-col gap-2.5 w-64 z-[99999] text-right">
                              {/* ALIGNMENT BUTTONS */}
                              <div>
                                <label className="block text-[10px] font-bold text-amber-400 mb-1">
                                  ڕێکخستنی شوێنی دەق (Alignment):
                                </label>
                                <div className="grid grid-cols-4 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                                  <button
                                    onClick={() => updateSelected('align', 'right')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'right' || !primarySelectedElem.align ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Right"
                                  >
                                    <AlignRight className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => updateSelected('align', 'center')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'center' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Center"
                                  >
                                    <AlignCenter className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => updateSelected('align', 'left')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'left' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Left"
                                  >
                                    <AlignLeft className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => updateSelected('align', 'justify')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.align === 'justify' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Justify (Full Width)"
                                  >
                                    <AlignJustify className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {/* BOLD / ITALIC / UNDERLINE / STRIKETHROUGH */}
                              <div>
                                <label className="block text-[10px] font-bold text-amber-400 mb-1">
                                  دیزاینی نووسین:
                                </label>
                                <div className="grid grid-cols-4 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                                  <button
                                    onClick={() => toggleSelectedStyle('isBold')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isBold ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Bold"
                                  >
                                    <Bold className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => toggleSelectedStyle('isItalic')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isItalic ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Italic"
                                  >
                                    <Italic className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => toggleSelectedStyle('isUnderline')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isUnderline ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Underline"
                                  >
                                    <Underline className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => toggleSelectedStyle('isStrikethrough')}
                                    className={`p-1.5 rounded-lg flex items-center justify-center ${primarySelectedElem.isStrikethrough ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                                    title="Strikethrough"
                                  >
                                    <Strikethrough className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {/* FONT SIZE SLIDER */}
                              <div>
                                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                                  <span>قەبارەی فۆنت:</span>
                                  <span className="font-bold text-amber-400">{primarySelectedElem.fontSize || 14}px</span>
                                </div>
                                <input
                                  type="range"
                                  min="10"
                                  max="72"
                                  value={primarySelectedElem.fontSize || 14}
                                  onChange={(e) => updateSelected('fontSize', parseInt(e.target.value))}
                                  className="w-full accent-amber-400 cursor-pointer"
                                />
                              </div>

                              {/* TEXT & FOOTER COLOR PICKERS */}
                              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
                                <div>
                                  <label className="block text-[9px] text-slate-400">ڕەنگی دەق:</label>
                                  <input
                                    type="color"
                                    value={primarySelectedElem.color || primarySelectedElem.nameColor || '#fbbf24'}
                                    onChange={(e) => updateSelected('color', e.target.value)}
                                    className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[9px] text-slate-400">ڕەنگی پاشبنەما:</label>
                                  <input
                                    type="color"
                                    value={primarySelectedElem.footerBgColor || '#1e293b'}
                                    onChange={(e) => updateSelected('footerBgColor', e.target.value)}
                                    className="w-full h-7 rounded border border-slate-700 cursor-pointer bg-transparent"
                                  />
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* THREE DOTS MENU */}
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
                            <div className="absolute top-12 right-0 bg-[#161922] border border-slate-700 rounded-2xl p-2 shadow-2xl flex flex-col gap-1 w-36 z-50">
                              <button
                                onClick={bringToFront}
                                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300 flex items-center gap-2"
                              >
                                <ChevronsUp className="w-4 h-4" /> بەرەوە پێشەوە
                              </button>
                              <button
                                onClick={moveUp}
                                className="px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2"
                              >
                                <ArrowUp className="w-4 h-4" /> یەک هەنگاو پێش
                              </button>
                              <button
                                onClick={moveDown}
                                className="px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2"
                              >
                                <ArrowDown className="w-4 h-4" /> یەک هەنگاو دوا
                              </button>
                              <button
                                onClick={sendToBack}
                                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-400 flex items-center gap-2"
                              >
                                <ChevronsDown className="w-4 h-4" /> ببەرەوە دواوە
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Delete */}
                        <button
                          onClick={deleteSelected}
                          className="w-10 h-10 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 flex items-center justify-center transition active:scale-95"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {/* ROTATE & 4-CORNER RESIZE HANDLES */}
                    {isSelected && (
                      <>
                        <div
                          onMouseDown={(e) => handleRotateStart(e, el.id)}
                          onTouchStart={(e) => handleRotateStart(e, el.id)}
                          className="absolute -top-7 left-1/2 -translate-x-1/2 w-6 h-6 bg-amber-400 border-2 border-slate-950 rounded-full cursor-grab flex items-center justify-center z-50 shadow-lg"
                          title="Rotate"
                        >
                          <RotateCw className="w-3 h-3 text-slate-950" />
                        </div>

                        <div onMouseDown={(e) => handleResizeStart(e, el.id, 'nw')} onTouchStart={(e) => handleResizeStart(e, el.id, 'nw')} className="absolute -top-2 -left-2 w-5 h-5 bg-amber-400 border-2 border-slate-950 rounded-full cursor-nwse-resize z-50 shadow" />
                        <div onMouseDown={(e) => handleResizeStart(e, el.id, 'ne')} onTouchStart={(e) => handleResizeStart(e, el.id, 'ne')} className="absolute -top-2 -right-2 w-5 h-5 bg-amber-400 border-2 border-slate-950 rounded-full cursor-nesw-resize z-50 shadow" />
                        <div onMouseDown={(e) => handleResizeStart(e, el.id, 'sw')} onTouchStart={(e) => handleResizeStart(e, el.id, 'sw')} className="absolute -bottom-2 -left-2 w-5 h-5 bg-amber-400 border-2 border-slate-950 rounded-full cursor-nesw-resize z-50 shadow" />
                        <div onMouseDown={(e) => handleResizeStart(e, el.id, 'se')} onTouchStart={(e) => handleResizeStart(e, el.id, 'se')} className="absolute -bottom-2 -right-2 w-5 h-5 bg-amber-400 border-2 border-slate-950 rounded-full cursor-nwse-resize z-50 shadow" />
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
