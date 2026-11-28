/* ==========================================================================
   ARIZONA — IMAGES
   One image per product id (same ids as in js/menu-data.js).

   TO USE YOUR OWN PHOTOS:
     1. Put the photo in the folder  images/products/   e.g. images/products/pizza-arizona.jpg
        (square or 4:3, about 800 px wide, JPG or WebP, under ~150 KB is ideal)
     2. Replace the line below with:   'pizza-arizona': 'images/products/pizza-arizona.jpg',
   If a photo ever fails to load, the site automatically shows a branded illustration instead.

   The current photos are temporary stock photos from Unsplash.
   ========================================================================== */

(function () {
  var u = function (id, w) {
    return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 640) + '&q=70';
  };

  window.HERO_IMAGE = u('1513104890138-7c749659a591', 1100);

  window.IMAGES = {
    /* Pizza */
    'pizza-margarita':        u('1574071318508-1cdbab80d002'),
    'pizza-sallam-pule':      u('1565299624946-b28f40a0ae38'),
    'pizza-suxhuk-shpije':    u('1628840042765-356cda07504e'),
    'pizza-tuna':             u('1513104890138-7c749659a591'),
    'pizza-veggie':           u('1571407970349-bc81e7e96d47'),
    'pizza-arizona':          u('1590947132387-155cc02f3212'),
    'pizza-white':            u('1595854341625-f33ee10dbf94'),
    'pizza-buffalo-chicken':  u('1604382354936-07c5d9983bd3'),

    /* Toasts & sandwiches */
    'toast-kashkavall':       u('1528735602780-2552fd46c7af'),
    'toast-sallam-pule':      u('1553909489-cd47e0907980'),
    'toast-suxhuk-shpije':    u('1481070414801-51fd732d7184'),
    'toast-tuna':             u('1567234669003-dce7a7a88821'),
    'toast-proshute':         u('1539252554453-80ab65ce3586'),

    /* Coffee */
    'coffee-espresso':          u('1510707577719-ae7c14805e3a', 480),
    'coffee-macchiato':         u('1485808191679-5f86510681a2', 480),
    'coffee-cappuccino':        u('1572442388796-11668a67e53d', 480),
    'coffee-caramel-macchiato': u('1461023058943-07fcbe16d735', 480),
    'coffee-nescafe':           u('1517701604599-bb29b565090c', 480),
    'coffee-oreo':              u('1572490122747-3968b75cc699', 480),

    /* Drinks */
    'drink-water':            u('1548839140-29a749e1cf4d', 480),
    'drink-sparkling-water':  u('1523362628745-0c100150b504', 480),
    'drink-coca-cola':        u('1554866585-cd94860890b7', 480),
    'drink-schweppes':        u('1625772299848-391b6a87d7b3', 480),
    'drink-fanta':            u('1624517452488-04869289c4ca', 480),
    'drink-lemonade':         u('1621263764928-df1444c5e859', 480),
    'drink-borovnica':        u('1553530666-ba11a7da3888', 480),

    /* Freshly squeezed */
    'fresh-lemon':            u('1513558161293-cdaf765ed2fd', 480),
    'fresh-orange':           u('1600271886742-f049cd451bba', 480),
    'fresh-lemon-orange':     u('1622597467836-f3285f2131b8', 480)
  };
})();
