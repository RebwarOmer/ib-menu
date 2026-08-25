export const DEFAULT_PAGES = [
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
        fontFamily: 'Rabar_032',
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

export const SHAPES_LIST = [
  { id: 'square', width: 180, height: 210, radius: '12px', isLine: false },
  { id: 'circle', width: 180, height: 210, radius: '50%', isLine: false },
  { id: 'rectangle', width: 340, height: 140, radius: '12px', isLine: false },
  { id: 'line-h', width: 360, height: 4, radius: '2px', isLine: true, lineOrientation: 'horizontal' },
  { id: 'line-v', width: 4, height: 260, radius: '2px', isLine: true, lineOrientation: 'vertical' }
]
