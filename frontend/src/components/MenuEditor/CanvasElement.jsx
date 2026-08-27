import React from 'react'
import { Flame, RotateCw } from 'lucide-react'
import { VECTOR_SYMBOLS } from './SocialIcons'
import FloatingToolbar from './FloatingToolbar'

export default function CanvasElement({
  el,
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
  elements,
  bringToFront,
  moveUp,
  moveDown,
  sendToBack
}) {
  const isSelected = selectedIds.includes(el.id)
  const primarySelectedElem = elements.find(item => selectedIds.includes(item.id)) || el
  const iconObj = VECTOR_SYMBOLS.find(s => s.id === el.iconId)
  const IconComp = iconObj ? iconObj.icon : Flame
  const fontStyle = el.fontFamily || 'Rabar_032'

  const alignClass = el.align === 'left' ? 'text-left justify-start'
    : el.align === 'center' ? 'text-center justify-center'
    : el.align === 'justify' ? 'text-justify justify-between'
    : 'text-right justify-end'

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
      onClick={(e) => {
        e.stopPropagation()
        setSelectedIds([el.id])
      }}
      onDoubleClick={(e) => {
        e.stopPropagation()
        setSelectedIds([el.id])
        if (['standalone-text', 'title', 'item'].includes(el.type)) {
          setActiveBottomTab('edit-text')
        }
      }}
      style={{
        position: 'absolute',
        left: `${el.x}px`,
        top: `${el.y}px`,
        width: `${el.width}px`,
        height: `${el.height}px`,
        zIndex: isSelected ? 9999 : (el.zIndex || 1),
        transform: `rotate(${el.rotation || 0}deg)`,
        transformOrigin: 'center center',
        fontFamily: `${fontStyle}, 'Rabar_032', 'Noto Kufi Arabic', sans-serif`,
        fontSize: `${el.fontSize || 14}px`,
        boxSizing: 'border-box'
      }}
      className={`cursor-move transition-shadow flex flex-col overflow-visible relative p-1 ${
        isSelected ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-950 shadow-2xl z-50' : ''
      }`}
    >
      {el.type === 'standalone-text' && (
        <div
          className={`w-full h-full flex items-center tracking-normal leading-relaxed whitespace-pre-wrap ${alignClass} ${textStyleClasses}`}
          style={{ color: textColorValue, fontFamily: fontStyle }}
        >
          {el.text || <span className="opacity-40 italic">نووسینی دەق...</span>}
        </div>
      )}

      {el.type === 'asset-image' && (
        <img src={el.image} alt="asset" className="w-full h-full object-contain pointer-events-none" />
      )}

      {el.type === 'title' && (
        <div
          className={`w-full h-full flex items-center font-bold tracking-tight ${alignClass} ${textStyleClasses}`}
          style={{ color: textColorValue, fontFamily: fontStyle }}
        >
          {el.text || <span className="opacity-40 italic">سەر دێڕ...</span>}
        </div>
      )}

      {el.type === 'svg-icon' && (
        <div className="w-full h-full flex items-center justify-center">
          <IconComp className="w-full h-full object-contain transition-colors" style={{ color: el.color || '#ef4444' }} />
        </div>
      )}

      {el.type === 'divider' && (
        <div
          className="w-full h-full rounded-full transition-all"
          style={{
            backgroundColor: el.bgColor || el.color || '#b45309',
            opacity: el.opacity !== undefined ? el.opacity : 1
          }}
        />
      )}

      {el.type === 'item' && (
        <div className="w-full h-full flex flex-col justify-between">
          <div
            className={`w-full relative overflow-hidden flex items-center justify-center transition-all ${el.hideFooter ? 'h-full' : 'flex-1'}`}
            style={{
              backgroundColor: el.bgColor || (el.hideFooter ? 'transparent' : '#f8fafc'),
              border: el.showBorder ? `2px solid ${el.borderColor || '#cbd5e1'}` : 'none',
              borderRadius: el.radius || (el.hideFooter ? '0px' : '12px')
            }}
          >
            {el.image ? (
              <img
                src={el.image}
                alt="shape-img"
                className={`w-full h-full ${el.fitMode === 'contain' || el.bgColor === 'transparent' || el.hideFooter ? 'object-contain' : 'object-cover'} pointer-events-none`}
                style={{ borderRadius: el.radius || '0px' }}
              />
            ) : (
              <span className="text-[10px] text-slate-400 font-semibold italic p-1 text-center">
                وێنە باربکە
              </span>
            )}
          </div>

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

      <FloatingToolbar
        isSelected={isSelected}
        primarySelectedElem={primarySelectedElem}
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
        selectedIds={selectedIds}
        bringToFront={bringToFront}
        moveUp={moveUp}
        moveDown={moveDown}
        sendToBack={sendToBack}
      />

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
}
