// ============================================================
//  EDIT THIS FILE to rebrand the whole site for any café.
//  Name, contact, WhatsApp number, hours, menu and prices.
// ============================================================
window.CONFIG = {
  brand: 'moonbean',
  whatsapp: '910000000000',            // country code + number, no + or spaces
  phone: '+1 (000) 000-0000', phoneHref: '+10000000000',
  email: 'hello@moonbean.cafe',
  address: ['24 Marigold Lane', 'Old Town Arcade — Unit 3'],
  mapQuery: '24 Marigold Lane, Old Town Arcade',
  currency: '$',
  // opening hours: days are 0=Sun … 6=Sat, open/close in 24h (close 24 = midnight)
  hours: [
    { label: 'mon – thu', days: [1, 2, 3, 4], open: 8, close: 21, text: '8am – 9pm' },
    { label: 'fri – sat', days: [5, 6], open: 8, close: 24, text: '8am – midnight' },
    { label: 'sun', days: [0], open: 9, close: 20, text: '9am – 8pm' },
  ],
  dishes: [
    { id: 'donut', name: 'Strawberry Cloud Donut', cat: 'bakes', price: 5.5, tint: '#FFD3E3', accent: '#ff5f9e', word: 'DONUT', badge: 'bestseller', desc: 'Pillowy brioche dough, strawberry-milk glaze and a confetti rain of sprinkles. Fried at 7am, gone by noon.', tags: ['vegetarian', 'baked daily'] },
    { id: 'burger', name: 'Golden Hour Smash Burger', cat: 'kitchen', price: 13, tint: '#FFE3A0', accent: '#ff9d00', word: 'BURGER', badge: 'chef’s pick', desc: 'Two smashed patties, melty cheddar, crisp lettuce, tomato and our secret sunset sauce on a sesame brioche.', tags: ['beef', 'extra saucy'] },
    { id: 'latte', name: 'Heart-Art Oat Latte', cat: 'coffee', price: 5, tint: '#EBD8C3', accent: '#9b5f2e', word: 'LATTE', badge: '', desc: 'Double-shot house roast, silky steamed oat milk and a heart poured by hand. Warm, round and a little bit romantic.', tags: ['vegan', 'oat milk'] },
    { id: 'matcha', name: 'Cloud Iced Matcha', cat: 'cold', price: 6.5, tint: '#D6E8B6', accent: '#6fa63a', word: 'MATCHA', badge: 'new', desc: 'Ceremonial-grade matcha whisked to order over cold oat milk and ice. Earthy, creamy, extremely photogenic.', tags: ['vegan', 'ceremonial'] },
    { id: 'pancakes', name: 'Soufflé Pancake Stack', cat: 'brunch', price: 12, tint: '#FFDDBE', accent: '#e07a2b', word: 'STACK', badge: 'weekend fave', desc: 'Five jiggly soufflé pancakes, whipped butter, maple syrup, strawberries and blueberries. Share it. Or don’t.', tags: ['vegetarian', 'brunch fave'] },
    { id: 'boba', name: 'Brown-Sugar Boba', cat: 'cold', price: 6, tint: '#E4D8FB', accent: '#8f6bea', word: 'BOBA', badge: '', desc: 'Slow-cooked tapioca pearls, tiger-striped brown sugar and fresh milk tea. Chewy, sweet, dangerously sippable.', tags: ['vegetarian', 'chewy'] },
  ],
  fullMenu: [ // [name, short note, price, tag]
    { cat: 'coffee', note: 'house roast, oat milk on the house', items: [
      ['Espresso', 'single or doppio', 3.2, ''], ['Americano', 'long & clean', 3.6, ''], ['Flat White', 'silky, double shot', 4.5, ''],
      ['Cappuccino', 'thick foam, cocoa dust', 4.5, ''], ['Heart-Art Oat Latte', 'poured by hand', 5, 'bestseller'], ['Spanish Latte', 'condensed milk, a little sweet', 5.5, ''],
      ['Mocha', 'dark chocolate, steamed milk', 5.5, ''], ['Pour-over', 'single-origin of the week', 6, ''], ['Affogato', 'vanilla gelato + espresso', 6.5, ''] ] },
    { cat: 'cold & iced', note: 'made to order over ice', items: [
      ['Cloud Iced Matcha', 'ceremonial grade, oat milk', 6.5, 'new'], ['Brown-Sugar Boba', 'tiger stripes, milk tea', 6, ''], ['Iced Latte', 'any milk', 5, ''],
      ['Cold Brew', '18-hour steep', 5, ''], ['Taro Cream Cold Brew', 'purple, obviously', 6.8, ''], ['Strawberry Milk', 'real berries', 5.2, ''],
      ['Lemon Honey Soda', 'fizzy, zesty', 4.8, ''], ['Peach Iced Tea', 'black tea, white peach', 4.5, ''] ] },
    { cat: 'bakes', note: 'out of the oven before 9am', items: [
      ['Strawberry Cloud Donut', 'brioche, strawberry glaze', 5.5, 'bestseller'], ['Almond Croissant', 'twice-baked', 4.8, ''], ['Butter Croissant', 'laminated, golden', 3.8, ''],
      ['Cinnamon Roll', 'cream cheese swirl', 5, ''], ['Pistachio Danish', 'crisp, nutty', 5.2, ''], ['Blueberry Muffin', 'soft, jammy middle', 4, ''],
      ['Banana Bread', 'toasted, salted butter', 4.2, ''], ['Chocolate Chip Cookie', 'big, gooey', 3.5, ''] ] },
    { cat: 'brunch', note: 'served 8am – 3pm', items: [
      ['Soufflé Pancake Stack', 'whipped butter, maple, berries', 12, 'weekend fave'], ['Avocado Toast', 'sourdough, chilli, lime, soft egg', 10.5, ''], ['Eggs Benedict', 'ham or spinach, hollandaise', 11.5, ''],
      ['Shakshuka', 'baked eggs, feta, toast', 11, ''], ['Granola Bowl', 'yoghurt, honey, seasonal fruit', 8.5, ''], ['French Toast', 'brioche, vanilla cream, berries', 10.5, ''],
      ['Breakfast Burrito', 'egg, cheddar, potato, salsa', 9.5, ''] ] },
    { cat: 'kitchen', note: 'served 11am till late', items: [
      ['Golden Hour Smash Burger', 'two patties, secret sunset sauce', 13, 'chef’s pick'], ['Pesto Melt', 'sourdough, mozzarella', 9.5, ''], ['Crispy Chicken Sandwich', 'pickles, chilli mayo', 12, ''],
      ['Truffle Mac & Cheese', 'baked, breadcrumb crust', 11, ''], ['Caesar Salad', 'little gem, parmesan, croutons', 9.5, ''], ['Loaded Fries', 'cheese, jalapeño, scallion', 7.5, ''],
      ['Tomato Soup & Toastie', 'the cosy classic', 8.5, ''] ] },
    { cat: 'sweet things', note: 'save room', items: [
      ['Basque Cheesecake', 'burnt top, soft heart', 7, ''], ['Tiramisu', 'espresso-soaked, cocoa', 7, ''], ['Matcha Brownie', 'fudgy, white chocolate', 5.5, ''],
      ['Churros', 'cinnamon sugar, chocolate dip', 6.5, ''], ['Gelato Scoop', 'ask for today’s flavours', 3.5, ''] ] },
  ],
};
