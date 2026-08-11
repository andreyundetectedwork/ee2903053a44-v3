/* ==========================================================================
   Dr Food - JavaScript Logic
   Includes: Multilingual Data Dictionary, Live Status, Menu Filter & Search,
   Dynamic Rendering, Mobile Nav
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Current language state (default: 'sr')
  let currentLang = 'sr';
  let activeCategory = 'all';
  let searchQuery = '';

  // --- 1. TRANSLATION DICTIONARY ---
  const i18n = {
    sr: {
      statusChecking: "Provjera radnog vremena...",
      statusOpen: "OTVORENO • Radimo do ",
      statusClosed: "ZATVORENO • Otvaramo u 07:00",
      navAbout: "O nama",
      navMenu: "Jelovnik",
      navReviews: "Utisci",
      navContacts: "Kontakt",
      callBtn: "Pozovi odmah",
      heroBadge: "EST. 2015 • Podgorica",
      heroTitle: "Ukusi koji pokreću tvoj dan.",
      heroDesc: "Sveže pečene pice, hrskavi bureci, bogati sendviči i mirisna kafa. Brza i ukusna hrana pripremljena s pažnjom u srcu Podgorice.",
      viewMenuBtn: "Pogledaj jelovnik",
      orderCallBtn: "Naruči telefonom",
      ratingLabel: "Ocjena gostiju",
      hoursLabel: "Radno vreme (Pon-Pet)",
      badgeFresh: "Uvek sveže",
      badgeFreshSub: "Pečeno po narudžbi",
      badgeCoffee: "Vrhunska kafa",
      badgeCoffeeSub: "Espresso & Cappuccino",
      tagDoručak: "Doručak",
      burekTitle: "Bureci i Pite",
      burekDesc: "Sa sirom, mesom, spanaćem ili krompirom. Savršen početak jutra.",
      tagPopularno: "Popularno",
      sandwichesTitle: "Sendviči & Tortilje",
      sandwichesDesc: "Sa pršutom, kulenom, piletinom ili povrćem uz domaći kajmak.",
      tagOsvježenje: "Napici",
      coffeeTitle: "Kafa & Napici",
      coffeeDesc: "Espresso, Cappuccino, Deutch kafa i cijeđeni prirodni sokovi.",
      menuSubtitle: "Naša ponuda",
      menuTitle: "Kompletan Jelovnik",
      menuDesc: "Odaberite svoju omiljenu kategoriju ili pretražite jela po želji.",
      searchPlaceholder: "Pretraži jelovnik (npr. Pizza, Burek, Espresso)...",
      complaintNotice: "Knjiga žalbe nalazi se u šanku.",
      reviewsSubtitle: "Šta kažu naši gosti",
      reviewsTitle: "Utisci i Preporuke",
      contactsSubtitle: "Gdje se nalazimo",
      contactsTitle: "Posjetite nas ili naručite",
      contactsText: "Nalazimo se u Podgorici na adresi Ljubljanska ulica. Dođite na topli doručak ili nas pozovite za brzu pripremu hrane!",
      addressLabel: "Adresa",
      phoneLabel: "Telefon / Naručivanje",
      scheduleLabel: "Radno vrijeme",
      scheduleWeekdays: "Ponedjeljak – Petak: 07:00 – 18:00",
      scheduleSaturday: "Subota: 07:00 – 17:00",
      scheduleSunday: "Nedjelja: Ne radimo",
      mobileCall: "Pozovi",
      mobileMenu: "Meni",
      footerTagline: "Sveža hrana i vrhunska kafa u Podgorici od 2015. godine.",
      allRights: "Sva prava zadržana.",
      allCategories: "Sve",
      portionSmall: "180g",
      portionLarge: "360g",
      noResults: "Nijedan artikao ne odgovara vašoj pretrazi."
    },
    en: {
      statusChecking: "Checking working hours...",
      statusOpen: "OPEN • Open until ",
      statusClosed: "CLOSED • Opens at 07:00",
      navAbout: "About Us",
      navMenu: "Menu",
      navReviews: "Reviews",
      navContacts: "Contacts",
      callBtn: "Call Now",
      heroBadge: "EST. 2015 • Podgorica",
      heroTitle: "Flavors that power your day.",
      heroDesc: "Freshly baked pizzas, crispy burek, delicious sandwiches, and aromatic coffee. Fast and tasty food prepared with care in Podgorica.",
      viewMenuBtn: "Explore Menu",
      orderCallBtn: "Order by Phone",
      ratingLabel: "Guest Rating",
      hoursLabel: "Working Hours (Mon-Fri)",
      badgeFresh: "Always Fresh",
      badgeFreshSub: "Baked to Order",
      badgeCoffee: "Premium Coffee",
      badgeCoffeeSub: "Espresso & Cappuccino",
      tagDoručak: "Breakfast",
      burekTitle: "Burek & Pies",
      burekDesc: "Filled with cheese, meat, spinach, or potato. The perfect morning start.",
      tagPopularno: "Popular",
      sandwichesTitle: "Sandwiches & Wraps",
      sandwichesDesc: "Prosciutto, kulen, chicken, or veggies with traditional kajmak cream.",
      tagOsvježenje: "Beverages",
      coffeeTitle: "Coffee & Drinks",
      coffeeDesc: "Espresso, Cappuccino, Local Deutch Coffee, and fresh squeezed juices.",
      menuSubtitle: "Our Offerings",
      menuTitle: "Full Menu",
      menuDesc: "Select your favorite category or search for dishes below.",
      searchPlaceholder: "Search menu (e.g., Pizza, Burek, Espresso)...",
      complaintNotice: "The complaint book is available at the bar counter.",
      reviewsSubtitle: "What our guests say",
      reviewsTitle: "Reviews & Feedback",
      contactsSubtitle: "Where to find us",
      contactsTitle: "Visit Us or Order",
      contactsText: "Located in Podgorica on Ljubljanska Street. Stop by for a warm breakfast or call us for quick takeout!",
      addressLabel: "Address",
      phoneLabel: "Phone / Ordering",
      scheduleLabel: "Working Hours",
      scheduleWeekdays: "Monday – Friday: 07:00 – 18:00",
      scheduleSaturday: "Saturday: 07:00 – 17:00",
      scheduleSunday: "Sunday: Closed",
      mobileCall: "Call",
      mobileMenu: "Menu",
      footerTagline: "Fresh food and premium coffee in Podgorica since 2015.",
      allRights: "All rights reserved.",
      allCategories: "All",
      portionSmall: "180g",
      portionLarge: "360g",
      noResults: "No items match your search query."
    },
    ru: {
      statusChecking: "Проверка часов работы...",
      statusOpen: "ОТКРЫТО • Работаем до ",
      statusClosed: "ЗАКРЫТО • Открываемся в 07:00",
      navAbout: "О нас",
      navMenu: "Меню",
      navReviews: "Отзывы",
      navContacts: "Контакты",
      callBtn: "Позвонить",
      heroBadge: "EST. 2015 • Подгорица",
      heroTitle: "Вкусы, которые заряжают день.",
      heroDesc: "Свежая пицца, хрустящий бурек, сытные сэндвичи и ароматный кофе. Быстро и вкусно прямо в сердце Подгорицы.",
      viewMenuBtn: "Смотреть меню",
      orderCallBtn: "Заказать по телефону",
      ratingLabel: "Оценка гостей",
      hoursLabel: "Часы работы (Пн-Пт)",
      badgeFresh: "Всегда свежее",
      badgeFreshSub: "Выпекаем под заказ",
      badgeCoffee: "Отличный кофе",
      badgeCoffeeSub: "Эспрессо и капучино",
      tagDoručak: "Завтрак",
      burekTitle: "Буреки и Пироги",
      burekDesc: "С сыром, мясом, шпинатом или картофелем. Идеальное начало дня.",
      tagPopularno: "Популярное",
      sandwichesTitle: "Сэндвичи и Тортильи",
      sandwichesDesc: "С пршутом, куленом, курицей или овощами и традиционным каймаком.",
      tagOsvježenje: "Напитки",
      coffeeTitle: "Кофе и Напитки",
      coffeeDesc: "Эспрессо, капучино, кофе по-местному и свежевыжатые соки.",
      menuSubtitle: "Наше меню",
      menuTitle: "Полный ассортимент",
      menuDesc: "Выберите категорию или найдите нужное блюдо через поиск.",
      searchPlaceholder: "Поиск по меню (напр. Пицца, Бурек, Кофе)...",
      complaintNotice: "Книга жалоб находится у барной стойки.",
      reviewsSubtitle: "Отзывы посетителей",
      reviewsTitle: "Что говорят о Dr Food",
      contactsSubtitle: "Как нас найти",
      contactsTitle: "Приходите или заказывайте",
      contactsText: "Мы находимся в Подгорице на улице Ljubljanska. Заглядывайте на горячий завтрак или звоните для быстрого заказа!",
      addressLabel: "Адрес",
      phoneLabel: "Телефон / Заказ",
      scheduleLabel: "Часы работы",
      scheduleWeekdays: "Понедельник – Пятница: 07:00 – 18:00",
      scheduleSaturday: "Суббота: 07:00 – 17:00",
      scheduleSunday: "Воскресенье: Выходной",
      mobileCall: "Позвонить",
      mobileMenu: "Меню",
      footerTagline: "Свежая еда и отличный кофе в Подгорице с 2015 года.",
      allRights: "Все права защищены.",
      allCategories: "Все",
      portionSmall: "180гр",
      portionLarge: "360гр",
      noResults: "По вашему запросу ничего не найдено."
    }
  };

  // --- 2. CATEGORIES ---
  const categories = [
    { id: 'all', key: 'allCategories' },
    { id: 'pizze', sr: '🍕 Pizze', en: '🍕 Pizza', ru: '🍕 Пицца' },
    { id: 'sendvici', sr: '🥪 Sendviči', en: '🥪 Sandwiches', ru: '🥪 Сэндвичи' },
    { id: 'omleti', sr: '🍳 Omleti', en: '🍳 Omelettes', ru: '🍳 Омлеты' },
    { id: 'tortilje', sr: '🌯 Tortilje', en: '🌯 Wraps', ru: '🌯 Тортильи' },
    { id: 'bureci', sr: '🥟 Bureci & Pite', en: '🥟 Burek & Pies', ru: '🥟 Буреки и Пироги' },
    { id: 'priganice', sr: '🥞 Priganice', en: '🥞 Priganice', ru: '🥞 Приганицы' },
    { id: 'palacinke', sr: '🥞 Palačinke', en: '🥞 Pancakes', ru: '🥞 Блинчики' },
    { id: 'ostalo', sr: '🍟 Ostalo', en: '🍟 Sides & Extras', ru: '🍟 Разное' },
    { id: 'topli', sr: '☕ Topli Napici', en: '☕ Hot Drinks', ru: '☕ Горячие напитки' },
    { id: 'sokovi', sr: '🧃 Sokovi', en: '🧃 Cold Drinks', ru: '🧃 Напитки & Соки' },
    { id: 'prirodni', sr: '🍊 Prirodni Sokovi', en: '🍊 Fresh Juices', ru: '🍊 Свежевыжатые соки' },
    { id: 'vode', sr: '💧 Vode', en: '💧 Water', ru: '💧 Вода' },
    { id: 'energetski', sr: '⚡ Energetski', en: '⚡ Energy Drinks', ru: '⚡ Энергетики' },
    { id: 'piva', sr: '🍻 Piva', en: '🍻 Beers', ru: '🍻 Пиво' },
    { id: 'vina', sr: '🍷 Vina', en: '🍷 Wines', ru: '🍷 Вино' },
    { id: 'rakije', sr: '🥃 Rakije & Liker', en: '🥃 Spirits', ru: '🥃 Крепкое & Ликеры' }
  ];

  // --- 3. MENU DATASET ---
  const menuItems = [
    // PIZZE
    { id: 'p1', cat: 'pizze', name: 'Capricciosa', desc: { sr: 'Pelat, sir, šunka, šampinjoni, origano', en: 'Tomato pelati, cheese, ham, mushrooms, oregano', ru: 'Пелат, сыр, ветчина, шампиньоны, орегано' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 'p2', cat: 'pizze', name: 'Margarita', desc: { sr: 'Pelat, sir, origano', en: 'Tomato pelati, cheese, oregano', ru: 'Пелат, сыр, орегано' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 'p3', cat: 'pizze', name: 'Diavolo', desc: { sr: 'Pelat, sir, kulen, šampinjoni, origano', en: 'Tomato pelati, cheese, kulen sausage, mushrooms, oregano', ru: 'Пелат, сыр, кулен, шампиньоны, орегано' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 'p4', cat: 'pizze', name: 'Napolitana', desc: { sr: 'Pelat, sir, tunjevina, šampinjoni, origano', en: 'Tomato pelati, cheese, tuna, mushrooms, oregano', ru: 'Пелат, сыр, тунец, шампиньоны, орегано' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 'p5', cat: 'pizze', name: 'Vegetariana', desc: { sr: 'Pelat, sir, povrće, origano', en: 'Tomato pelati, cheese, mixed vegetables, oregano', ru: 'Пелат, сыр, овощи, орегано' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 'p6', cat: 'pizze', name: 'Polo', desc: { sr: 'Pelat, sir, piletina, šampinjoni, origano', en: 'Tomato pelati, cheese, chicken, mushrooms, oregano', ru: 'Пелат, сыр, курица, шампиньоны, орегано' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 'p7', cat: 'pizze', name: 'Piroška', desc: { sr: 'Pelat, sir, šunka, šampinjoni, kajmak, origano', en: 'Tomato pelati, cheese, ham, mushrooms, kajmak cream, oregano', ru: 'Пелат, сыр, ветчина, шампиньоны, каймак, орегано' }, price: '4.20 / 8.40 €', weight: '180g / 360g' },

    // SENDVIČI
    { id: 's1', cat: 'sendvici', name: 'Sendvič sa pršutom', desc: { sr: 'Pršut, sir, zelena salata, paradajz, kajmak', en: 'Prosciutto, cheese, lettuce, tomato, kajmak cream', ru: 'Пршут, сыр, зеленый салат, помидор, каймак' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 's2', cat: 'sendvici', name: 'Sendvič sa kulenom', desc: { sr: 'Kulen, sir, zelena salata, paradajz, kajmak', en: 'Kulen sausage, cheese, lettuce, tomato, kajmak cream', ru: 'Кулен, сыр, зеленый салат, помидор, каймак' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 's3', cat: 'sendvici', name: 'Sendvič sa tunjevinom', desc: { sr: 'Tunjevina, sir, zelena salata, paradajz, kajmak', en: 'Tuna, cheese, lettuce, tomato, kajmak cream', ru: 'Тунец, сыр, зеленый салат, помидор, каймак' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 's4', cat: 'sendvici', name: 'Sendvič sa piletinom', desc: { sr: 'Piletina, sir, zelena salata, paradajz, kajmak', en: 'Chicken, cheese, lettuce, tomato, kajmak cream', ru: 'Курица, сыр, зеленый салат, помидор, каймак' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 's5', cat: 'sendvici', name: 'Sendvič sa šunkom', desc: { sr: 'Šunka, sir, zelena salata, paradajz, kajmak', en: 'Ham, cheese, lettuce, tomato, kajmak cream', ru: 'Ветчина, сыр, зеленый салат, помидор, каймак' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },
    { id: 's6', cat: 'sendvici', name: 'Sendvič sa povrćem', desc: { sr: 'Povrće, sir, kajmak', en: 'Vegetables, cheese, kajmak cream', ru: 'Овощи, сыр, каймак' }, price: '3.60 / 7.20 €', weight: '180g / 360g' },

    // OMLETI
    { id: 'o1', cat: 'omleti', name: 'Omlet u lepinji', desc: { sr: '2 jaja, izbor: pršut / kulen / šunka / povrće, sir', en: '2 eggs, choice of: prosciutto / kulen / ham / veggies, cheese', ru: '2 яйца, на выбор: пршут / кулен / ветчина / овощи, сыр' }, price: '3.60 €', weight: '200g' },

    // TORTILJE
    { id: 't1', cat: 'tortilje', name: 'Tortilja', desc: { sr: 'Pršut / kulen / šunka / piletina / povrće, sir, kajmak', en: 'Prosciutto / kulen / ham / chicken / veggies, cheese, kajmak', ru: 'Пршут / кулен / ветчина / курица / овощи, сыр, каймак' }, price: '4.00 €', weight: '180g' },

    // BURECI I PITE
    { id: 'b1', cat: 'bureci', name: 'Burek', desc: { sr: 'Sa sirom, mesom, spanaćem ili krompirom', en: 'With cheese, meat, spinach, or potato', ru: 'С сыром, мясом, шпинатом или картофелем' }, price: '2.00 €', weight: '250g' },
    { id: 'b2', cat: 'bureci', name: 'Pite', desc: { sr: 'Sa sirom, mesom, spanaćem ili krompirom', en: 'With cheese, meat, spinach, or potato', ru: 'С сыром, мясом, шпинатом или картофелем' }, price: '6.00 €', weight: '750g' },

    // PRIGANICE
    { id: 'pr1', cat: 'priganice', name: 'Priganice', desc: { sr: 'Sa sirom i medom (10 komada)', en: 'Served with cheese and honey (10 pcs)', ru: 'С сыром и медом (10 штук)' }, price: '4.50 €', weight: '10 kom' },

    // PALAČINKE
    { id: 'pa1', cat: 'palacinke', name: 'Slane palačinke', desc: { sr: 'Sočna filovana palačinka sa šunkom', en: 'Savory pancake filled with ham', ru: 'Соленый блинчик с ветчиной' }, price: '4.80 €', weight: '250g' },
    { id: 'pa2', cat: 'palacinke', name: 'Slatke palačinke', desc: { sr: 'Krem i plazma keks', en: 'Chocolate cream & Plazma biscuit', ru: 'Шоколадный крем, печенье плазма' }, price: '2.00 €', weight: '120g' },

    // OSTALO
    { id: 'os1', cat: 'ostalo', name: 'Pomfrit', desc: { sr: 'Hrskavi pomfrit', en: 'Crispy French fries', ru: 'Хрустящий картофель фри' }, price: '2.20 €', weight: '200g' },
    { id: 'os2', cat: 'ostalo', name: 'Jogurt', desc: { sr: 'Tčni jogurt', en: 'Liquid yogurt', ru: 'Питьевой йогурт' }, price: '0.70 €', weight: '0.18l' },
    { id: 'os3', cat: 'ostalo', name: 'Prilog', desc: { sr: 'Dodatni prilog po izboru', en: 'Extra side / condiment', ru: 'Дополнительный гарнир / соус' }, price: '0.70 €', weight: '-' },

    // TOPLI NAPICI
    { id: 'tn1', cat: 'topli', name: 'Espresso', desc: { sr: 'Klasični italijanski espresso', en: 'Classic Italian espresso', ru: 'Классический эспрессо' }, price: '1.60 €', weight: '' },
    { id: 'tn2', cat: 'topli', name: 'Espresso sa mlijekom', desc: { sr: 'Espresso sa toplim mlijekom', en: 'Espresso with steamed milk', ru: 'Эспрессо с молоком' }, price: '1.80 €', weight: '' },
    { id: 'tn3', cat: 'topli', name: 'Cappuccino', desc: { sr: 'Espresso sa svilenkastom mliječnom pjenom', en: 'Espresso with silky milk foam', ru: 'Капучино с нежной пеной' }, price: '1.90 €', weight: '' },
    { id: 'tn4', cat: 'topli', name: 'Deutch kafa', desc: { sr: 'Tradicijska kafa sa mlijekom', en: 'Traditional local coffee with milk', ru: 'Кофе с молоком po-местному' }, price: '1.90 €', weight: '' },
    { id: 'tn5', cat: 'topli', name: 'Nescafe', desc: { sr: 'Topli ili hladni Nescafe', en: 'Hot or iced Nescafe', ru: 'Нескафе горячий или холодный' }, price: '2.40 €', weight: '' },
    { id: 'tn6', cat: 'topli', name: 'Latte coffee', desc: { sr: 'Kafa sa dosta toplog mlijeka', en: 'Coffee latte with creamy milk', ru: 'Латте с молоком' }, price: '2.50 €', weight: '' },
    { id: 'tn7', cat: 'topli', name: 'Kuvana kafa', desc: { sr: 'Domaća turska kafa', en: 'Traditional brewed Turkish coffee', ru: 'Кофе по-турецки' }, price: '1.60 €', weight: '' },
    { id: 'tn8', cat: 'topli', name: 'Topla čokolada', desc: { sr: 'Kremasta topla čokolada', en: 'Creamy hot chocolate', ru: 'Густой горячий шоколад' }, price: '2.70 €', weight: '' },
    { id: 'tn9', cat: 'topli', name: 'Čokoladno mlijeko', desc: { sr: 'Osvježavajuće čokoladno mlijeko', en: 'Chocolate milk', ru: 'Шоколадное молоко' }, price: '1.90 €', weight: '' },
    { id: 'tn10', cat: 'topli', name: 'Mlijeko', desc: { sr: 'Toplo ili hladno mlijeko', en: 'Warm or cold milk', ru: 'Молоко' }, price: '1.60 €', weight: '' },
    { id: 'tn11', cat: 'topli', name: 'Čaj', desc: { sr: 'Razni ukusi sa medom i limunom', en: 'Assorted tea with honey & lemon', ru: 'Чай в ассортименте' }, price: '2.00 €', weight: '' },

    // SOKOVI & BEZALKOHOLNA
    { id: 'so1', cat: 'sokovi', name: 'Coca Cola', desc: { sr: 'Gazirani sok', en: 'Carbonated soft drink', ru: 'Газированный напиток' }, price: '2.90 €', weight: '0.33l' },
    { id: 'so2', cat: 'sokovi', name: 'Coca Cola Zero', desc: { sr: 'Bez šećera', en: 'Zero sugar', ru: 'Без сахара' }, price: '2.90 €', weight: '0.33l' },
    { id: 'so3', cat: 'sokovi', name: 'Fanta / Sprite', desc: { sr: 'Osvježavajući sok', en: 'Refreshing soda', ru: 'Освежающая газировка' }, price: '2.90 €', weight: '0.33l' },
    { id: 'so4', cat: 'sokovi', name: 'Schweppes Bitter Lemon', desc: { sr: 'Gorki limun', en: 'Bitter lemon soda', ru: 'Биттер лемон' }, price: '2.90 €', weight: '0.33l' },
    { id: 'so5', cat: 'sokovi', name: 'Cocta', desc: { sr: 'Tradicijski biljni sok', en: 'Traditional herbal soda', ru: 'Традиционный травяной напиток' }, price: '2.90 €', weight: '0.25l' },
    { id: 'so6', cat: 'sokovi', name: 'Nektar sokovi', desc: { sr: 'Voćni sokovi', en: 'Fruit juices', ru: 'Фруктовые соки' }, price: '2.90 €', weight: '0.20l' },
    { id: 'so7', cat: 'sokovi', name: 'Ledeni čaj', desc: { sr: 'Hladni voćni čaj', en: 'Iced tea', ru: 'Холодный чай' }, price: '2.90 €', weight: '0.20l' },
    { id: 'so8', cat: 'sokovi', name: 'Cedevita', desc: { sr: 'Vitaminski napitak', en: 'Vitamin drink', ru: 'Витаминный напиток' }, price: '2.50 €', weight: '0.20l' },
    { id: 'so9', cat: 'sokovi', name: 'Oranžina', desc: { sr: 'Sok od pomorandže sa pulpom', en: 'Sparkling orange drink with pulp', ru: 'Газированный апельсиновый напиток' }, price: '3.20 €', weight: '0.25l' },
    { id: 'so10', cat: 'sokovi', name: 'Ivi', desc: { sr: 'Sok od breskve ili pomorandže', en: 'Peach or orange soda', ru: 'Сок Ivi' }, price: '2.90 €', weight: '0.33l' },

    // PRIRODNI SOKOVI
    { id: 'ps1', cat: 'prirodni', name: 'Limunada', desc: { sr: 'Sveže cijeđeni limun', en: 'Freshly squeezed lemonade', ru: 'Свежевыжатый лимонад' }, price: '3.20 €', weight: '0.25l' },
    { id: 'ps2', cat: 'prirodni', name: 'Cijeđena pomorandža', desc: { sr: '100% prirodni sok od pomorandže', en: '100% fresh orange juice', ru: 'Свежевыжатый апельсиновый сок' }, price: '3.80 €', weight: '0.25l' },

    // VODE
    { id: 'v1', cat: 'vode', name: 'Gazirana voda', desc: { sr: 'Mineralna gazirana voda', en: 'Sparkling mineral water', ru: 'Газированная минеральная вода' }, price: '1.50 €', weight: '0.25l' },
    { id: 'v2', cat: 'vode', name: 'Negazirana voda', desc: { sr: 'Prirodna izvorska voda', en: 'Still spring water', ru: 'Негазированная вода' }, price: '1.50 €', weight: '0.50l' },

    // ENERGETSKI
    { id: 'e1', cat: 'energetski', name: 'Red Bull', desc: { sr: 'Energetski napitak', en: 'Energy drink', ru: 'Энергетический напиток' }, price: '4.00 €', weight: '0.25l' },
    { id: 'e2', cat: 'energetski', name: 'Guarana', desc: { sr: 'Energetski napitak', en: 'Energy drink', ru: 'Энергетический напиток' }, price: '3.00 €', weight: '0.25l' },

    // PIVA
    { id: 'pi1', cat: 'piva', name: 'Nikšićko', desc: { sr: 'Domaće crnogorsko pivo', en: 'Local Montenegrin beer', ru: 'Черногорское пиво Nikšićko' }, price: '3.00 €', weight: '0.33l' },
    { id: 'pi2', cat: 'piva', name: 'Jelen / Staropramen', desc: { sr: 'Svijetlo pivo', en: 'Lager beer', ru: 'Светлое пиво' }, price: '3.00 / 3.20 €', weight: '0.33l' },
    { id: 'pi3', cat: 'piva', name: 'Stella Artois / Bavaria', desc: { sr: 'Premium pivo', en: 'Premium lager beer', ru: 'Премиум пиво' }, price: '3.40 / 3.80 €', weight: '0.25l - 0.33l' },

    // VINA
    { id: 'vi1', cat: 'vina', name: 'Bijelo Vino', desc: { sr: 'Kvalitetno bijelo vino', en: 'Quality white wine', ru: 'Белое вино' }, price: '4.50 €', weight: '0.187l' },
    { id: 'vi2', cat: 'vina', name: 'Crno Vino', desc: { sr: 'Kvalitetno crno vino', en: 'Quality red wine', ru: 'Красное вино' }, price: '4.50 €', weight: '0.187l' },

    // RAKIJE I LIKERI
    { id: 'r1', cat: 'rakije', name: 'Loza', desc: { sr: 'Tradicijska crnogorska rakija', en: 'Traditional grape brandy', ru: 'Виноградная ракия Loza' }, price: '2.20 €', weight: '0.03l' },
    { id: 'r2', cat: 'rakije', name: 'Vinjak', desc: { sr: 'Domaći vinjak', en: 'Local brandy', ru: 'Виньяк' }, price: '2.20 €', weight: '0.03l' },
    { id: 'r3', cat: 'rakije', name: 'Gorki list', desc: { sr: 'Biljni pelinkovac', en: 'Herbal liqueur', ru: 'Травяной ликер Gorki list' }, price: '2.40 €', weight: '0.03l' }
  ];

  // --- 4. REVIEWS DATASET ---
  const reviewsData = [
    {
      author: 'Nikola M.',
      rating: 5,
      text: {
        sr: 'Najbolji burek u Podgorici! Uvek vruć i hrskav, a kafa ujutru legne savršeno pre posla. Osoblje je veoma ljubazno.',
        en: 'Best burek in Podgorica! Always hot and crispy, and the coffee in the morning is perfect before work. Super friendly staff.',
        ru: 'Лучший бурек в Подгорице! Всегда горячий и хрустящий, а кофе с утра идеально заходит перед работой. Очень приветливый персонал.'
      }
    },
    {
      author: 'Marko & Jelena',
      rating: 5,
      text: {
        sr: 'Capricciosa je odlična, testo je baš po mojoj meri. Brza usluga i povoljne cene u Ljubljanskoj ulici.',
        en: 'Capricciosa pizza is excellent, the dough is made to perfection. Fast service and great prices on Ljubljanska Street.',
        ru: 'Пицца Капричоза отличная, тесто именно такое, как я люблю. Быстрое обслуживание и демократичные цены.'
      }
    },
    {
      author: 'Sarah T.',
      rating: 4,
      text: {
        sr: 'Sjajne priganice sa sirom i medom! Svratila sam po preporuci i oduševila se. Deutch kafa je takođe odlična.',
        en: 'Amazing priganice fritters with cheese and honey! Dropped by on a recommendation and loved it. Great local coffee too.',
        ru: 'Замечательные приганицы с сыром и медом! Зашла по рекомендации и осталась в восторге. Отличный местный кофе.'
      }
    }
  ];

  // --- 5. STORE STATUS CALCULATOR ---
  function updateWorkingStatus() {
    const statusEl = document.getElementById('workingStatus');
    const statusTextEl = document.getElementById('statusText');
    if (!statusEl || !statusTextEl) return;

    // Podgorica time (CET / CEST)
    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
    const hour = now.getHours();
    const min = now.getMinutes();
    const currentDecimal = hour + min / 60;

    let isOpen = false;
    let closeTime = "18:00";

    if (day >= 1 && day <= 5) {
      // Mon-Fri: 7 - 18
      if (currentDecimal >= 7 && currentDecimal < 18) {
        isOpen = true;
        closeTime = "18:00";
      }
    } else if (day === 6) {
      // Sat: 7 - 17
      if (currentDecimal >= 7 && currentDecimal < 17) {
        isOpen = true;
        closeTime = "17:00";
      }
    }

    statusEl.className = 'status-indicator ' + (isOpen ? 'open' : 'closed');
    const langDict = i18n[currentLang];
    
    if (isOpen) {
      statusTextEl.textContent = langDict.statusOpen + closeTime;
    } else {
      statusTextEl.textContent = langDict.statusClosed;
    }
  }

  // --- 6. RENDER CATEGORY TABS ---
  function renderCategoryTabs() {
    const tabsContainer = document.getElementById('categoryTabs');
    if (!tabsContainer) return;

    tabsContainer.innerHTML = categories.map(cat => {
      let label = cat[currentLang] || i18n[currentLang][cat.key];
      const isActive = cat.id === activeCategory ? 'active' : '';
      return `<button class="tab-btn ${isActive}" data-cat="${cat.id}">${label}</button>`;
    }).join('');

    // Attach click listener
    tabsContainer.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeCategory = e.currentTarget.getAttribute('data-cat');
        renderCategoryTabs();
        renderMenu();
      });
    });
  }

  // --- 7. RENDER MENU ITEMS ---
  function renderMenu() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    const filtered = menuItems.filter(item => {
      const matchCat = activeCategory === 'all' || item.cat === activeCategory;
      const descText = item.desc[currentLang] || '';
      const matchSearch = item.name.toLowerCase().includes(searchQuery) ||
                          descText.toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--color-gray-600);">${i18n[currentLang].noResults}</div>`;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const desc = item.desc[currentLang] || item.desc['sr'];
      const weightBadge = item.weight ? `<span class="item-weight">${item.weight}</span>` : '';
      return `
        <div class="menu-card">
          <div>
            <div class="menu-card-header">
              <h3 class="item-name">${item.name}</h3>
              ${weightBadge}
            </div>
            <p class="item-desc">${desc}</p>
          </div>
          <div class="item-footer">
            <div class="price-box">${item.price}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- 8. RENDER REVIEWS ---
  function renderReviews() {
    const container = document.getElementById('reviewsGrid');
    if (!container) return;

    container.innerHTML = reviewsData.map(rev => {
      const stars = '★'.repeat(rev.rating);
      const text = rev.text[currentLang] || rev.text['sr'];
      return `
        <div class="review-card">
          <div class="review-header">
            <span class="review-author">${rev.author}</span>
            <span class="review-stars">${stars}</span>
          </div>
          <p class="review-text">"${text}"</p>
        </div>
      `;
    }).join('');
  }

  // --- 9. UPDATE ALL DOM TRANSLATIONS ---
  function setLanguage(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;

    // Active lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Update text content for data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (i18n[lang][key]) {
        el.placeholder = i18n[lang][key];
      }
    });

    // Re-render UI
    updateWorkingStatus();
    renderCategoryTabs();
    renderMenu();
    renderReviews();
  }

  // --- 10. SETUP LISTENERS ---
  function setupEventListeners() {
    // Language Switchers
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = e.currentTarget.getAttribute('data-lang');
        setLanguage(lang);
      });
    });

    // Search input
    const searchInput = document.getElementById('menuSearch');
    const clearBtn = document.getElementById('clearSearch');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        if (clearBtn) {
          clearBtn.classList.toggle('visible', searchQuery.length > 0);
        }
        renderMenu();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        clearBtn.classList.remove('visible');
        renderMenu();
      });
    }

    // Mobile nav toggle
    const menuToggle = document.getElementById('menuToggle');
    const overlay = document.getElementById('mobileNavOverlay');

    if (menuToggle && overlay) {
      menuToggle.addEventListener('click', () => {
        overlay.classList.toggle('active');
      });

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.classList.contains('mobile-nav-link')) {
          overlay.classList.remove('active');
        }
      });
    }

    // Dynamic Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // --- INITIALIZATION ---
  setupEventListeners();
  setLanguage('sr');
});