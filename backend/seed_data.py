"""Seed data for MOUZY menu items (46 items across 6 categories)."""

I = {
    'badam':      'https://mouzy.in/storage/menu/items/w2wN1wjYeGbKGlJBLp4OaRJMTY91XZWuD7h7kaLM.png',
    'arabianNut': 'https://mouzy.in/storage/menu/items/zlAcDB6Wi1CTmaazNjftNTliUFAtxFHa19mU6prC.png',
    'apricot':    'https://mouzy.in/storage/menu/items/LLQnhtsUUPwiphZSmhLgTLngKfEGOZaRIz2lpEOa.png',
    'cameo':      'https://mouzy.in/storage/menu/items/rg49B79GoY1MuRuwlmigW7qj5x7ANJpAScfsHuJ3.png',
    'chikkuNut':  'https://mouzy.in/storage/menu/items/Hom4C77EgyfpOqpV9DnlpOZia8s7GDEiTjSHZhCn.png',
    'dryFruits':  'https://mouzy.in/storage/menu/items/trhL0bgJlsSuZAxC7LNoXQenslJSQnTgcliaDtRE.png',
    'figHoney':   'https://mouzy.in/storage/menu/items/OqS3XHglTyFJEbZtFtZtsJqVYfp8KV9jyaqBmlxX.png',
    'spNuts':     'https://mouzy.in/storage/menu/items/LjNlVGjp4qoUsDmQ3xrDIYsUVTazExTGDowOSa9i.png',
    'fruitNut':   'https://mouzy.in/storage/menu/items/rENw6HRUTm9kDjsthBwlyyLrLqur7YBqdNRNddRn.png',
    'chocoNut':   'https://mouzy.in/storage/menu/items/OR10ICkiCkDdpYz8fTgR7jJ9goRJ5bEcslnn1fDO.png',
    'mangoNut':   'https://mouzy.in/storage/menu/items/p8WIQ12EQWu2UnzDZK7fluqb7MTUq0Qj1xGeMMka.png',
    'pistaNut':   'https://images.pexels.com/photos/12419198/pexels-photo-12419198.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'rioNut':     'https://mouzy.in/storage/menu/items/OhmCZN7cYochPx6lN3xXP9rW4MEljadPp0RlOC2U.png',
    'royal':      'https://mouzy.in/storage/menu/items/kAnXczsH78yG5kC8QIcgfrTW87hlniRsjwI4b8av.png',
    'redBerry':   'https://mouzy.in/storage/menu/items/jj3yCDNrcjz4yTtSyclhExmyIGeityD32USCdl4E.png',
    'smoothie':   'https://images.pexels.com/photos/14930534/pexels-photo-14930534.jpeg',
    'mango':      'https://images.pexels.com/photos/8813997/pexels-photo-8813997.jpeg',
    'cream':      'https://images.pexels.com/photos/3304175/pexels-photo-3304175.jpeg',
    'strawCream': 'https://images.pexels.com/photos/8178732/pexels-photo-8178732.jpeg',
    'falooda1':   'https://images.pexels.com/photos/18646641/pexels-photo-18646641.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'falooda2':   'https://images.pexels.com/photos/2835351/pexels-photo-2835351.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'sambuliChicken': 'https://images.pexels.com/photos/27520509/pexels-photo-27520509.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'sambuliCrispy':  'https://images.pexels.com/photos/10836985/pexels-photo-10836985.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'miniSandwich':   'https://images.pexels.com/photos/33419114/pexels-photo-33419114.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'clubSandwich':   'https://images.pexels.com/photos/5446516/pexels-photo-5446516.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'pbToast':        'https://images.pexels.com/photos/4109380/pexels-photo-4109380.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'nutellaToast':   'https://images.pexels.com/photos/13689976/pexels-photo-13689976.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'biscoffToast':   'https://images.pexels.com/photos/29808178/pexels-photo-29808178.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
}

def m(cat, en, ar, den, dar, img, ps, pl, badge=None):
    return dict(categoryId=cat, nameEn=en, nameAr=ar, descEn=den, descAr=dar,
                image=img, priceSmall=float(ps), priceLarge=float(pl),
                badge=badge, isVisible=True)

SEED_ITEMS = [
    # ── Fusion Avil Milk ────────────────────────────────────────────
    m('fusion','Kiwi','كيوي','Fresh kiwi slices over our signature avil milk.','شرائح كيوي طازجة على أويل ميلك المميز.',I['cameo'],8,10),
    m('fusion','Dates','تمر','Premium Medjool dates blended in rich avil milk.','تمور مجدول فاخرة في أويل ميلك غني.',I['figHoney'],8,10),
    m('fusion','Roon Afsa','روح الفسا','Unique aromatic fusion inspired by Gulf flavours.','مزيج عطري فريد من النكهات الخليجية.',I['badam'],8,10),
    m('fusion','Strawberry','فراولة','Juicy strawberries swirled into velvety avil milk.','فراولة طازجة في أويل ميلك مخملي.',I['redBerry'],8,10),
    m('fusion','Mango','مانجو','Alphonso mango pulp meets classic avil milk.','لب مانجو ألفونسو مع أويل ميلك الكلاسيكي.',I['mangoNut'],8,10),
    m('fusion','Chocolate','شوكولاتة','Belgian chocolate drizzled over creamy avil milk.','شوكولاتة بلجيكية على أويل ميلك الكريمي.',I['chocoNut'],9,11),
    m('fusion','Passion Fruit','فاكهة العاطفة','Tropical passion fruit with signature avil milk.','فاكهة الباشن الاستوائية مع أويل ميلك.',I['arabianNut'],9,12),
    m('fusion','Butterscotch','بسكوتش زبدة','Golden butterscotch sauce on silky avil milk.','صوص البسكوتش الذهبي على أويل ميلك حريري.',I['spNuts'],11,13),
    m('fusion','Pista','بيستا','Pistachio avil milk with crushed pistachios on top.','أويل ميلك بالفستق مع فستق مطحون.',I['pistaNut'],11,13),

    # ── Diet Avil Milk ──────────────────────────────────────────────
    m('diet','Kids Diet','ديات كيدس','Sugar-free avil milk crafted for the little ones.','أويل ميلك بدون سكر للأطفال.',I['cameo'],4,6,'sugar-free'),
    m('diet','Normal Diet','ديات نورمل','Classic avil milk, no added sugar — zero guilt.','أويل ميلك الكلاسيكي بدون سكر.',I['badam'],5,7,'sugar-free'),
    m('diet','Fruit Diet','فروت ديات','Fresh seasonal fruits in sugar-free avil milk.','فواكه موسمية طازجة في أويل ميلك بدون سكر.',I['fruitNut'],6,8,'sugar-free'),

    # ── Supreme Avil Milk ───────────────────────────────────────────
    m('supreme','Fruit Nut','موز الفواكه','Premium fruits and nuts on a lavish avil milk base.','فواكه فاخرة ومكسرات على قاعدة أويل ميلك.',I['fruitNut'],11,13,'popular'),
    m('supreme','Malqom Nut','موز المقوم','Power-packed energising nuts with creamy avil milk.','مكسرات مغذية مع أويل ميلك الكريمي.',I['arabianNut'],11,13),
    m('supreme','Red Berry Nut','موز التوت الأحمر','Vibrant red berries and crunchy nuts in avil milk.','توت أحمر ومكسرات مقرمشة مع أويل ميلك.',I['redBerry'],12,14),
    m('supreme','Choconut','موز شوكو','Rich chocolate and roasted nuts over supreme avil milk.','شوكولاتة غنية ومكسرات محمصة على أويل ميلك.',I['chocoNut'],12,14),
    m('supreme','Royal','رويال','The king — a royal blend of the finest ingredients.','الملك — مزيج ملكي من أفخر المكونات.',I['royal'],12,14,'popular'),
    m('supreme','Nuts','مكسرات','An indulgent assortment of premium nuts on avil milk.','تشكيلة من المكسرات الفاخرة على أويل ميلك.',I['spNuts'],12,14),
    m('supreme','Nutella Nut','موز النوتيلا','Creamy Nutella swirled with crunchy nuts in avil milk.','نوتيلا كريمية مع مكسرات مقرمشة في أويل ميلك.',I['chikkuNut'],12,14),
    m('supreme','Rio Nut','موز ريو','Tropical Rio-inspired nut blend in supreme avil milk.','مزيج مكسرات مستوحى من ريو مع أويل ميلك.',I['rioNut'],12,14),
    m('supreme','Pista Nut','موز الفستق','Pistachio-laden avil milk crowned with crushed pista.','أويل ميلك بالفستق مع فستق مطحون فاخر.',I['pistaNut'],13,15),
    m('supreme','Kulfi Nut','موز الكلفي','Traditional kulfi blended with supreme avil milk.','نكهة الكلفي التقليدية مع أويل ميلك سوبريم.',I['dryFruits'],13,15),
    m('supreme','Spanish Nut','موز الاسباني','Bold Spanish-spiced nut blend over creamy avil milk.','مزيج مكسرات إسبانية جريئة على أويل ميلك.',I['apricot'],13,15),
    m('supreme','Biscof Nut','موز بيسكوف','Biscoff crumbles and nuts on luscious avil milk.','قطع بيسكوف ومكسرات على أويل ميلك فاخر.',I['cameo'],13,15,'new'),
    m('supreme','Dry Fruits','موز المكسرات المجففة','Handpicked dry fruits piled on supreme avil milk.','فواكه مجففة مختارة على أويل ميلك سوبريم.',I['dryFruits'],15,17),
    m('supreme','Blueberry Nut','موز البلوبيري','Antioxidant-rich blueberries in supreme avil milk.','بلوبيري غنية بمضادات الأكسدة في أويل ميلك.',I['redBerry'],15,15),

    # ── Banana Bliss Shake ──────────────────────────────────────────
    m('bliss','Banago','موز مانجو','Banana and mango — a tropical dream in every sip.','الموز والمانجو — حلم استوائي في كل رشفة.',I['mango'],12,15),
    m('bliss','Avorich','الموز والأفوكادو','Creamy banana and avocado shake — rich and nourishing.','شيك الموز والأفوكادو — غني ومغذٍّ.',I['smoothie'],12,15),
    m('bliss','Banatend','الموز وجوز الهند','Banana and coconut shake — a refreshing island escape.','شيك الموز وجوز الهند — نزهة جزيرة منعشة.',I['badam'],12,15),
    m('bliss','Chikudates','تمر الموز شيكو','Banana, sapodilla and dates — naturally sweet perfection.','الموز والشيكو والتمر — حلاوة طبيعية مثالية.',I['figHoney'],12,15),
    m('bliss','Muskimix','موز مانجو تمر شمام','Banana, mango, dates and melon — the ultimate blend.','الموز والمانجو والتمر والشمام — المزيج المثالي.',I['smoothie'],13,16),
    m('bliss','Mangopass','الموز والمانجو','Ripe banana and luscious Alphonso mango blended perfectly.','موز ناضج ومانجو ألفونسو في مزيج مثالي.',I['mango'],13,15),
    m('bliss','Datifig','تمر الموز والتين','Banana, dates and figs — a wholesome Middle Eastern delight.','الموز والتمر والتين — متعة شرق أوسطية.',I['figHoney'],13,16),

    # ── Banana Fresh Cream ──────────────────────────────────────────
    m('cream','Bana Blueberries','موز والتوت','Fresh banana with cream and blueberries.','موز طازج مع كريمة وتوت.',I['cream'],12,12),
    m('cream','Bana Mango','موز والمانجو','Banana and mango crowned with fresh whipped cream.','قطع الموز والمانجو مع كريمة طازجة مخفوقة.',I['mango'],13,13),
    m('cream','Bana Mix Fruit','موز وفواكه مشكلة','Colourful mix of seasonal fruits over banana and cream.','مزيج ملون من الفواكه الموسمية على الموز والكريمة.',I['fruitNut'],13,13),
    m('cream','Bana Kiwi','موز والكيوي','Tangy kiwi and banana with luscious fresh cream.','شرائح كيوي وموز مع كريمة طازجة.',I['cameo'],12,12),
    m('cream','Bana Chocolate','موز والشوكولاتة','Banana and dark chocolate drizzle on fresh cream.','الموز والشوكولاتة الداكنة على كريمة طازجة.',I['chocoNut'],12,12),
    m('cream','Bana Chikoo','موز وشيكو','Sweet sapodilla and banana with fresh cream.','شيكو حلو وموز مع كريمة طازجة.',I['chikkuNut'],12,12),
    m('cream','Bana Seetaphal','موز والقشطة','Custard apple and banana in rich fresh cream.','القشطة والموز في كريمة طازجة.',I['arabianNut'],12,12),
    m('cream','Bana Dry Fruit','موز والمكسرات المجففة','Premium dry fruits and banana on a bed of fresh cream.','مكسرات مجففة فاخرة وموز على فراش كريمة.',I['dryFruits'],13,13,'popular'),
    m('cream','Bana Strawberry','موز والفراولة','Juicy strawberries and banana with silky cream.','فراولة طازجة وموز مع كريمة حريرية.',I['strawCream'],12,12),
    m('cream','Bana Apple','موز والتفاح','Crisp apple and banana layered with fresh cream.','شرائح تفاح وموز مع كريمة طازجة.',I['apricot'],12,12),

    # ── Banalooda Falooda Fest ──────────────────────────────────────
    m('banalooda','Royal Banalooda','رويال بانالودا','Banana falooda royale — layered with banana, basil seeds, rose syrup and premium toppings.','بانالودا ملكية — طبقات من الموز وبذور الريحان وشراب الورد والإضافات الفاخرة.',I['royal'],8,9,'popular'),
    m('banalooda','Chocolate Banalooda','بانالودا الشوكولاتة','Creamy chocolate falooda layered with fresh banana and rich chocolate sauce.','فالودة شوكولاتة كريمية مع شرائح موز طازجة وصوص شوكولاتة غني.',I['chocoNut'],9,10),
    m('banalooda','Strawberry Banalooda','بانالودا الفراولة','Vibrant strawberry falooda with fresh banana and sweet rose basil milk.','فالودة فراولة مع موز طازج وحليب ريحان ورد حلو.',I['falooda1'],10,11),
    m('banalooda','Dryfruit Banalooda','بانالودا الفواكه المجففة','Premium dry fruits and banana in a luxurious falooda with saffron-infused milk.','فواكه مجففة فاخرة وموز في فالودة فاخرة مع حليب الزعفران.',I['dryFruits'],12,13,'popular'),
    m('banalooda','Mango Banalooda','مانجو بانالودا','Tropical mango falooda with fresh banana and sweet rose basil seeds.','فالودة مانجو استوائية مع موز طازج وبذور ريحان ورد.',I['mangoNut'],9,10),
    m('banalooda','Pista Banalooda','الفستق بانالودا','Pistachio-crowned falooda with banana and creamy basil seed milk.','فالودة مزينة بالفستق مع الموز وحليب بذور الريحان الكريمي.',I['pistaNut'],10,11),

    # ── Kids Avil Milk ──────────────────────────────────────────────
    m('kids','Kids','كيدس','A small, perfectly portioned avil milk for kids.','أويل ميلك بحجم مثالي للأطفال.',I['cameo'],5,5),
    m('kids','SP Kid','كيد خاص','Special kids avil milk with extra fruity toppings.','أويل ميلك خاص للأطفال مع إضافات فاكهية.',I['fruitNut'],8,8),
    m('kids','Nutella Kid','نوتيلا كيد','Kids avil milk drizzled with creamy Nutella — a chocolatey treat!','أويل ميلك للأطفال مع نوتيلا كريمية.',I['chikkuNut'],9,9),
    m('kids','Choco Kid','تشوكو كيد','Chocolate-topped kids avil milk — every child\'s favourite!','أويل ميلك للأطفال بالشوكولاتة.',I['chocoNut'],9,9),
    m('kids','Super Kid','سوبر كيد','A super-sized kids treat with extra flavour toppings.','حلوى سوبر كيد بإضافات إضافية.',I['spNuts'],9,9,'popular'),
    m('kids','Oreo Kid','أوريو كيد','Kids avil milk topped with crushed Oreo cookies.','أويل ميلك للأطفال مع أوريو مطحون.',I['badam'],9,9),
    m('kids','Kid Nut','كيد ناتس','Kids avil milk loaded with assorted nuts and fruit toppings.','أويل ميلك للأطفال مع مكسرات وفاكهة.',I['arabianNut'],9,9),

    # ── Regular Avil Milk ───────────────────────────────────────────
    m('regular','Normal','عادي','The classic MOUZY avil milk — pure, simple and satisfying.','أويل ميلك موزي الكلاسيكي — نقي وبسيط.',I['badam'],7,7),
    m('regular','Fruit','فاكهة','Classic avil milk topped with fresh seasonal fruits.','أويل ميلك الكلاسيكي مع فواكه موسمية طازجة.',I['fruitNut'],8,8),
    m('regular','Normal Boost','بوست عادي','Regular avil milk with an extra flavour boost.','أويل ميلك عادي مع دفعة نكهة إضافية.',I['cameo'],8,8),
    m('regular','White','أبيض','Pure white avil milk — clean, light and refreshingly classic.','أويل ميلك أبيض نقي — نظيف وخفيف.',I['spNuts'],9,9),
    m('regular','SP Boost','بوست خاص','Special boosted avil milk with premium toppings.','أويل ميلك مع دفعة خاصة وإضافات فاخرة.',I['arabianNut'],10,10),
    m('regular','Special','سبيشل','The signature MOUZY special — maximum toppings, maximum flavour.','سبيشل موزي — أقصى الإضافات وأقصى النكهة.',I['royal'],10,10,'popular'),

    # ── Cheesy Hot ──────────────────────────────────────────────────
    m('cheesy','Cheesy Chicken Samoosa','سمبولي بان دجاج بالجبنة','Crispy chicken-filled sambuli bun sandwich with melted cheese.','سمبولي بان محشو بالدجاج المتبل والجبنة المذوبة.',I['sambuliChicken'],5,5,'popular'),
    m('cheesy','Cheesy Mini Sandwich','شطيرة صغيرة بالجبنة','Bite-sized mini bun sandwiches loaded with cheesy chicken filling.','شطائر صغيرة محشوة بالدجاج والجبنة.',I['miniSandwich'],5,5),
    m('cheesy','Cheesy Chicken Club Sandwich','ساندوتش كلوب دجاج بالجبنة','A hearty club sandwich with grilled chicken, lettuce, and melted cheese.','ساندوتش كلوب بالدجاج المشوي والخس والجبنة المذوبة.',I['clubSandwich'],8,8),
    m('cheesy','Cheesy Chicken Bake','خبز الدجاج بالجبنة','Crispy baked chicken sambuli sandwich with seasoned chicken and cheese.','سمبولي بان بالدجاج المقرمش والجبنة.',I['sambuliCrispy'],8,8),
    m('cheesy','Peanut Butter Bruunch','بروانش بينوت بوتر','Toasted banana bruunch with smooth peanut butter and honey.','بروانش موز محمص مع زبدة الفول السوداني والعسل.',I['pbToast'],7,7),
    m('cheesy','Nutella Bruunch','بروانش نوتيلا','Warm banana bruunch with a generous layer of creamy Nutella.','بروانش موز دافئ مع طبقة سخية من النوتيلا.',I['nutellaToast'],7,7),
    m('cheesy','Biscoff Bruunch','بروانش بيسكوف','Toasted banana bruunch smeared with irresistible Biscoff spread.','بروانش موز محمص مع مربى البيسكوف.',I['biscoffToast'],7,7,'new'),

    # ── Combo Offers ────────────────────────────────────────────────
    m('combo','Normal Avil Milk + Samoosa','أويل ميلك + سمبولي بان دجاج','Best value! Regular avil milk paired with a crispy chicken sambuli bun.','أفضل قيمة! أويل ميلك عادي مع سمبولي بان دجاج مقرمش.',I['sambuliChicken'],9,9,'popular'),

    # ── Falooda & Specials ──────────────────────────────────────────
    m('falooda','Mango Mastani','مانجو مستاني',
      'A Pune-style indulgence — mango ice cream, fresh mango chunks, dry fruits, and creamy avil milk base topped with toppings.',
      'مستاني من بيون — آيس كريم المانجو وقطع المانجو الطازجة والمكسرات المجففة على قاعدة أويل ميلك.',
      I['mangoNut'],15,18,'new'),
    m('falooda','Matka Malai Falooda','مطكة مالاي فالودة',
      'Served in a traditional clay pot — rose-flavoured falooda with basil seeds, rich milk, and topped with malai cream.',
      'يُقدَّم في قدر طيني تقليدي — فالودة بنكهة الورد مع بذور الريحان والحليب الغني وكريمة المالاي.',
      I['cream'],15,18,'new'),
    m('falooda','Royal Falooda','رويال فالودة',
      'The premium falooda experience — multiple layers, saffron milk, vermicelli, basil seeds, rose syrup, and dry fruits.',
      'تجربة الفالودة الفاخرة — طبقات متعددة وحليب الزعفران والشعيرية وبذور الريحان وشراب الورد والمكسرات.',
      I['royal'],18,20,'popular'),
]
