import template1Blank from '../../../../assstes/menus/menu1/template1-blank.jpg'

export const TEMPLATE_1 = {
  id: 'example-menu-1',
  name: 'مێنیوی ١ (Example Menu 1)',
  orientation: 'portrait',
  bgColor: '#0d0d0d',
  bgImage: template1Blank,
  elements: [
    // Restaurant Title (Centered across canvas)
    {
      id: 'title-example-1',
      type: 'title',
      x: 50,
      y: 45,
      width: 495,
      height: 50,
      rotation: 0,
      zIndex: 2,
      text: 'ibyte restaurant',
      fontFamily: 'Rabar_032',
      fontSize: 32,
      color: '#ffffff',
      nameColor: '#ffffff',
      align: 'center',
      isBold: true
    },
    // Subtitle MENU (Centered across canvas)
    {
      id: 'subtitle-menu-1',
      type: 'standalone-text',
      x: 50,
      y: 92,
      width: 495,
      height: 40,
      rotation: 0,
      zIndex: 2,
      text: 'MENU',
      fontFamily: 'Rabar_032',
      fontSize: 28,
      color: '#ffffff',
      nameColor: '#ffffff',
      align: 'center',
      isBold: true
    },

    // Category 1: MAIN DISH (Centered)
    {
      id: 'cat-title-1',
      type: 'standalone-text',
      x: 50,
      y: 155,
      width: 495,
      height: 25,
      zIndex: 2,
      text: 'MAIN DISH',
      fontFamily: 'Rabar_032',
      fontSize: 20,
      color: '#fbbf24',
      align: 'center',
      isBold: true
    },
    {
      id: 'cat-items-1',
      type: 'standalone-text',
      x: 50,
      y: 185,
      width: 495,
      height: 100,
      zIndex: 2,
      text: 'LOREMITA DELICIA .................. $12.00\nSAMPLING FLAVOR .................. $18.50\nSPECIAL CHEF SELECTION .......... $24.00',
      fontFamily: 'Rabar_032',
      fontSize: 15,
      color: '#ffffff',
      align: 'center'
    },

    // Category 2: DRINKS (Centered)
    {
      id: 'cat-title-2',
      type: 'standalone-text',
      x: 50,
      y: 310,
      width: 495,
      height: 25,
      zIndex: 2,
      text: 'DRINKS & REFRESHMENTS',
      fontFamily: 'Rabar_032',
      fontSize: 20,
      color: '#fbbf24',
      align: 'center',
      isBold: true
    },
    {
      id: 'cat-items-2',
      type: 'standalone-text',
      x: 50,
      y: 340,
      width: 495,
      height: 100,
      zIndex: 2,
      text: 'FRESH ORANGE JUICE ............... $5.00\nICED MOCHA COFFEE ............... $7.50\nBERRY SMOOTHIE BOWL ............. $8.00',
      fontFamily: 'Rabar_032',
      fontSize: 15,
      color: '#ffffff',
      align: 'center'
    },

    // Category 3: DESSERT (Centered)
    {
      id: 'cat-title-3',
      type: 'standalone-text',
      x: 50,
      y: 465,
      width: 495,
      height: 25,
      zIndex: 2,
      text: 'SWEET DESSERT',
      fontFamily: 'Rabar_032',
      fontSize: 20,
      color: '#fbbf24',
      align: 'center',
      isBold: true
    },
    {
      id: 'cat-items-3',
      type: 'standalone-text',
      x: 50,
      y: 495,
      width: 495,
      height: 100,
      zIndex: 2,
      text: 'CHOCOLATE LAVA CAKE ............. $9.00\nTIRAMISU ITALIANO ................ $11.00\nVANILLA ICE CREAM ................ $6.50',
      fontFamily: 'Rabar_032',
      fontSize: 15,
      color: '#ffffff',
      align: 'center'
    },

    // Category 4: SPECIALS (Centered)
    {
      id: 'cat-title-4',
      type: 'standalone-text',
      x: 50,
      y: 620,
      width: 495,
      height: 25,
      zIndex: 2,
      text: 'HOUSE SPECIALS',
      fontFamily: 'Rabar_032',
      fontSize: 20,
      color: '#fbbf24',
      align: 'center',
      isBold: true
    },
    {
      id: 'cat-items-4',
      type: 'standalone-text',
      x: 50,
      y: 650,
      width: 495,
      height: 100,
      zIndex: 2,
      text: 'GRILL PLATTER SUPREME ........... $32.00\nSEAFOOD PASTA MIX ............... $28.00\nTRUFFLE BURGER DELUXE ........... $22.00',
      fontFamily: 'Rabar_032',
      fontSize: 15,
      color: '#ffffff',
      align: 'center'
    },

    // Website URL & Contact Footer (Centered)
    {
      id: 'website-footer-1',
      type: 'standalone-text',
      x: 50,
      y: 792,
      width: 495,
      height: 30,
      zIndex: 5,
      text: '077xxxxxxxx  |  info@i-byte.tech  |  www.menu.i-byte.tech',
      fontFamily: 'Rabar_032',
      fontSize: 13,
      color: '#0f172a',
      align: 'center',
      isBold: true
    }
  ]
}
