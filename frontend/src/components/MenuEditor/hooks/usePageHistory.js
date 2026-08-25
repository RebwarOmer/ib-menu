import { useState, useEffect } from 'react'
import { DEFAULT_PAGES } from '../constants'

export function usePageHistory() {
  const [orientation, setOrientation] = useState(() => {
    return localStorage.getItem('ib_menu_orientation') || 'landscape'
  })
  const [activePageIndex, setActivePageIndex] = useState(0)

  const [pages, setPages] = useState(() => {
    try {
      const saved = localStorage.getItem('ib_menu_pages')
      return saved ? JSON.parse(saved) : DEFAULT_PAGES
    } catch (e) {
      console.error('Failed to parse saved pages:', e)
      return DEFAULT_PAGES
    }
  })

  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const currentPage = pages[activePageIndex] || pages[0]
  const elements = currentPage ? currentPage.elements : []
  const canvasWidth = orientation === 'portrait' ? 595 : 842
  const canvasHeight = orientation === 'portrait' ? 842 : 595

  useEffect(() => {
    try {
      localStorage.setItem('ib_menu_pages', JSON.stringify(pages))
    } catch (e) {
      console.error('Failed to save pages:', e)
    }
  }, [pages])

  useEffect(() => {
    try {
      localStorage.setItem('ib_menu_orientation', orientation)
    } catch (e) {
      console.error('Failed to save orientation:', e)
    }
  }, [orientation])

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

  const handleResetProgress = (setSelectedIds) => {
    if (window.confirm('ئایا دڵنیایت لە سڕینەوەی سەرجەم کارەکان و دەستپێکردنەوە لە سەرەتاوە؟')) {
      localStorage.removeItem('ib_menu_pages')
      localStorage.removeItem('ib_menu_orientation')
      setPages(DEFAULT_PAGES)
      setOrientation('landscape')
      if (setSelectedIds) setSelectedIds(['title-1'])
      setHistory([JSON.stringify(DEFAULT_PAGES)])
      setHistoryIndex(0)
    }
  }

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

  const addNewPage = () => {
    const newPage = {
      id: 'page-' + Date.now(),
      bgColor: '#ffffff',
      bgImage: null,
      elements: []
    }
    const newPages = [...pages, newPage]
    setPages(newPages)
    pushState(newPages)
    setActivePageIndex(newPages.length - 1)
  }

  const deletePage = (index) => {
    if (pages.length <= 1) return
    const newPages = pages.filter((_, idx) => idx !== index)
    setPages(newPages)
    pushState(newPages)
    if (activePageIndex >= newPages.length) {
      setActivePageIndex(newPages.length - 1)
    }
  }

  return {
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
    addNewPage,
    deletePage
  }
}
