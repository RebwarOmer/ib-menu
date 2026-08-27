import template3Complete from '../../../../assstes/menus/menu3/template3-blank .jpg'

export const TEMPLATE_3 = {
  id: 'example-menu-3',
  name: 'مێنیوی ٣ (Oriental Hotel Menu)',
  orientation: 'landscape',
  bgColor: '#d97706',
  bgImage: template3Complete,
  elements: [
    // Left Column Header: iByte RESTAURANT
    {
      id: 't3-title',
      type: 'title',
      x: 50,
      y: 65,
      width: 200,
      height: 40,
      zIndex: 2,
      text: 'iByte',
      fontFamily: 'Space Grotesk',
      fontSize: 26,
      color: '#2b1b12',
      align: 'center',
      isBold: true
    },
    {
      id: 't3-subtitle',
      type: 'standalone-text',
      x: 50,
      y: 102,
      width: 200,
      height: 25,
      zIndex: 2,
      text: 'RESTAURANT',
      fontFamily: 'Space Grotesk',
      fontSize: 16,
      color: '#3f2a1d',
      align: 'center',
      isBold: true
    },
    // Contact Info
    {
      id: 't3-phone',
      type: 'standalone-text',
      x: 50,
      y: 138,
      width: 200,
      height: 22,
      zIndex: 2,
      text: '077xxxxxxxx',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#3f2a1d',
      align: 'center',
      isBold: true
    },
    {
      id: 't3-web',
      type: 'standalone-text',
      x: 50,
      y: 158,
      width: 200,
      height: 22,
      zIndex: 2,
      text: 'info@i-byte.tech',
      fontFamily: 'Space Grotesk',
      fontSize: 12,
      color: '#3f2a1d',
      align: 'center',
      isBold: true
    },

    // Middle Column: Category 1 NOODLES
    {
      id: 't3-cat-noodles',
      type: 'standalone-text',
      x: 320,
      y: 65,
      width: 215,
      height: 30,
      zIndex: 2,
      text: 'NOODLES',
      fontFamily: 'Space Grotesk',
      fontSize: 20,
      color: '#2b1b12',
      align: 'center',
      isBold: true
    },
    {
      id: 't3-items-noodles',
      type: 'standalone-text',
      x: 320,
      y: 105,
      width: 215,
      height: 140,
      zIndex: 2,
      text: 'Egg Noodles ................. $5.00\nRice Noodles ................. $7.00\nCarrot Noodles .............. $6.50\nGarlic Noodles ............... $4.00\nButter Noodles ............... $5.50\nChicken Noodles ............. $6.50',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#2b1b12',
      align: 'left'
    },

    // Middle Column: Category 2 BURGER
    {
      id: 't3-cat-burger',
      type: 'standalone-text',
      x: 320,
      y: 280,
      width: 215,
      height: 30,
      zIndex: 2,
      text: 'BURGER',
      fontFamily: 'Space Grotesk',
      fontSize: 20,
      color: '#2b1b12',
      align: 'center',
      isBold: true
    },
    {
      id: 't3-items-burger',
      type: 'standalone-text',
      x: 320,
      y: 320,
      width: 215,
      height: 140,
      zIndex: 2,
      text: 'Butter Burger ................ $6.00\nBeef Burger .................. $7.00\nFruit Burger ................. $6.50\nLamb Burger .................. $8.00\nCheese Burger ................ $5.50\nButter Burger ................ $6.50',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#2b1b12',
      align: 'left'
    },

    // Right Column: Category 3 PIZZA
    {
      id: 't3-cat-pizza',
      type: 'standalone-text',
      x: 590,
      y: 65,
      width: 215,
      height: 30,
      zIndex: 2,
      text: 'PIZZA',
      fontFamily: 'Space Grotesk',
      fontSize: 20,
      color: '#2b1b12',
      align: 'center',
      isBold: true
    },
    {
      id: 't3-items-pizza',
      type: 'standalone-text',
      x: 590,
      y: 105,
      width: 215,
      height: 140,
      zIndex: 2,
      text: 'Onion Pizza .................. $5.00\nBeef Pizza .................. $7.00\nEgg Pizza .................... $6.50\nApple Pizza .................. $4.00\nCheese Pizza ................. $5.50\nChicken Pizza ................ $6.50',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#2b1b12',
      align: 'left'
    },

    // Right Column: Category 4 ICE CREAM
    {
      id: 't3-cat-icecream',
      type: 'standalone-text',
      x: 590,
      y: 280,
      width: 215,
      height: 30,
      zIndex: 2,
      text: 'ICE CREAM',
      fontFamily: 'Space Grotesk',
      fontSize: 20,
      color: '#2b1b12',
      align: 'center',
      isBold: true
    },
    {
      id: 't3-items-icecream',
      type: 'standalone-text',
      x: 590,
      y: 320,
      width: 215,
      height: 140,
      zIndex: 2,
      text: 'Cookie Dough ................ $6.00\nVanilla Bean ................ $7.00\nCotton Candy ................ $6.50\nPeanut Butter ............... $8.00\nApple Treat .................. $5.50\nHoney Treat .................. $6.50',
      fontFamily: 'Space Grotesk',
      fontSize: 13,
      color: '#2b1b12',
      align: 'left'
    }
  ]
}
