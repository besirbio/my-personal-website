/* ==========================================================================
   ARIZONA — MENU DATA
   This is the ONE place to edit products, prices, descriptions and labels.

   Each product:
     id     unique id (also used for the image, see js/images.js)
     name   a single string (same in every language) OR { sq, en, mk }
     price  number in MKD, or null to show "price coming soon"
     desc   { sq, en, mk }  (hidden automatically when it only repeats the name)
     badges optional: 'popular' | 'vegetarian' | 'new' | 'spicy' | 'signature' | 'fresh'
     addon  true for add-ons such as extra toppings (shown as a slim row, no photo)

   Category layout: 'feature' = larger cards with description,
                    'compact' = smaller photo tiles for drinks.
   ========================================================================== */

window.MENU = [
  {
    id: 'pizza',
    icon: 'pizza',
    layout: 'feature',
    title: { sq: 'Pica', en: 'Pizza', mk: 'Пица' },
    items: [
      {
        id: 'pizza-margarita', name: 'Margarita', price: 250, badges: ['vegetarian'],
        desc: {
          sq: 'Salcë e shefit, e mbuluar me djathë të freskët.',
          en: 'Chef’s sauce, topped with fresh cheese.',
          mk: 'Сос на шефот, прелиен со свежо сирење.'
        }
      },
      {
        id: 'pizza-sallam-pule', name: 'Sallam Pule', price: 300,
        desc: {
          sq: 'Proshutë, djathë dhe sallam pule i shijshëm.',
          en: 'Crispy, cheesy and loaded with delicious chicken salami.',
          mk: 'Кашкавал и вкусен пилешки салам.'
        }
      },
      {
        id: 'pizza-suxhuk-shpije', name: 'Suxhuk Shpije', price: 300,
        desc: {
          sq: 'Suxhuk shtëpiak, mozzarella dhe salcë domatesh.',
          en: 'Homemade suxhuk, mozzarella and tomato sauce.',
          mk: 'Домашен суџук, моцарела и сос од домати.'
        }
      },
      {
        id: 'pizza-tuna', name: 'Tuna', price: 300,
        desc: {
          sq: 'Ton, mozzarella dhe salcë domatesh.',
          en: 'Tuna, mozzarella and tomato sauce.',
          mk: 'Туна, моцарела и сос од домати.'
        }
      },
      {
        id: 'pizza-veggie', name: 'Veggie', price: 350, badges: ['vegetarian'],
        desc: {
          sq: 'Speca të gjelbër, kërpudha, qepë dhe ullinj të zinj.',
          en: 'Green pepper, mushrooms, onion and black olives.',
          mk: 'Зелена пиперка, печурки, кромид и црни маслинки.'
        }
      },
      {
        id: 'pizza-arizona', name: 'Arizona', price: 350, badges: ['signature'],
        desc: {
          sq: 'Suxhuk, proshutë, spec i gjelbër dhe kërpudha.',
          en: 'Suxhuk, cured meat, green pepper and mushrooms.',
          mk: 'Суџук, пршута, зелена пиперка и печурки.'
        }
      },
      {
        id: 'pizza-white', name: 'White Pizza', price: 350,
        desc: {
          sq: 'Pica e bardhë kremoze me aromë të pasur hudhre.',
          en: 'Creamy white pizza with a rich garlic flavour.',
          mk: 'Кремаста бела пица со богат вкус на лук.'
        }
      },
      {
        id: 'pizza-buffalo-chicken', name: 'Buffalo Chicken', price: 350, badges: ['spicy'],
        desc: {
          sq: 'Salcë pikante Buffalo mbi mish pule.',
          en: 'Spicy Buffalo sauce topped with chicken.',
          mk: 'Пилешко месо со пикантен Buffalo сос.'
        }
      },
      {
        id: 'pizza-extra-toppings', addon: true, price: 50,
        name: { sq: 'Shtesa', en: 'Extra toppings', mk: 'Дополнителни додатоци' },
        desc: { sq: 'Shtesa.', en: 'Extra toppings.', mk: 'Дополнителни додатоци.' }
      }
    ]
  },

  {
    id: 'toasts',
    icon: 'sandwich',
    layout: 'feature',
    title: { sq: 'Tosta & Sanduiçe', en: 'Toasts & Sandwiches', mk: 'Тостови и сендвичи' },
    items: [
      {
        id: 'toast-kashkavall', name: 'Kashkavall', price: 100, badges: ['vegetarian'],
        desc: { sq: 'Djathë.', en: 'Cheese.', mk: 'Кашкавал.' }
      },
      {
        id: 'toast-sallam-pule', name: 'Sallam Pule', price: 150,
        desc: { sq: 'Sallam pule.', en: 'Chicken salami.', mk: 'Пилешки салам.' }
      },
      {
        id: 'toast-suxhuk-shpije', name: 'Suxhuk Shpije', price: 150,
        desc: { sq: 'Suxhuk shtëpiak.', en: 'Homemade suxhuk.', mk: 'Домашен суџук.' }
      },
      {
        id: 'toast-tuna', name: 'Tuna', price: 180,
        desc: { sq: 'Ton.', en: 'Tuna.', mk: 'Туна.' }
      },
      {
        id: 'toast-proshute', name: 'Proshutë', price: 180,
        desc: { sq: 'Proshutë.', en: 'Cured meat.', mk: 'Пршута.' }
      }
    ]
  },

  {
    id: 'coffee',
    icon: 'coffee',
    layout: 'compact',
    title: { sq: 'Kafe', en: 'Coffee', mk: 'Кафе' },
    items: [
      { id: 'coffee-espresso', price: 80,
        name: { sq: 'Espresso', en: 'Espresso', mk: 'Еспресо' },
        desc: { sq: 'Espresso.', en: 'Espresso.', mk: 'Еспресо.' } },
      { id: 'coffee-macchiato', price: 100,
        name: { sq: 'Macchiato', en: 'Macchiato', mk: 'Макијато' },
        desc: { sq: 'Macchiato.', en: 'Macchiato.', mk: 'Макијато.' } },
      { id: 'coffee-cappuccino', price: 120,
        name: { sq: 'Cappuccino', en: 'Cappuccino', mk: 'Капучино' },
        desc: { sq: 'Cappuccino.', en: 'Cappuccino.', mk: 'Капучино.' } },
      { id: 'coffee-caramel-macchiato', price: 150,
        name: { sq: 'Caramel Macchiato', en: 'Caramel Macchiato', mk: 'Карамел макијато' },
        desc: { sq: 'Caramel Macchiato.', en: 'Caramel Macchiato.', mk: 'Карамел макијато.' } },
      { id: 'coffee-nescafe', price: 120,
        name: { sq: 'Nescafé', en: 'Nescafé', mk: 'Нескафе' },
        desc: { sq: 'Nescafé.', en: 'Nescafé.', mk: 'Нескафе.' } },
      { id: 'coffee-oreo', price: 190,
        name: { sq: 'Oreo Coffee', en: 'Oreo Coffee', mk: 'Орео кафе' },
        desc: { sq: 'Oreo Coffee.', en: 'Oreo Coffee.', mk: 'Орео кафе.' } }
    ]
  },

  {
    id: 'drinks',
    icon: 'soda',
    layout: 'compact',
    title: { sq: 'Pije', en: 'Drinks', mk: 'Пијалоци' },
    items: [
      { id: 'drink-water', price: 70,
        name: { sq: 'Ujë', en: 'Water', mk: 'Вода' },
        desc: { sq: 'Ujë.', en: 'Water.', mk: 'Вода.' } },
      { id: 'drink-sparkling-water', price: 70,
        name: { sq: 'Ujë i gazuar', en: 'Sparkling water', mk: 'Газирана вода' },
        desc: { sq: 'Ujë i gazuar.', en: 'Sparkling water.', mk: 'Газирана вода.' } },
      { id: 'drink-coca-cola', price: 100,
        name: { sq: 'Coca-Cola', en: 'Coca-Cola', mk: 'Кока-Кола' },
        desc: { sq: 'Coca-Cola.', en: 'Coca-Cola.', mk: 'Кока-Кола.' } },
      { id: 'drink-schweppes', price: 100,
        name: { sq: 'Schweppes', en: 'Schweppes', mk: 'Швепс' },
        desc: { sq: 'Schweppes.', en: 'Schweppes.', mk: 'Швепс.' } },
      { id: 'drink-fanta', price: 100,
        name: { sq: 'Fanta', en: 'Fanta', mk: 'Фанта' },
        desc: { sq: 'Fanta.', en: 'Fanta.', mk: 'Фанта.' } },
      { id: 'drink-lemonade', price: 60,
        name: { sq: 'Limonadë', en: 'Lemonade', mk: 'Лимонада' },
        desc: { sq: 'Limonadë.', en: 'Lemonade.', mk: 'Лимонада.' } },
      { id: 'drink-borovnica', price: 60,
        name: { sq: 'Borovnica', en: 'Borovnica', mk: 'Боровница' },
        desc: { sq: 'Borovnica.', en: 'Blueberry drink.', mk: 'Боровница.' } }
    ]
  },

  {
    id: 'fresh',
    icon: 'citrus',
    layout: 'compact',
    title: { sq: 'Të shtrydhura fresk', en: 'Freshly Squeezed', mk: 'Свежо цедени' },
    items: [
      { id: 'fresh-lemon', price: 150, badges: ['fresh'],
        name: { sq: 'Limon fresk', en: 'Fresh Lemon', mk: 'Свеж лимон' },
        desc: { sq: 'Limon i freskët i shtrydhur.', en: 'Freshly squeezed lemon.', mk: 'Свежо цеден лимон.' } },
      { id: 'fresh-orange', price: 150, badges: ['fresh'],
        name: { sq: 'Portokall fresk', en: 'Fresh Orange', mk: 'Свеж портокал' },
        desc: { sq: 'Portokall i freskët i shtrydhur.', en: 'Freshly squeezed orange.', mk: 'Свежо цеден портокал.' } },
      { id: 'fresh-lemon-orange', price: null, badges: ['fresh'], /* price not yet confirmed */
        name: { sq: 'Limon & Portokall', en: 'Lemon & Orange Mix', mk: 'Лимон и портокал' },
        desc: { sq: 'Përzierje limoni dhe portokalli.', en: 'Fresh lemon and orange mix.', mk: 'Мешавина од лимон и портокал.' } }
    ]
  }
];
