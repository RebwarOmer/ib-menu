import template2Complete from '../../../../assstes/menus/menu2/template2-blank.jpg'

export const TEMPLATE_2 = {
  id: 'example-menu-2',
  name: 'مێنیوی ٢ (Food Menu)',
  orientation: 'portrait',
  bgColor: '#0f172a',
  bgImage: template2Complete,
  elements: [
    // Header Website Link (Centered)
    {
      id: 'header-link-2',
      type: 'standalone-text',
      x: 50,
      y: 35,
      width: 495,
      height: 25,
      rotation: 0,
      zIndex: 2,
      text: 'www.menu.i-byte.tech',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#ffffff',
      align: 'center',
      isBold: true
    },
    // Main Title FOOD MENU (Centered)
    {
      id: 'title-food-menu-2',
      type: 'title',
      x: 50,
      y: 62,
      width: 495,
      height: 52,
      rotation: 0,
      zIndex: 2,
      text: 'FOOD MENU',
      fontFamily: 'Space Grotesk',
      fontSize: 38,
      color: '#ffffff',
      align: 'center',
      isBold: true
    },
    // Subtitle Restaurant Name (Centered)
    {
      id: 'subtitle-restaurant-2',
      type: 'standalone-text',
      x: 50,
      y: 118,
      width: 495,
      height: 30,
      rotation: 0,
      zIndex: 2,
      text: 'ibyte restaurant',
      fontFamily: 'Space Grotesk',
      fontSize: 18,
      color: '#fbbf24',
      align: 'center',
      isBold: true
    },

    // Category 1 Badge: MAIN COURSE
    {
      id: 'cat-badge-1',
      type: 'standalone-text',
      x: 60,
      y: 198,
      width: 150,
      height: 28,
      zIndex: 3,
      text: 'MAIN COURSE',
      fontFamily: 'Space Grotesk',
      fontSize: 14,
      color: '#0f172a',
      align: 'center',
      isBold: true
    },
    {
      id: 'cat-items-1',
      type: 'standalone-text',
      x: 60,
      y: 242,
      width: 235,
      height: 135,
      zIndex: 3,
      text: 'Cheeseburger ........... $34\nCheese Sandwich ....... $22\nChicken Burgers ........ $24\nSpicy Chicken ........... $33\nHot Dog ................. $23',
      fontFamily: 'Space Grotesk',
      fontSize: 15,
      color: '#ffffff',
      align: 'left',
      isBold: true
    },

    // Category 2 Badge: DRINKS
    {
      id: 'cat-badge-2',
      type: 'standalone-text',
      x: 340,
      y: 388,
      width: 150,
      height: 28,
      zIndex: 3,
      text: 'DRINKS',
      fontFamily: 'Space Grotesk',
      fontSize: 14,
      color: '#0f172a',
      align: 'center',
      isBold: true
    },
    {
      id: 'cat-items-2',
      type: 'standalone-text',
      x: 300,
      y: 432,
      width: 235,
      height: 135,
      zIndex: 3,
      text: 'Fresh Orange ............ $12\nIced Coffee ............. $15\nBerry Juice ............. $14\nLemon Mint ............. $10\nSoda Can ................ $08',
      fontFamily: 'Space Grotesk',
      fontSize: 15,
      color: '#ffffff',
      align: 'left',
      isBold: true
    },

    // Category 3 Badge: DESSERTS
    {
      id: 'cat-badge-3',
      type: 'standalone-text',
      x: 60,
      y: 578,
      width: 150,
      height: 28,
      zIndex: 3,
      text: 'DESSERTS',
      fontFamily: 'Space Grotesk',
      fontSize: 14,
      color: '#0f172a',
      align: 'center',
      isBold: true
    },
    {
      id: 'cat-items-3',
      type: 'standalone-text',
      x: 60,
      y: 622,
      width: 235,
      height: 135,
      zIndex: 3,
      text: 'Lava Cake .............. $18\nTiramisu Cup ........... $16\nVanilla Ice ............ $12\nFruit Tart ............. $15\nBrownie Mix ............ $14',
      fontFamily: 'Space Grotesk',
      fontSize: 15,
      color: '#ffffff',
      align: 'left',
      isBold: true
    },

    // Phone Number & Email Footer (Centered)
    {
      id: 'phone-footer-2',
      type: 'standalone-text',
      x: 50,
      y: 785,
      width: 495,
      height: 30,
      zIndex: 5,
      text: '077xxxxxxx  |  info@i-byte.tech',
      fontFamily: 'Space Grotesk',
      fontSize: 15,
      color: '#fbbf24',
      align: 'center',
      isBold: true
    }
  ]
}
