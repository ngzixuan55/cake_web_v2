// ==========================================
// 1. 全局配置（客戶可在此任意開啟/關閉功能）
// ==========================================
const siteConfig = {
  shop_name: "Uncle Kang 網頁測試階段",

  // 核心多語系開關
  enable_zh: true,  
  enable_en: true,  
  enable_ms: false,  
  default_lang: 'zh', 

  // 聯絡號碼 (請保留國碼，無空格或加號)
  whatsapp_number: "60123456789",

  // 官方社群開關與連結 (圓形高清 Icon 控制)
  socials: {
    instagram:   { enable: true,  url: "https://instagram.com" },
    facebook:    { enable: true,  url: "https://facebook.com" },
    tiktok:      { enable: true,  url: "https://tiktok.com" },
    xiaohongshu: { enable: true,  url: "https://xiaohongshu.com" },
    threads:     { enable: true, url: "https://threads.net" },
    youtube:     { enable: true, url: "https://youtube.com" }
  },

  enable_announcement: false, 
  enable_reviews: false,      

  // 最新活動內容支援三語
  announcement: {
    zh: "🎉 新店開張特別優惠：凡透過 WhatsApp 預訂任何 8 吋蛋糕，即可享有 10% 折扣！",
    en: "🎉 Grand Opening Special: Get 10% OFF when you order any 8-inch cake via WhatsApp!",
    ms: "🎉 Promosi Pembukaan: Nikmati diskaun 10% untuk sebarang tempahan kek 8-inci melalui WhatsApp!"
  },

  // 關於我們品牌故事內容
  about_story: {
    zh: "Uncle Kang 堅持每一份甜點都如同做給自己親愛的家人與朋友享用一樣。我們在衛生上嚴格把關，絕不使用廉價劣質原料或人工防腐劑。 每日新鮮現做，讓您在品嚐極致美味的同時，也能吃得安心、健康、無負擔。",
    en: "At Uncle Kang, every dessert is handcrafted with the exact same love, premium care, and strict hygiene standards we demand for our own family and friends. We strictly say no to cheap substitutes and artificial preservatives. Only the finest imported ingredients, baked fresh daily.",
    ms: "Di Uncle Kang, setiap pencuci mulut disediakan dengan penuh kasih sayang dan standard kebersihan tinggi seperti yang kami hidangkan untuk keluarga sendiri. Kami tidak menggunakan bahan tiruan murah atau pengawet. Hanya bahan import premium, segar setiap hari."
  },

  // 顧客口碑好評
  reviews: [
    {
      name: "May Lee",
      text_zh: "蛋糕甜度剛剛好！草莓非常新鮮，家裡的長輩和小朋友都很喜歡，大推！",
      text_en: "Perfect level of sweetness! Strawberries were super fresh. Highly recommended!",
      text_ms: "Tahap kemanisan yang sempurna! Strawberi sangat segar. Sangat disyorkan!"
    },
    {
      name: "Alvin",
      text_zh: "貓山王榴蓮千層蛋糕太濃郁了，每一口都是真材實料，絕對會再回購。",
      text_en: "The Musang King Mille Crepe is so rich! Authentic ingredients in every bite.",
      text_ms: "Kek Musang King Mille Crepe sangat padat dengan rasa durian sebenar. Terbaik!"
    }
  ]
};

// ==========================================
// 2. 蛋糕產品資料庫 (規格多國語言已徹底修正)
// ==========================================
const cakeProducts = [
  /*
  {
    id: "cake1",
    name_zh: "經典草莓法式鮮奶油蛋糕",
    name_en: "Classic Strawberry Fresh Cream Cake",
    name_ms: "Kek Krim Segar Strawberi Klasik",
    price: "RM 88",
    
    // 徹底分離中、英、馬規格，解決 6inch 夾雜中文字問題
    size_zh: "6 吋",
    size_en: "6 Inch",
    size_ms: "6 Inci",
    
    weight_zh: "600 克",
    weight_en: "600g",
    weight_ms: "600g",

    detail_zh: "嚴選高品質新鮮草莓，搭配進口極致低脂鮮奶油。因為這份甜點也是做給自己與親愛的家人、朋友享用，我們在衛生上嚴格把關，絕不使用廉價劣質原料，讓您每一口都吃得安心、健康、無負擔。",
    detail_en: "Made with premium fresh strawberries and imported premium low-fat fresh cream. Handcrafted with the same love and strict hygiene standards we demand for our own family and friends—no cheap substitutes, just pure, safe, and honest ingredients.",
    detail_ms: "Dibuat dengan strawberi segar premium dan krim segar rendah lemak premium yang diimport. Disediakan dengan standard kebersihan tinggi seperti yang kami hidangkan untuk keluarga sendiri. Tiada bahan tiruan murah, hanya yang terbaik dan selamat.",
    images: [
      "img/products/cake1/cake1_1.webp",
      "img/products/cake1/cake1_2.webp",
      "img/products/cake1/cake1_3.webp"
    ]
  }
  */
  
  {
    "id": "cake1",
    "name_zh": "經典草莓法式鮮奶油蛋糕",
    "name_en": "Classic Strawberry Fresh Cream Cake",
    "name_ms": "Kek Krim Segar Strawberi Klasik",
    "price": "RM 88",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "600 克",
    "weight_en": "600g",
    "weight_ms": "600g",
    "detail_zh": "嚴選高品質新鮮草莓，搭配進口極致低脂鮮奶油。因為這份甜點也是做給自己與親愛的家人、朋友享用，我們在衛生上嚴格把關，絕不使用廉價劣質原料，讓您每一口都吃得安心、健康、無負擔。",
    "detail_en": "Made with premium fresh strawberries and imported premium low-fat fresh cream. Handcrafted with the same love and strict hygiene standards we demand for our own family and friends—no cheap substitutes, just pure, safe, and honest ingredients.",
    "detail_ms": "Dibuat dengan strawberi segar premium dan krim segar rendah lemak premium yang diimport. Disediakan dengan standard kebersihan tinggi seperti yang kami hidangkan untuk keluarga sendiri. Tiada bahan tiruan murah, hanya yang terbaik dan selamat.",
    "images": [
      "img/products/cake1/cake1_1.webp",
      "img/products/cake1/cake1_2.webp",
      "img/products/cake1/cake1_3.webp"
    ]
  },
  {
    "id": "cake2",
    "name_zh": "比利時榛果黑巧克力慕斯蛋糕",
    "name_en": "Belgian Hazelnut Dark Chocolate Mousse Cake",
    "name_ms": "Kek Mousse Coklat Gelap Hazelnut Belgium",
    "price": "RM 95",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "650 克",
    "weight_en": "650g",
    "weight_ms": "650g",
    "detail_zh": "採用 70% 比利時頂級黑巧克力與香脆榛果碎粒，打造出如絲緞般滑順的慕斯質地。減糖配方完美襯托出可可的濃郁微苦與堅果香氣，是巧克力愛好者無罪惡感的奢華首選。",
    "detail_en": "Crafted with 70% premium Belgian dark chocolate and crunchy hazelnut bits, creating a silky-smooth mousse texture. The reduced-sugar recipe highlights the rich, bittersweet cocoa profile and nutty aroma.",
    "detail_ms": "Dibuat dengan 70% coklat gelap premium Belgium dan serpihan hazelnut rangup, menghasilkan tekstur mousse yang licin seperti sutera. Formula kurang gula menonjolkan keaslian koko yang kaya dan sedikit pahit.",
    "images": [
      "img/products/cake2/cake2_1.webp",
      "img/products/cake2/cake2_2.webp",
      "img/products/cake2/cake2_3.webp"
    ]
  },
  {
    "id": "cake3",
    "name_zh": "宇治抹茶紅豆白玉千層蛋糕",
    "name_en": "Uji Matcha Red Bean Mochi Mille Creep Cake",
    "name_ms": "Kek Mille Crepe Mochi Kacang Merah Uji Matcha",
    "price": "RM 108",
    "size_zh": "8 吋",
    "size_en": "8 Inch",
    "size_ms": "8 Inci",
    "weight_zh": "900 克",
    "weight_en": "900g",
    "weight_ms": "900g",
    "detail_zh": "由烘焙師手工煎製 20 層薄透如紙的抹茶法式餅皮，層層鋪上日本宇治抹茶鮮奶油。中間夾入低糖綿密蜜紅豆與Q彈白玉麻糬，口感層次豐富，茶香回甘不甜膩。",
    "detail_en": "Featuring 20 layers of paper-thin crepe skins handcrafted by our bakers, layered with authentic Uji matcha fresh cream. Filled with low-sugar red bean paste and chewy mochi for a rich texture and lingering tea aroma.",
    "detail_ms": "Menampilkan 20 lapisan krep nipis yang dibuat dengan tangan, dilapiskan dengan krim segar Uji matcha tulen. Inti kacang merah kurang manis dan mochi yang kenyal memberikan kepuasan tekstur dan aroma teh yang berpanjangan.",
    "images": [
      "img/products/cake3/cake3_1.webp",
      "img/products/cake3/cake3_2.webp",
      "img/products/cake3/cake3_3.webp"
    ]
  },
  {
    "id": "cake4",
    "name_zh": "香芋椰香紫米戚風蛋糕",
    "name_en": "Taro Coconut Purple Rice Chiffon Cake",
    "name_ms": "Kek Sifon Keladi Pulut Hitam Kelapa",
    "price": "RM 85",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "550 克",
    "weight_en": "550g",
    "weight_ms": "550g",
    "detail_zh": "選用本地優質大甲芋頭蒸煮慢搗成帶有顆粒的芋泥，搭配輕盈的小島椰奶戚風蛋糕底，內餡更驚喜加入微甜紫米。純天然無添加人工色素，展現最純粹的南洋在地風味。",
    "detail_en": "Made with premium local taro steamed and mashed into a textured paste, paired with a light coconut milk chiffon base and a sweet purple rice filling. Completely free of artificial colorings.",
    "detail_ms": "Dibuat dengan keladi tempatan premium yang dikukus dan dihancurkan, digandingkan dengan kek sifon santan yang ringan dan inti pulut hitam. Bebas daripada pewarna tiruan untuk rasa tempatan yang asli.",
    "images": [
      "img/products/cake4/cake4_1.webp",
      "img/products/cake4/cake4_2.webp",
      "img/products/cake4/cake4_3.webp"
    ]
  },
  {
    "id": "cake5",
    "name_zh": "盛夏芒果熱帶水果巴斯克乳酪",
    "name_en": "Mango Tropical Fruits Basque Cheesecake",
    "name_ms": "Kek Keju Basque Mangga Buahan Tropika",
    "price": "RM 92",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "700 克",
    "weight_en": "700g",
    "weight_ms": "700g",
    "detail_zh": "西班牙經典巴斯克的華麗升級！在高溫烘烤出焦香外皮的濃郁乳酪中，融入新鮮芒果泥與百香果醬。頂部鋪滿現切多汁芒果丁，酸甜交織的綿密口感，一吃就愛上。",
    "detail_en": "A tropical twist on the classic Spanish Basque cheesecake. Infused with fresh mango puree and passionfruit coulis, then topped with juicy, freshly diced mangoes to balance the rich, creamy cheese flavor.",
    "detail_ms": "Variasi tropika untuk kek keju Basque Sepanyol yang klasik. Campuran puree mangga segar dan sos markisa, dihiasi dengan potongan mangga segar untuk mengimbangi rasa keju yang kaya dan berkrim.",
    "images": [
      "img/products/cake5/cake5_1.webp",
      "img/products/cake5/cake5_2.webp",
      "img/products/cake5/cake5_3.webp"
    ]
  },
  {
    "id": "cake6",
    "name_zh": "英式伯爵茶珍奶戚風蛋糕",
    "name_en": "Earl Grey Boba Milk Tea Chiffon Cake",
    "name_ms": "Kek Sifon Teh Susu Earl Grey Boba",
    "price": "RM 78",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "500 克",
    "weight_en": "500g",
    "weight_ms": "500g",
    "detail_zh": "將英國唐寧伯爵茶葉細磨入味，烘烤出散發佛手柑清香的蓬鬆戚風。淋上特製特濃奶茶淋醬，並附贈一包每日現煮的Q彈黑糖珍珠，讓您在家也能享用追劇必備的吃貨甜點。",
    "detail_en": "Infused with finely ground Twinings Earl Grey tea leaves to bake a fluffy chiffon cake with a citrusy bergamot aroma. Drimped with rich milk tea sauce and served with a side of freshly cooked brown sugar boba.",
    "detail_ms": "Kek sifon lembut dengan bauan sitrus bergamot daripada daun teh Earl Grey Twinings. Disiram dengan sos teh susu pekat dan dihidangkan bersama boba gula perang yang dimasak segar setiap hari.",
    "images": [
      "img/products/cake6/cake6_1.webp",
      "img/products/cake6/cake6_2.webp",
      "img/products/cake6/cake6_3.webp"
    ]
  },
  {
    "id": "cake7",
    "name_zh": "經典紐約重乳酪蛋糕",
    "name_en": "Classic New York Cheesecake",
    "name_ms": "Kek Keju New York Klasik",
    "price": "RM 85",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "750 克",
    "weight_en": "750g",
    "weight_ms": "750g",
    "detail_zh": "傳統美式配方，使用 100% 純澳洲進口乳酪與酸奶油，經長時間低溫水浴法烘烤。質地極為紮實綿密，底部搭配手工烘烤的微鹹麥香餅乾脆底，完美重現美式經典風味。",
    "detail_en": "Traditional American recipe using 100% premium imported Australian cream cheese and sour cream, slow-baked in a water bath. Extremely dense and creamy, paired with a buttery graham cracker crust.",
    "detail_ms": "Resipi tradisional Amerika menggunakan 100% keju krim Australia premium dan krim masam, dibakar perlahan dalam takungan air. Sangat padat dan berkrim, digandingkan dengan kerak biskut mentega.",
    "images": [
      "img/products/cake7/cake7_1.webp",
      "img/products/cake7/cake7_2.webp",
      "img/products/cake7/cake7_3.webp"
    ]
  },
  {
    "id": "cake8",
    "name_zh": "法式海鹽焦糖堅果裸蛋糕",
    "name_en": "French Sea Salt Caramel Nut Naked Cake",
    "name_ms": "Kek Naked Kacang Karamel Garam Laut Perancis",
    "price": "RM 98",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "620 克",
    "weight_en": "620g",
    "weight_ms": "620g",
    "detail_zh": "時尚優雅的半裸戚風外觀，夾層抹上主廚慢火熬製的法式焦糖醬與法國布列塔尼海鹽。內餡大方灑滿烘烤過的杏仁片、核桃與腰果，鹹甜適中，堅果香氣滿溢。",
    "detail_en": "An elegant semi-naked chiffon cake layered with artisanal French caramel sauce and a pinch of Brittany sea salt. Generously filled with toasted almonds, walnuts, and cashews for a perfect sweet-savory balance.",
    "detail_ms": "Kek sifon semi-naked yang elegan dilapiskan dengan sos karamal Perancis dan secubit garam laut Brittany. Dipenuhi dengan badam, walnut, dan gajus panggang untuk keseimbangan rasa manis dan masin.",
    "images": [
      "img/products/cake8/cake8_1.webp",
      "img/products/cake8/cake8_2.webp",
      "img/products/cake8/cake8_3.webp"
    ]
  },
  {
    "id": "cake9",
    "name_zh": "日式海鹽奶蓋爆漿蛋糕",
    "name_en": "Japanese Sea Salt Lava Cheese Cake",
    "name_ms": "Kek Lava Keju Garam Laut Jepun",
    "price": "RM 75",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "480 克",
    "weight_en": "480g",
    "weight_ms": "480g",
    "detail_zh": "超人氣視覺系甜點！蓬鬆柔軟的香草戚風蛋糕，頂部澆上流動感十足的海鹽起司奶蓋，再灑上滿滿的香脆杏仁片。切開的瞬間奶蓋如瀑布般爆漿流出，視覺與味覺的雙重享受。",
    "detail_en": "A viral sensational dessert! A fluffy vanilla chiffon cake topped with a flowing sea salt cheese cream blanket and toasted almond flakes. The creamy lava cheese bursts out the moment you slice into it.",
    "detail_ms": "Pencuci mulut viral yang sensasi! Kek sifon vanila lembut diselaputi dengan lapisan krim keju garam laut yang meleleh dan kepingan badam. Krim keju lava akan melimpah keluar sebaik sahaja kek dipotong.",
    "images": [
      "img/products/cake9/cake9_1.webp",
      "img/products/cake9/cake9_2.webp",
      "img/products/cake9/cake9_3.webp"
    ]
  },
  {
    "id": "cake10",
    "name_zh": "繽紛鮮果燕麥優格低卡蛋糕",
    "name_en": "Mixed Berries Oat Yogurt Low-Calorie Cake",
    "name_ms": "Kek Yogurt Oat Beri Campuran Rendah Kalori",
    "price": "RM 88",
    "size_zh": "6 吋",
    "size_en": "6 Inch",
    "size_ms": "6 Inci",
    "weight_zh": "580 克",
    "weight_en": "580g",
    "weight_ms": "580g",
    "detail_zh": "健康減脂期的完美救星。使用高鈣希臘優格取代傳統高熱量鮮奶油，基底採用高纖燕麥蛋糕體。頂部裝飾滿滿的抗氧化藍莓與覆盆子，卡路里直接減半，美味不打折。",
    "detail_en": "The perfect guilt-free treat for health-conscious foodies. Crafted with high-protein Greek yogurt instead of heavy cream, and a high-fiber oat cake base, topped with antioxidant-rich fresh berries.",
    "detail_ms": "Pencuci mulut terbaik untuk mereka yang mementingkan kesihatan. Menggunakan Greek yogurt tinggi protein sebagai ganti krim berat, berasaskan kek oat tinggi serat dan dihiasi beri segar kaya antioksidan.",
	"images": [
	  "img/products/cake10/cake10_1.webp",
	  "img/products/cake10/cake10_2.webp",
	  "img/products/cake10/cake10_3.webp"
	]
  }
  
];
