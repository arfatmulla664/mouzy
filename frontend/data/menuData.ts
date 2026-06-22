export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  image: string;
  priceSmall: number;
  priceLarge: number;
  badge?: 'sugar-free' | 'popular' | 'new';
}

export interface Category {
  id: string;
  nameEn: string;
  nameAr: string;
  emoji: string;
}

const I = {
  badam:      'https://mouzy.in/storage/menu/items/w2wN1wjYeGbKGlJBLp4OaRJMTY91XZWuD7h7kaLM.png',
  arabianNut: 'https://mouzy.in/storage/menu/items/zlAcDB6Wi1CTmaazNjftNTliUFAtxFHa19mU6prC.png',
  apricot:    'https://mouzy.in/storage/menu/items/LLQnhtsUUPwiphZSmhLgTLngKfEGOZaRIz2lpEOa.png',
  cameo:      'https://mouzy.in/storage/menu/items/rg49B79GoY1MuRuwlmigW7qj5x7ANJpAScfsHuJ3.png',
  chikkuNut:  'https://mouzy.in/storage/menu/items/Hom4C77EgyfpOqpV9DnlpOZia8s7GDEiTjSHZhCn.png',
  dryFruits:  'https://mouzy.in/storage/menu/items/trhL0bgJlsSuZAxC7LNoXQenslJSQnTgcliaDtRE.png',
  figHoney:   'https://mouzy.in/storage/menu/items/OqS3XHglTyFJEbZtFtZtsJqVYfp8KV9jyaqBmlxX.png',
  spNuts:     'https://mouzy.in/storage/menu/items/LjNlVGjp4qoUsDmQ3xrDIYsUVTazExTGDowOSa9i.png',
  fruitNut:   'https://mouzy.in/storage/menu/items/rENw6HRUTm9kDjsthBwlyyLrLqur7YBqdNRNddRn.png',
  chocoNut:   'https://mouzy.in/storage/menu/items/OR10ICkiCkDdpYz8fTgR7jJ9goRJ5bEcslnn1fDO.png',
  mangoNut:   'https://mouzy.in/storage/menu/items/p8WIQ12EQWu2UnzDZK7fluqb7MTUq0Qj1xGeMMka.png',
  pistaNut:   'https://mouzy.in/storage/menu/items/G4pcl3CcFWkMRSr9CDdUeyVfNEHWFM2iuPuMwfY.png',
  rioNut:     'https://mouzy.in/storage/menu/items/OhmCZN7cYochPx6lN3xXP9rW4MEljadPp0RlOC2U.png',
  royal:      'https://mouzy.in/storage/menu/items/kAnXczsH78yG5kC8QIcgfrTW87hlniRsjwI4b8av.png',
  redBerry:   'https://mouzy.in/storage/menu/items/jj3yCDNrcjz4yTtSyclhExmyIGeityD32USCdl4E.png',
  smoothie:   'https://images.pexels.com/photos/14930534/pexels-photo-14930534.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  mango:      'https://images.pexels.com/photos/8813997/pexels-photo-8813997.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  cream:      'https://images.pexels.com/photos/3304175/pexels-photo-3304175.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  strawCream: 'https://images.pexels.com/photos/8178732/pexels-photo-8178732.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  falooda1:    'https://images.pexels.com/photos/18646641/pexels-photo-18646641.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  falooda2:    'https://images.pexels.com/photos/2835351/pexels-photo-2835351.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  samosa:      'https://images.pexels.com/photos/37153389/pexels-photo-37153389.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  miniSandwich:'https://images.pexels.com/photos/16436249/pexels-photo-16436249.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
};

export const CATEGORIES: Category[] = [
  { id: 'all',     nameEn: 'All',          nameAr: 'الكل',          emoji: '🌟' },
  { id: 'fusion',  nameEn: 'Fusion',       nameAr: 'فيوجن',         emoji: '🥤' },
  { id: 'diet',    nameEn: 'Diet',         nameAr: 'دايت',          emoji: '🌿' },
  { id: 'supreme', nameEn: 'Supreme',      nameAr: 'سوبريم',        emoji: '👑' },
  { id: 'bliss',   nameEn: 'Banana Bliss', nameAr: 'بليس شيك',     emoji: '🍌' },
  { id: 'cream',   nameEn: 'Fresh Cream',  nameAr: 'كريم فريش',    emoji: '🍧' },
  { id: 'falooda',   nameEn: 'Falooda',       nameAr: 'فالودة',         emoji: '🍓' },
  { id: 'banalooda', nameEn: 'Banalooda',     nameAr: 'بانالودا',       emoji: '🍫' },
  { id: 'kids',      nameEn: 'Kids',          nameAr: 'للأطفال',        emoji: '👶' },
  { id: 'regular',   nameEn: 'Regular',       nameAr: 'ريجولار',        emoji: '⭐' },
  { id: 'cheesy',    nameEn: 'Cheesy Hot',    nameAr: 'تشيزي هوت',      emoji: '🧀' },
  { id: 'combo',     nameEn: 'Combos',        nameAr: 'كومبو',          emoji: '🎁' },
];

export const MENU_ITEMS: MenuItem[] = [
  // ─── FUSION AVIL MILK ───────────────────────────────────────────
  {
    id: 'f1', categoryId: 'fusion',
    nameEn: 'Kiwi', nameAr: 'كيوي',
    descEn: 'Fresh kiwi slices layered over our signature creamy avil milk.',
    descAr: 'شرائح كيوي طازجة على طبقة أويل ميلك الكريمي المميز.',
    image: I.cameo, priceSmall: 8, priceLarge: 10,
  },
  {
    id: 'f2', categoryId: 'fusion',
    nameEn: 'Dates', nameAr: 'تمر',
    descEn: 'Premium Medjool dates blended into rich, silky avil milk.',
    descAr: 'تمور مجدول فاخرة ممزوجة في أويل ميلك حريري غني.',
    image: I.figHoney, priceSmall: 8, priceLarge: 10,
  },
  {
    id: 'f3', categoryId: 'fusion',
    nameEn: 'Roon Afsa', nameAr: 'روح الفسا',
    descEn: 'A unique aromatic fusion inspired by traditional Gulf flavours.',
    descAr: 'مزيج عطري فريد مستوحى من النكهات الخليجية التقليدية.',
    image: I.badam, priceSmall: 8, priceLarge: 10,
  },
  {
    id: 'f4', categoryId: 'fusion',
    nameEn: 'Strawberry', nameAr: 'فراولة',
    descEn: 'Juicy strawberries swirled into our velvety avil milk base.',
    descAr: 'فراولة طازجة ممزوجة في أويل ميلك المخملي.',
    image: I.redBerry, priceSmall: 8, priceLarge: 10,
  },
  {
    id: 'f5', categoryId: 'fusion',
    nameEn: 'Mango', nameAr: 'مانجو',
    descEn: 'Alphonso mango pulp meets our classic creamy avil milk.',
    descAr: 'لب المانجو الطازج مع أويل ميلك الكريمي الكلاسيكي.',
    image: I.mangoNut, priceSmall: 8, priceLarge: 10,
  },
  {
    id: 'f6', categoryId: 'fusion',
    nameEn: 'Chocolate', nameAr: 'شوكولاتة',
    descEn: 'Decadent Belgian chocolate drizzled over creamy avil milk.',
    descAr: 'شوكولاتة بلجيكية فاخرة على أويل ميلك الكريمي.',
    image: I.chocoNut, priceSmall: 9, priceLarge: 11,
  },
  {
    id: 'f7', categoryId: 'fusion',
    nameEn: 'Passion Fruit', nameAr: 'فاكهة العاطفة',
    descEn: 'Tropical passion fruit layered with our signature avil milk.',
    descAr: 'فاكهة الباشن الاستوائية مع أويل ميلك المميز.',
    image: I.arabianNut, priceSmall: 9, priceLarge: 12,
  },
  {
    id: 'f8', categoryId: 'fusion',
    nameEn: 'Butterscotch', nameAr: 'بسكوتش زبدة',
    descEn: 'Golden butterscotch sauce poured over silky avil milk.',
    descAr: 'صوص البسكوتش الذهبي على أويل ميلك الحريري.',
    image: I.spNuts, priceSmall: 11, priceLarge: 13,
  },
  {
    id: 'f9', categoryId: 'fusion',
    nameEn: 'Pista', nameAr: 'بيستا',
    descEn: 'Pistachio-infused avil milk topped with crushed pistachios.',
    descAr: 'أويل ميلك بالفستق مع الفستق المطحون.',
    image: I.pistaNut, priceSmall: 11, priceLarge: 13,
  },

  // ─── DIET AVIL MILK (Sugar Free) ────────────────────────────────
  {
    id: 'd1', categoryId: 'diet',
    nameEn: 'Kids Diet', nameAr: 'ديات كيدس',
    descEn: 'Sugar-free avil milk specially crafted for the little ones.',
    descAr: 'أويل ميلك بدون سكر مُعدّ خصيصاً للأطفال.',
    image: I.cameo, priceSmall: 4, priceLarge: 6, badge: 'sugar-free',
  },
  {
    id: 'd2', categoryId: 'diet',
    nameEn: 'Normal Diet', nameAr: 'ديات نورمل',
    descEn: 'Classic avil milk with no added sugar — all flavour, zero guilt.',
    descAr: 'أويل ميلك الكلاسيكي بدون سكر مضاف — نكهة كاملة بلا ذنب.',
    image: I.badam, priceSmall: 5, priceLarge: 7, badge: 'sugar-free',
  },
  {
    id: 'd3', categoryId: 'diet',
    nameEn: 'Fruit Diet', nameAr: 'فروت ديات',
    descEn: 'A medley of fresh seasonal fruits in sugar-free avil milk.',
    descAr: 'مجموعة من الفواكه الموسمية الطازجة في أويل ميلك بدون سكر.',
    image: I.fruitNut, priceSmall: 6, priceLarge: 8, badge: 'sugar-free',
  },

  // ─── SUPREME AVIL MILK ──────────────────────────────────────────
  {
    id: 's1', categoryId: 'supreme',
    nameEn: 'Fruit Nut', nameAr: 'موز الفواكه',
    descEn: 'Premium fruits and assorted nuts on a lavish avil milk base.',
    descAr: 'فواكه فاخرة ومكسرات متنوعة على قاعدة أويل ميلك.',
    image: I.fruitNut, priceSmall: 11, priceLarge: 13, badge: 'popular',
  },
  {
    id: 's2', categoryId: 'supreme',
    nameEn: 'Malqom Nut', nameAr: 'موز المقوم',
    descEn: 'A power-packed blend of energising nuts and creamy avil milk.',
    descAr: 'مزيج قوي من المكسرات المغذية وأويل ميلك الكريمي.',
    image: I.arabianNut, priceSmall: 11, priceLarge: 13,
  },
  {
    id: 's3', categoryId: 'supreme',
    nameEn: 'Red Berry Nut', nameAr: 'موز التوت الأحمر',
    descEn: 'Vibrant red berries and crunchy nuts with supreme avil milk.',
    descAr: 'توت أحمر حيوي ومكسرات مقرمشة مع أويل ميلك سوبريم.',
    image: I.redBerry, priceSmall: 12, priceLarge: 14,
  },
  {
    id: 's4', categoryId: 'supreme',
    nameEn: 'Choconut', nameAr: 'موز شوكو',
    descEn: 'Rich chocolate and roasted nuts over supreme avil milk.',
    descAr: 'شوكولاتة غنية ومكسرات محمصة على أويل ميلك سوبريم.',
    image: I.chocoNut, priceSmall: 12, priceLarge: 14,
  },
  {
    id: 's5', categoryId: 'supreme',
    nameEn: 'Royal', nameAr: 'رويال',
    descEn: 'The king of avil milks — a royal blend of the finest ingredients.',
    descAr: 'ملك أويل ميلك — مزيج ملكي من أفخر المكونات.',
    image: I.royal, priceSmall: 12, priceLarge: 14, badge: 'popular',
  },
  {
    id: 's6', categoryId: 'supreme',
    nameEn: 'Nuts', nameAr: 'مكسرات',
    descEn: 'An indulgent assortment of premium nuts on avil milk.',
    descAr: 'تشكيلة رائعة من المكسرات الفاخرة على أويل ميلك.',
    image: I.spNuts, priceSmall: 12, priceLarge: 14,
  },
  {
    id: 's7', categoryId: 'supreme',
    nameEn: 'Nutella Nut', nameAr: 'موز النوتيلا',
    descEn: 'Creamy Nutella swirled with crunchy nuts in avil milk.',
    descAr: 'نوتيلا كريمية ممزوجة مع مكسرات مقرمشة في أويل ميلك.',
    image: I.chikkuNut, priceSmall: 12, priceLarge: 14,
  },
  {
    id: 's8', categoryId: 'supreme',
    nameEn: 'Rio Nut', nameAr: 'موز ريو',
    descEn: 'A tropical Rio-inspired nut blend in supreme avil milk.',
    descAr: 'مزيج مكسرات مستوحى من ريو مع أويل ميلك سوبريم.',
    image: I.rioNut, priceSmall: 12, priceLarge: 14,
  },
  {
    id: 's9', categoryId: 'supreme',
    nameEn: 'Pista Nut', nameAr: 'موز الفستق',
    descEn: 'Pistachio-laden avil milk crowned with crushed pista.',
    descAr: 'أويل ميلك بالفستق مع فستق مطحون فاخر.',
    image: I.pistaNut, priceSmall: 13, priceLarge: 15,
  },
  {
    id: 's10', categoryId: 'supreme',
    nameEn: 'Kulfi Nut', nameAr: 'موز الكلفي',
    descEn: 'Traditional kulfi flavour blended with our supreme avil milk.',
    descAr: 'نكهة الكلفي التقليدية ممزوجة مع أويل ميلك سوبريم.',
    image: I.dryFruits, priceSmall: 13, priceLarge: 15,
  },
  {
    id: 's11', categoryId: 'supreme',
    nameEn: 'Spanish Nut', nameAr: 'موز الاسباني',
    descEn: 'A bold Spanish-spiced nut blend over creamy avil milk.',
    descAr: 'مزيج مكسرات بتوابل إسبانية جريئة على أويل ميلك كريمي.',
    image: I.apricot, priceSmall: 13, priceLarge: 15,
  },
  {
    id: 's12', categoryId: 'supreme',
    nameEn: 'Biscof Nut', nameAr: 'موز بيسكوف',
    descEn: 'Biscoff cookie crumbles and nuts on luscious avil milk.',
    descAr: 'قطع بيسكوف ومكسرات على أويل ميلك فاخر.',
    image: I.cameo, priceSmall: 13, priceLarge: 15, badge: 'new',
  },
  {
    id: 's13', categoryId: 'supreme',
    nameEn: 'Dry Fruits', nameAr: 'موز المكسرات المجففة',
    descEn: 'Handpicked dry fruits generously piled on supreme avil milk.',
    descAr: 'فواكه مجففة مختارة بكثرة على أويل ميلك سوبريم.',
    image: I.dryFruits, priceSmall: 15, priceLarge: 17,
  },
  {
    id: 's14', categoryId: 'supreme',
    nameEn: 'Blueberry Nut', nameAr: 'موز البلوبيري',
    descEn: 'Antioxidant-rich blueberries and nuts in supreme avil milk.',
    descAr: 'بلوبيري غنية بمضادات الأكسدة ومكسرات في أويل ميلك سوبريم.',
    image: I.redBerry, priceSmall: 15, priceLarge: 15,
  },

  // ─── BANANA BLISS SHAKE ─────────────────────────────────────────
  {
    id: 'b1', categoryId: 'bliss',
    nameEn: 'Banago', nameAr: 'موز مانجو',
    descEn: 'Banana and mango — a tropical dream in every sip.',
    descAr: 'الموز والمانجو — حلم استوائي في كل رشفة.',
    image: I.mango, priceSmall: 12, priceLarge: 15,
  },
  {
    id: 'b2', categoryId: 'bliss',
    nameEn: 'Avorich', nameAr: 'الموز والأفوكادو',
    descEn: 'Creamy banana and avocado shake — rich, smooth and nourishing.',
    descAr: 'شيك الموز والأفوكادو — غني وناعم ومغذٍّ.',
    image: I.smoothie, priceSmall: 12, priceLarge: 15,
  },
  {
    id: 'b3', categoryId: 'bliss',
    nameEn: 'Banatend', nameAr: 'الموز وجوز الهند',
    descEn: 'Banana and coconut shake — a refreshing island escape.',
    descAr: 'شيك الموز وجوز الهند — نزهة جزيرة منعشة.',
    image: I.badam, priceSmall: 12, priceLarge: 15,
  },
  {
    id: 'b4', categoryId: 'bliss',
    nameEn: 'Chikudates', nameAr: 'تمر الموز شيكو',
    descEn: 'Banana, sapodilla and dates — naturally sweet perfection.',
    descAr: 'الموز والشيكو والتمر — حلاوة طبيعية مثالية.',
    image: I.figHoney, priceSmall: 12, priceLarge: 15,
  },
  {
    id: 'b5', categoryId: 'bliss',
    nameEn: 'Muskimix', nameAr: 'موز مانجو تمر شمام',
    descEn: 'Banana, mango, dates and melon — the ultimate tropical blend.',
    descAr: 'الموز والمانجو والتمر والشمام — المزيج الاستوائي المثالي.',
    image: I.smoothie, priceSmall: 13, priceLarge: 16,
  },
  {
    id: 'b6', categoryId: 'bliss',
    nameEn: 'Mangopass', nameAr: 'الموز والمانجو',
    descEn: 'Ripe banana and luscious Alphonso mango blended to perfection.',
    descAr: 'موز ناضج ومانجو ألفونسو الفاخرة في مزيج مثالي.',
    image: I.mango, priceSmall: 13, priceLarge: 15,
  },
  {
    id: 'b7', categoryId: 'bliss',
    nameEn: 'Datifig', nameAr: 'تمر الموز والتين',
    descEn: 'Banana, dates and figs — a wholesome Middle Eastern delight.',
    descAr: 'الموز والتمر والتين — متعة شرق أوسطية متكاملة.',
    image: I.figHoney, priceSmall: 13, priceLarge: 16,
  },

  // ─── BANANA FRESH CREAM ─────────────────────────────────────────
  {
    id: 'c1', categoryId: 'cream',
    nameEn: 'Bana Blueberries', nameAr: 'موز والتوت',
    descEn: 'Fresh banana slices with a generous heap of cream and blueberries.',
    descAr: 'شرائح موز طازجة مع كريمة وفيرة وتوت.',
    image: I.cream, priceSmall: 12, priceLarge: 12,
  },
  {
    id: 'c2', categoryId: 'cream',
    nameEn: 'Bana Mango', nameAr: 'موز والمانجو',
    descEn: 'Banana and mango chunks crowned with fresh whipped cream.',
    descAr: 'قطع الموز والمانجو مع كريمة طازجة مخفوقة.',
    image: I.mango, priceSmall: 13, priceLarge: 13,
  },
  {
    id: 'c3', categoryId: 'cream',
    nameEn: 'Bana Mix Fruit', nameAr: 'موز وفواكه مشكلة',
    descEn: 'A colourful mix of seasonal fruits over banana and cream.',
    descAr: 'مزيج ملون من الفواكه الموسمية على الموز والكريمة.',
    image: I.fruitNut, priceSmall: 13, priceLarge: 13,
  },
  {
    id: 'c4', categoryId: 'cream',
    nameEn: 'Bana Kiwi', nameAr: 'موز والكيوي',
    descEn: 'Tangy kiwi slices and banana with luscious fresh cream.',
    descAr: 'شرائح كيوي حامضية وموز مع كريمة طازجة فاخرة.',
    image: I.cameo, priceSmall: 12, priceLarge: 12,
  },
  {
    id: 'c5', categoryId: 'cream',
    nameEn: 'Bana Chocolate', nameAr: 'موز والشوكولاتة',
    descEn: 'Banana and dark chocolate drizzle on fresh cream.',
    descAr: 'الموز والشوكولاتة الداكنة على كريمة طازجة.',
    image: I.chocoNut, priceSmall: 12, priceLarge: 12,
  },
  {
    id: 'c6', categoryId: 'cream',
    nameEn: 'Bana Chikoo', nameAr: 'موز وشيكو',
    descEn: 'Sweet sapodilla and banana with pillowy fresh cream.',
    descAr: 'شيكو حلو وموز مع كريمة طازجة هشة.',
    image: I.chikkuNut, priceSmall: 12, priceLarge: 12,
  },
  {
    id: 'c7', categoryId: 'cream',
    nameEn: 'Bana Seetaphal', nameAr: 'موز والقشطة',
    descEn: 'Custard apple and banana in rich, creamy fresh cream.',
    descAr: 'القشطة والموز في كريمة طازجة غنية.',
    image: I.arabianNut, priceSmall: 12, priceLarge: 12,
  },
  {
    id: 'c8', categoryId: 'cream',
    nameEn: 'Bana Dry Fruit', nameAr: 'موز والمكسرات المجففة',
    descEn: 'Premium dry fruits and banana on a bed of fresh cream.',
    descAr: 'مكسرات مجففة فاخرة وموز على فراش من الكريمة الطازجة.',
    image: I.dryFruits, priceSmall: 13, priceLarge: 13, badge: 'popular',
  },
  {
    id: 'c9', categoryId: 'cream',
    nameEn: 'Bana Strawberry', nameAr: 'موز والفراولة',
    descEn: 'Juicy strawberries and banana with silky whipped cream.',
    descAr: 'فراولة طازجة وموز مع كريمة مخفوقة حريرية.',
    image: I.strawCream, priceSmall: 12, priceLarge: 12,
  },
  {
    id: 'c10', categoryId: 'cream',
    nameEn: 'Bana Apple', nameAr: 'موز والتفاح',
    descEn: 'Crisp apple slices and banana layered with fresh cream.',
    descAr: 'شرائح تفاح مقرمشة وموز مع كريمة طازجة.',
    image: I.apricot, priceSmall: 12, priceLarge: 12,
  },

  // ─── FALOODA & SPECIALS ──────────────────────────────────────────
  {
    id: 'fl1', categoryId: 'falooda',
    nameEn: 'Mango Mastani', nameAr: 'مانجو مستاني',
    descEn: 'A Pune-style indulgence — mango ice cream, fresh mango chunks, dry fruits and creamy avil milk base.',
    descAr: 'مستاني من بيون — آيس كريم المانجو وقطع المانجو الطازجة والمكسرات المجففة على قاعدة أويل ميلك.',
    image: I.mangoNut, priceSmall: 15, priceLarge: 18, badge: 'new',
  },
  {
    id: 'fl2', categoryId: 'falooda',
    nameEn: 'Matka Malai Falooda', nameAr: 'مطكة مالاي فالودة',
    descEn: 'Served in a traditional clay pot — rose falooda with basil seeds, rich milk and fresh malai cream.',
    descAr: 'يُقدَّم في قدر طيني تقليدي — فالودة بنكهة الورد مع بذور الريحان والحليب الغني وكريمة المالاي.',
    image: I.cream, priceSmall: 15, priceLarge: 18, badge: 'new',
  },
  {
    id: 'fl3', categoryId: 'falooda',
    nameEn: 'Royal Falooda', nameAr: 'رويال فالودة',
    descEn: 'Premium multi-layer falooda with saffron milk, vermicelli, basil seeds, rose syrup and dry fruits.',
    descAr: 'فالودة فاخرة متعددة الطبقات مع حليب الزعفران والشعيرية وبذور الريحان وشراب الورد والمكسرات.',
    image: I.royal, priceSmall: 18, priceLarge: 20, badge: 'popular',
  },

  // ─── BANALOODA FALOODA FEST ──────────────────────────────────────
  {
    id: 'ba1', categoryId: 'banalooda',
    nameEn: 'Royal Banalooda', nameAr: 'رويال بانالودا',
    descEn: 'Banana falooda royale — layered with fresh banana, basil seeds, rose syrup and premium toppings.',
    descAr: 'بانالودا ملكية — طبقات من الموز وبذور الريحان وشراب الورد والإضافات الفاخرة.',
    image: I.royal, priceSmall: 8, priceLarge: 9, badge: 'popular',
  },
  {
    id: 'ba2', categoryId: 'banalooda',
    nameEn: 'Chocolate Banalooda', nameAr: 'بانالودا الشوكولاتة',
    descEn: 'Creamy chocolate falooda layered with fresh banana slices and rich chocolate sauce.',
    descAr: 'فالودة شوكولاتة كريمية مع شرائح موز طازجة وصوص شوكولاتة غني.',
    image: I.chocoNut, priceSmall: 9, priceLarge: 10,
  },
  {
    id: 'ba3', categoryId: 'banalooda',
    nameEn: 'Strawberry Banalooda', nameAr: 'بانالودا الفراولة',
    descEn: 'Vibrant strawberry falooda with fresh banana and sweet rose basil milk.',
    descAr: 'فالودة فراولة نابضة بالحياة مع موز طازج وحليب ريحان ورد حلو.',
    image: I.falooda1, priceSmall: 10, priceLarge: 11,
  },
  {
    id: 'ba4', categoryId: 'banalooda',
    nameEn: 'Dryfruit Banalooda', nameAr: 'بانالودا الفواكه المجففة',
    descEn: 'Premium dry fruits and banana in a luxurious falooda with saffron-infused milk.',
    descAr: 'فواكه مجففة فاخرة وموز في فالودة فاخرة مع حليب الزعفران.',
    image: I.dryFruits, priceSmall: 12, priceLarge: 13, badge: 'popular',
  },
  {
    id: 'ba5', categoryId: 'banalooda',
    nameEn: 'Mango Banalooda', nameAr: 'مانجو بانالودا',
    descEn: 'Tropical mango falooda with fresh banana slices and sweet rose basil seeds.',
    descAr: 'فالودة مانجو استوائية مع شرائح موز طازجة وبذور ريحان ورد حلوة.',
    image: I.mangoNut, priceSmall: 9, priceLarge: 10,
  },
  {
    id: 'ba6', categoryId: 'banalooda',
    nameEn: 'Pista Banalooda', nameAr: 'الفستق بانالودا',
    descEn: 'Pistachio-crowned falooda with banana and creamy basil seed milk.',
    descAr: 'فالودة مزينة بالفستق مع الموز وحليب بذور الريحان الكريمي.',
    image: I.pistaNut, priceSmall: 10, priceLarge: 11,
  },

  // ─── KIDS AVIL MILK ──────────────────────────────────────────────
  {
    id: 'k1', categoryId: 'kids',
    nameEn: 'Kids', nameAr: 'كيدس',
    descEn: 'A small, perfectly portioned avil milk for kids — sweet and delightful.',
    descAr: 'أويل ميلك بحجم صغير مثالي للأطفال — حلو ومبهج.',
    image: I.cameo, priceSmall: 5, priceLarge: 5,
  },
  {
    id: 'k2', categoryId: 'kids',
    nameEn: 'SP Kid', nameAr: 'كيد خاص',
    descEn: 'Special kids avil milk with extra fruity toppings kids love.',
    descAr: 'أويل ميلك خاص للأطفال مع إضافات فاكهية يحبها الأطفال.',
    image: I.fruitNut, priceSmall: 8, priceLarge: 8,
  },
  {
    id: 'k3', categoryId: 'kids',
    nameEn: 'Nutella Kid', nameAr: 'نوتيلا كيد',
    descEn: 'Kids avil milk drizzled with creamy Nutella — a chocolatey treat!',
    descAr: 'أويل ميلك للأطفال مع نوتيلا كريمية — متعة بالشوكولاتة!',
    image: I.chikkuNut, priceSmall: 9, priceLarge: 9,
  },
  {
    id: 'k4', categoryId: 'kids',
    nameEn: 'Choco Kid', nameAr: 'تشوكو كيد',
    descEn: 'Chocolate-topped kids avil milk — every child\'s favourite!',
    descAr: 'أويل ميلك للأطفال بالشوكولاتة — المفضل عند كل طفل!',
    image: I.chocoNut, priceSmall: 9, priceLarge: 9,
  },
  {
    id: 'k5', categoryId: 'kids',
    nameEn: 'Super Kid', nameAr: 'سوبر كيد',
    descEn: 'A super-sized kids treat with extra flavour toppings.',
    descAr: 'حلوى سوبر كيد بإضافات نكهة إضافية.',
    image: I.spNuts, priceSmall: 9, priceLarge: 9, badge: 'popular',
  },
  {
    id: 'k6', categoryId: 'kids',
    nameEn: 'Oreo Kid', nameAr: 'أوريو كيد',
    descEn: 'Kids avil milk topped with crushed Oreo cookies — irresistible!',
    descAr: 'أويل ميلك للأطفال مع أوريو مطحون — لا يقاوم!',
    image: I.badam, priceSmall: 9, priceLarge: 9,
  },
  {
    id: 'k7', categoryId: 'kids',
    nameEn: 'Kid Nut', nameAr: 'كيد ناتس',
    descEn: 'Kids avil milk loaded with assorted nuts and fruit toppings.',
    descAr: 'أويل ميلك للأطفال مع مكسرات متنوعة وإضافات الفاكهة.',
    image: I.arabianNut, priceSmall: 9, priceLarge: 9,
  },

  // ─── REGULAR AVIL MILK ───────────────────────────────────────────
  {
    id: 'r1', categoryId: 'regular',
    nameEn: 'Normal', nameAr: 'عادي',
    descEn: 'The classic MOUZY avil milk — pure, simple, and utterly satisfying.',
    descAr: 'أويل ميلك موزي الكلاسيكي — نقي وبسيط ومُرضٍ تماماً.',
    image: I.badam, priceSmall: 7, priceLarge: 7,
  },
  {
    id: 'r2', categoryId: 'regular',
    nameEn: 'Fruit', nameAr: 'فاكهة',
    descEn: 'Classic avil milk topped with a generous layer of fresh seasonal fruits.',
    descAr: 'أويل ميلك الكلاسيكي مع طبقة سخية من الفواكه الموسمية الطازجة.',
    image: I.fruitNut, priceSmall: 8, priceLarge: 8,
  },
  {
    id: 'r3', categoryId: 'regular',
    nameEn: 'Normal Boost', nameAr: 'بوست عادي',
    descEn: 'Regular avil milk with an extra flavour boost — elevated classic.',
    descAr: 'أويل ميلك عادي مع دفعة نكهة إضافية — كلاسيكي مُرتقٍ.',
    image: I.cameo, priceSmall: 8, priceLarge: 8,
  },
  {
    id: 'r4', categoryId: 'regular',
    nameEn: 'White', nameAr: 'أبيض',
    descEn: 'Pure white avil milk — clean, light and refreshingly classic.',
    descAr: 'أويل ميلك أبيض نقي — نظيف وخفيف وكلاسيكي منعش.',
    image: I.spNuts, priceSmall: 9, priceLarge: 9,
  },
  {
    id: 'r5', categoryId: 'regular',
    nameEn: 'SP Boost', nameAr: 'بوست خاص',
    descEn: 'Special boosted avil milk with premium toppings and extra flavour.',
    descAr: 'أويل ميلك مع دفعة خاصة وإضافات فاخرة ونكهة إضافية.',
    image: I.arabianNut, priceSmall: 10, priceLarge: 10,
  },
  {
    id: 'r6', categoryId: 'regular',
    nameEn: 'Special', nameAr: 'سبيشل',
    descEn: 'The signature MOUZY special — maximum toppings, maximum flavour.',
    descAr: 'سبيشل موزي المميز — أقصى الإضافات وأقصى النكهة.',
    image: I.royal, priceSmall: 10, priceLarge: 10, badge: 'popular',
  },

  // ─── CHEESY HOT ──────────────────────────────────────────────────
  {
    id: 'ch1', categoryId: 'cheesy',
    nameEn: 'Cheesy Chicken Samoosa', nameAr: 'سمونة دجاج بالجبنة',
    descEn: 'Crispy fried samoosa filled with spiced chicken and melted cheese.',
    descAr: 'سمونة مقلية مقرمشة محشوة بالدجاج المتبل والجبنة المذوبة.',
    image: I.samosa, priceSmall: 5, priceLarge: 5, badge: 'popular',
  },
  {
    id: 'ch2', categoryId: 'cheesy',
    nameEn: 'Cheesy Mini Sandwich', nameAr: 'شطيرة صغيرة بالجبنة',
    descEn: 'Bite-sized mini sandwiches loaded with cheesy chicken filling.',
    descAr: 'شطائر صغيرة بحجم اللقمة محشوة بالدجاج والجبنة.',
    image: I.miniSandwich, priceSmall: 5, priceLarge: 5,
  },
  {
    id: 'ch3', categoryId: 'cheesy',
    nameEn: 'Cheesy Chicken Club Sandwich', nameAr: 'ساندوتش كلوب دجاج بالجبنة',
    descEn: 'A hearty club sandwich layered with grilled chicken and melted cheese.',
    descAr: 'ساندوتش كلوب مليء بالدجاج المشوي والجبنة المذوبة.',
    image: I.miniSandwich, priceSmall: 8, priceLarge: 8,
  },
  {
    id: 'ch4', categoryId: 'cheesy',
    nameEn: 'Cheesy Chicken Bake', nameAr: 'خبز الدجاج بالجبنة',
    descEn: 'Freshly baked bread topped with seasoned chicken and bubbling cheese.',
    descAr: 'خبز طازج مع دجاج متبل وجبنة فقاعية.',
    image: I.samosa, priceSmall: 8, priceLarge: 8,
  },
  {
    id: 'ch5', categoryId: 'cheesy',
    nameEn: 'Peanut Butter Bruunch', nameAr: 'بروانش بينوت بوتر',
    descEn: 'Toasted banana bruunch drizzled with smooth peanut butter and honey.',
    descAr: 'بروانش موز محمص مع زبدة الفول السوداني الناعمة والعسل.',
    image: I.miniSandwich, priceSmall: 7, priceLarge: 7,
  },
  {
    id: 'ch6', categoryId: 'cheesy',
    nameEn: 'Nutella Bruunch', nameAr: 'بروانش نوتيلا',
    descEn: 'Warm toasted banana bruunch with a generous layer of creamy Nutella.',
    descAr: 'بروانش موز دافئ محمص مع طبقة سخية من النوتيلا الكريمية.',
    image: I.miniSandwich, priceSmall: 7, priceLarge: 7,
  },
  {
    id: 'ch7', categoryId: 'cheesy',
    nameEn: 'Biscoff Bruunch', nameAr: 'بروانش بيسكوف',
    descEn: 'Toasted banana bruunch smeared with irresistible Biscoff spread.',
    descAr: 'بروانش موز محمص مع مربى البيسكوف اللا تقاوم.',
    image: I.miniSandwich, priceSmall: 7, priceLarge: 7, badge: 'new',
  },

  // ─── COMBO OFFERS ────────────────────────────────────────────────
  {
    id: 'co1', categoryId: 'combo',
    nameEn: 'Normal Avil Milk + Samoosa', nameAr: 'أويل ميلك + سمونة دجاج',
    descEn: 'Best value combo! Regular avil milk paired with a crispy chicken samoosa.',
    descAr: 'أفضل قيمة! أويل ميلك عادي مع سمونة دجاج مقرمشة.',
    image: I.samosa, priceSmall: 9, priceLarge: 9, badge: 'popular',
  },
];
