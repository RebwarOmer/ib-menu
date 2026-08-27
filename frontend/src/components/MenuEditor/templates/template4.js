import template4Complete from '../../../../assstes/menus/menu4/template4-blank.jpg'

export const TEMPLATE_4 = {
  id: 'example-menu-4',
  name: 'مێنیوی ٤ (Chalkboard Menu)',
  orientation: 'landscape',
  bgColor: '#0f172a',
  bgImage: template4Complete,
  elements: [
    // Top Left Header: iByte RESTAURANT
    {
      id: 't4-title',
      type: 'title',
      x: 55,
      y: 42,
      width: 220,
      height: 50,
      zIndex: 2,
      text: 'iByte',
      fontFamily: 'Space Grotesk',
      fontSize: 32,
      color: '#ffffff',
      align: 'left',
      isBold: true
    },
    {
      id: 't4-subtitle',
      type: 'standalone-text',
      x: 55,
      y: 92,
      width: 220,
      height: 30,
      zIndex: 2,
      text: 'RESTAURANT',
      fontFamily: 'Space Grotesk',
      fontSize: 20,
      color: '#ffffff',
      align: 'left',
      isBold: true
    },
    // Contact Info
    {
      id: 't4-phone',
      type: 'standalone-text',
      x: 80,
      y: 138,
      width: 180,
      height: 22,
      zIndex: 2,
      text: '077xxxxxxxx',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#e2e8f0',
      align: 'left',
      isBold: true
    },
    {
      id: 't4-web',
      type: 'standalone-text',
      x: 80,
      y: 160,
      width: 180,
      height: 22,
      zIndex: 2,
      text: 'info@i-byte.tech',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#e2e8f0',
      align: 'left',
      isBold: true
    },

    // Category 1: PIZZA (Fits on printed white badge)
    {
      id: 't4-cat-pizza',
      type: 'standalone-text',
      x: 65,
      y: 202,
      width: 95,
      height: 28,
      zIndex: 3,
      text: 'PIZZA',
      fontFamily: 'Space Grotesk',
      fontSize: 16,
      color: '#09090b',
      align: 'center',
      isBold: true
    },
    {
      id: 't4-items-pizza',
      type: 'standalone-text',
      x: 65,
      y: 242,
      width: 210,
      height: 130,
      zIndex: 3,
      text: 'Pan Pizza .................... $5.00\nBeef Pizza ................... $7.00\nChile Pizza .................. $6.50\nPlain Pizza .................. $4.00\nCheese Pizza ................. $5.50',
      fontFamily: 'Space Grotesk',
      fontSize: 14,
      color: '#ffffff',
      align: 'left'
    },

    // Category 2: BURGER (Fits on printed white badge)
    {
      id: 't4-cat-burger',
      type: 'standalone-text',
      x: 315,
      y: 60,
      width: 95,
      height: 28,
      zIndex: 3,
      text: 'BURGER',
      fontFamily: 'Space Grotesk',
      fontSize: 16,
      color: '#09090b',
      align: 'center',
      isBold: true
    },
    {
      id: 't4-items-burger',
      type: 'standalone-text',
      x: 315,
      y: 102,
      width: 210,
      height: 180,
      zIndex: 3,
      text: 'Pug Burger .................. $5.00\nBeef Burger .................. $7.00\nFruit Burger ................. $6.50\nChile Stuffed ................ $4.00\nCheese Burger ................ $5.50\nButter Burger ................ $6.50\nVegan Burger ................. $6.00',
      fontFamily: 'Space Grotesk',
      fontSize: 14,
      color: '#ffffff',
      align: 'left'
    },

    // Category 3: CAKES (Fits on printed white badge)
    {
      id: 't4-cat-cakes',
      type: 'standalone-text',
      x: 315,
      y: 320,
      width: 95,
      height: 28,
      zIndex: 3,
      text: 'CAKES',
      fontFamily: 'Space Grotesk',
      fontSize: 16,
      color: '#09090b',
      align: 'center',
      isBold: true
    },
    {
      id: 't4-items-cakes',
      type: 'standalone-text',
      x: 315,
      y: 362,
      width: 210,
      height: 160,
      zIndex: 3,
      text: 'Cheese Cake .................. $5.00\nCarrot Cake .................. $7.00\nCherry Cake .................. $6.50\nChocolate Cake ............... $4.00\nApple Cake ................... $3.50\nSponge Cake .................. $6.50',
      fontFamily: 'Space Grotesk',
      fontSize: 14,
      color: '#ffffff',
      align: 'left'
    },

    // Category 4: ICE CREAM (Fits on printed white badge)
    {
      id: 't4-cat-icecream',
      type: 'standalone-text',
      x: 565,
      y: 240,
      width: 110,
      height: 28,
      zIndex: 3,
      text: 'ICE CREAM',
      fontFamily: 'Space Grotesk',
      fontSize: 15,
      color: '#09090b',
      align: 'center',
      isBold: true
    },
    {
      id: 't4-items-icecream',
      type: 'standalone-text',
      x: 565,
      y: 282,
      width: 220,
      height: 230,
      zIndex: 3,
      text: 'Cookie Dough ................ $5.00\nVanilla Bean ................ $7.00\nCotton Candy ................ $6.50\nPeanut Butter ............... $4.00\nSalted Caramel .............. $6.50\nHoney Treat .................. $6.50\nRich Coco ................... $6.00\nGuava ....................... $5.00\nGreen Apple ................. $5.50',
      fontFamily: 'Space Grotesk',
      fontSize: 14,
      color: '#ffffff',
      align: 'left'
    }
  ]
}
