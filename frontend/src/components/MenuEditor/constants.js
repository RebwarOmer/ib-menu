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
  { id: 'circle-clean', name: 'بازنەیی (ڕووت/وێنە)', width: 160, height: 160, radius: '50%', isLine: false, hideFooter: true },
  { id: 'square-clean', name: 'چوارگۆشە (ڕووت/وێنە)', width: 160, height: 160, radius: '16px', isLine: false, hideFooter: true },
  { id: 'rectangle-clean', name: 'لاکێشە (ڕووت/وێنە)', width: 280, height: 160, radius: '16px', isLine: false, hideFooter: true },
  { id: 'circle', name: 'بازنەیی + ناونیشان و نرخ', width: 180, height: 210, radius: '50%', isLine: false, hideFooter: false },
  { id: 'square', name: 'چوارگۆشە + ناونیشان و نرخ', width: 180, height: 210, radius: '16px', isLine: false, hideFooter: false },
  { id: 'rectangle', name: 'لاکێشە + ناونیشان و نرخ', width: 340, height: 140, radius: '16px', isLine: false, hideFooter: false },
  { id: 'line-h', name: 'هێڵی ئاسۆیی', width: 360, height: 4, radius: '2px', isLine: true, lineOrientation: 'horizontal' },
  { id: 'line-v', name: 'هێڵی ستونی', width: 4, height: 260, radius: '2px', isLine: true, lineOrientation: 'vertical' }
]
