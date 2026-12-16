
// ============================================================
// products.js | DXN Bangladesh Price List
// Sorted by DP: Low Price to High Price
// ============================================================

const CONFIG = {
  whatsappNumber: "8801567884423",
  shopName: "Grow With CA Team",
  currency: "৳",
  deliveryAreas: [
    { id: "dhaka", label: "ঢাকার মধ্যে", charge: 70 },
    { id: "outside-dhaka", label: "ঢাকার বাইরে", charge: 120 },
  ],
};

const products = [
  { id: 32, code: "PC106", category: "Personal Care", name: "DXN Aloe Vera Bathing Bar", desc: "", dp: 155, mrp: 210, pv: 35, sv: 68, image: "images/PC106.jpg" },
  { id: 34, code: "PC109", category: "Personal Care", name: "Neem Bathing Bar", desc: "", dp: 175, mrp: 210, pv: 35, sv: 68, image: "images/PC109.jpg" },
  { id: 46, code: "SC100", category: "Skin Care", name: "DXN Neem Facewash", desc: "", dp: 190, mrp: 230, pv: 45, sv: 73, image: "images/SC100.jpg" },
  { id: 45, code: "SC099", category: "Skin Care", name: "DXN Papaya Facial Scrub", desc: "", dp: 235, mrp: 280, pv: 55, sv: 90, image: "images/SC099.jpg" },
  { id: 50, code: "SC109", category: "Skin Care", name: "DXN Apricot Facial Scrub", desc: "", dp: 235, mrp: 280, pv: 55, sv: 90, image: "images/SC109.jpg" },
  { id: 47, code: "SC234", category: "Skin Care", name: "DXN Hair Pack", desc: "", dp: 240, mrp: 290, pv: 45, sv: 103, image: "images/SC234.jpg" },
  { id: 49, code: "SC233", category: "Skin Care", name: "DXN Skin Lotion 100 ml", desc: "", dp: 245, mrp: 295, pv: 35, sv: 105, image: "images/SC233.jpg" },
  { id: 20, code: "FB460", category: "Food & Beverage", name: "DXN Masala Tea", desc: "", dp: 250, mrp: 300, pv: 60, sv: 96, image: "images/FB460.jpg" },
  { id: 10, code: "FB310", category: "Food & Beverage", name: "DXN Zhi Yobite 30 g", desc: "", dp: 700, mrp: 840, pv: 125, sv: 298, image: "images/FB310.jpg" },
  { id: 11, code: "FB311", category: "Food & Beverage", name: "DXN Lina Yobite 30 g", desc: "", dp: 700, mrp: 840, pv: 125, sv: 298, image: "images/FB311.jpg" },
  { id: 8, code: "FB570", category: "Food & Beverage", name: "DXN Lamonzhi", desc: "", dp: 745, mrp: 895, pv: 175, sv: 286, image: "images/FB570.jpg" },
  { id: 31, code: "PC046", category: "Personal Care", name: "DXN Ganozhi Soap", desc: "", dp: 390, mrp: 470, pv: 65, sv: 149, image: "images/PC046.jpg" },
  { id: 19, code: "FB458", category: "Food & Beverage", name: "DXN Reishi Gano Tea", desc: "", dp: 455, mrp: 545, pv: 90, sv: 175, image: "images/FB458.jpg" },
  { id: 48, code: "SC232", category: "Skin Care", name: "DXN Body Scrub", desc: "", dp: 450, mrp: 540, pv: 90, sv: 193, image: "images/SC232.jpg" },
  { id: 38, code: "PC019", category: "Personal Care", name: "DXN Ganozhi Toothpaste 75g", desc: "", dp: 535, mrp: 640, pv: 70, sv: 204, image: "images/PC019.jpg" },
  { id: 41, code: "PC094", category: "Personal Care", name: "DXN Hair Oil 100G", desc: "", dp: 590, mrp: 710, pv: 135, sv: 228, image: "images/PC094.jpg" },
  { id: 39, code: "PC047", category: "Personal Care", name: "DXN Ganozhi Plus Toothpaste 150g", desc: "", dp: 700, mrp: 840, pv: 135, sv: 270, image: "images/PC047.jpg" },
  { id: 40, code: "PC063", category: "Personal Care", name: "DXN Ganozhi Plus Toothpaste 75g", desc: "", dp: 470, mrp: 565, pv: 85, sv: 180, image: "images/PC063.jpg" },
  { id: 30, code: "PC015", category: "Personal Care", name: "DXN Talcum Powder", desc: "", dp: 1190, mrp: 1430, pv: 225, sv: 453, image: "images/PC015.jpg" },
  { id: 37, code: "PC006", category: "Personal Care", name: "DXN Ganozhi Toothpaste 150g", desc: "", dp: 835, mrp: 1000, pv: 110, sv: 318, image: "images/PC006.jpg" },
  { id: 86, code: "PC0007", category: "Personal Care", name: "DXN Shampoo", desc: "", dp: 365, mrp: 440, pv: 65, sv: 156, image: "images/PC0007.jpg" },
  
  { id: 51, code: "HP015", category: "Home Care", name: "DXN Vegi Cleen", desc: "", dp: 885, mrp: 1060, pv: 170, sv: 350, image: "images/HP015.jpg" },
  { id: 12, code: "FB522", category: "Food & Beverage", name: "DXN Lingzhi Black Coffee", desc: "", dp: 990, mrp: 1190, pv: 350, sv: 424, image: "images/FB522.jpg" },
  { id: 25, code: "FB300", category: "Food & Beverage", name: "DXN Spirudle", desc: "", dp: 1020, mrp: 1225, pv: 190, sv: 393, image: "images/FB300.jpg" },
  { id: 27, code: "FB318", category: "Food & Beverage", name: "DXN Oocha Noodle", desc: "", dp: 1020, mrp: 1225, pv: 175, sv: 393, image: "images/FB318.jpg" },
  { id: 42, code: "SC020", category: "Skin Care", name: "DXN Aloe V Cleansing Gel", desc: "", dp: 1090, mrp: 1310, pv: 145, sv: 415, image: "images/SC020.jpg" },
  { id: 44, code: "SC032", category: "Skin Care", name: "DXN Aloe V Facial Scrub", desc: "", dp: 1165, mrp: 1400, pv: 190, sv: 446, image: "images/SC032.jpg" },
  { id: 43, code: "SC024", category: "Skin Care", name: "DXN Aloe V Hand & Body Lotion", desc: "", dp: 1275, mrp: 1530, pv: 180, sv: 4902, image: "images/SC024.jpg" },
  { id: 23, code: "FB237", category: "Food & Beverage", name: "DXN Apple Fermented Jam", desc: "", dp: 1295, mrp: 1555, pv: 225, sv: 496, image: "images/FB237.jpg" },
  { id: 4, code: "HF236", category: "Health Food", name: "DXN Lion's Mane Powder 30 g", desc: "", dp: 1400, mrp: 1680, pv: 390, sv: 614, image: "images/HF236.jpg" },
  { id: 6, code: "FB723", category: "Food & Beverage", name: "DXN Spirulina Cereal Premix", desc: "", dp: 1570, mrp: 1885, pv: 320, sv: 660, image: "images/FB723.jpg" },
  { id: 29, code: "FB357", category: "Food & Beverage", name: "DXN Oocha Noodle (T Y F)", desc: "", dp: 1595, mrp: 1915, pv: 235, sv: 616, image: "images/FB357.jpg" },
  { id: 26, code: "FB315", category: "Food & Beverage", name: "DXN Lion's Mane Lemon Matcha", desc: "", dp: 1685, mrp: 2020, pv: 305, sv: 642, image: "images/FB315.jpg" },
  { id: 7, code: "FB724", category: "Food & Beverage", name: "DXN Cordyceps Cereal Premix", desc: "", dp: 1790, mrp: 2150, pv: 415, sv: 750, image: "images/FB724.jpg" },
  { id: 17, code: "FB127", category: "Food & Beverage", name: "DXN Eu Café", desc: "", dp: 1785, mrp: 2140, pv: 300, sv: 682, image: "images/FB127.jpg" },
  { id: 16, code: "FB066", category: "Food & Beverage", name: "DXN Lingzhi Coffee 3 in 1 Lite", desc: "", dp: 1975, mrp: 2370, pv: 365, sv: 779, image: "images/FB066.jpg" },
  { id: 18, code: "FB128", category: "Food & Beverage", name: "DXN Vita Café", desc: "", dp: 2050, mrp: 2460, pv: 345, sv: 785, image: "images/FB128.jpg" },
  { id: 13, code: "FB523", category: "Food & Beverage", name: "DXN Lingzhi Coffee 3 in 1", desc: "", dp: 2050, mrp: 2460, pv: 475, sv: 813, image: "images/FB523.jpg" },
  { id: 5, code: "FB098", category: "Food & Beverage", name: "DXN White Coffee Zino", desc: "", dp: 2125, mrp: 2550, pv: 290, sv: 815, image: "images/FB098.jpg" },
  { id: 15, code: "FB525", category: "Food & Beverage", name: "DXN Cocozhi", desc: "", dp: 2245, mrp: 2695, pv: 525, sv: 857, image: "images/FB525.jpg" },
  { id: 24, code: "FB250", category: "Food & Beverage", name: "DXN Lion's Mane Oocha", desc: "", dp: 2340, mrp: 2810, pv: 395, sv: 892, image: "images/FB250.jpg" },
  { id: 22, code: "FB215", category: "Food & Beverage", name: "DXN Lion's Mane Coffee", desc: "", dp: 2365, mrp: 2840, pv: 390, sv: 901, image: "images/FB215.jpg" },
  { id: 14, code: "FB524", category: "Food & Beverage", name: "DXN Cordyceps Coffee", desc: "", dp: 1940, mrp: 2330, pv: 450, sv: 745, image: "images/FB524.jpg" },
  { id: 2, code: "HF344", category: "Health Food", name: "DXN GL Powder 80 g", desc: "", dp: 2550, mrp: 3060, pv: 770, sv: 1071, image: "images/HF344.jpg" },
  { id: 3, code: "HF235", category: "Health Food", name: "DXN Cordyceps Powder 30 g", desc: "", dp: 2730, mrp: 3275, pv: 760, sv: 1197, image: "images/HF235.jpg" },
  { id: 28, code: "FB345", category: "Food & Beverage", name: "DXN Goji Berries", desc: "", dp: 3430, mrp: 4115, pv: 625, sv: 1150, image: "images/FB345.jpg" },
  { id: 1, code: "HF345", category: "Health Food", name: "DXN RG Powder 50 g", desc: "", dp: 3455, mrp: 4145, pv: 1070, sv: 1450, image: "images/HF345.jpg" },

  // HEALTH FOOD
  { id: 53, code: "HF093", category: "Health Food", name: "DXN Reishilium Powder 70g", desc: "", dp: 8000, mrp: 12096, pv: 1196, sv: 182.5, image: "images/HF093.jpg" },
  { id: 54, code: "HF031", category: "Health Food", name: "DXN Spirulina Tablet 120's", desc: "", dp: 2300, mrp: 3264, pv: 260, sv: 42, image: "images/HF031.jpg" },
  { id: 55, code: "HF038", category: "Health Food", name: "DXN Spirulina Tablet 500's", desc: "", dp: 8200, mrp: 11680, pv: 975, sv: 154.6, image: "images/HF038.jpg" },
  { id: 57, code: "HF104", category: "Health Food", name: "DXN Mengkudu Capsule 90's", desc: "", dp: 2700, mrp: 4000, pv: 403, sv: 53.7, image: "images/HF104.jpg" },

  // FOOD & BEVERAGE
  { id: 58, code: "FB007", category: "Food & Beverage", name: "DXN Morinzhi", desc: "", dp: 2200, mrp: 2600, pv: 208, sv: 32.8, image: "images/FB007.jpg" },

  // PERSONAL CARE
  { id: 60, code: "PC007", category: "Personal Care", name: "DXN Gano Massage Oil", desc: "", dp: 1175, mrp: 1410, pv: 136.5, sv: 23, image: "images/PC007.png" },
  { id: 62, code: "PC036", category: "Personal Care", name: "DXN Ganozhi Soap (Malaysian)", desc: "", dp: 420.4, mrp: 585.6, pv: 65, sv: 8, image: "images/PC046.jpg" },
  { id: 63, code: "PC004", category: "Personal Care", name: "DXN Ganozhi Shampoo", desc: "", dp: 1350, mrp: 1945.6, pv: 156, sv: 29, image: "images/PC004.jpg" },
  { id: 72, code: "PC014", category: "Personal Care", name: "DXN Tea Tree Cream", desc: "", dp: 750, mrp: 950, pv: 65, sv: 12.2, image: "images/PC014.jpg" },

  // BEAUTY & SKIN CARE
  { id: 73, code: "SC014", category: "Skin Care", name: "DXN Ganozhi Lipstick", desc: "", dp: 1750, mrp: 2659.2, pv: 145.6, sv: 28.1, image: "images/SC014.jpg" },
  { id: 78, code: "SC009", category: "Skin Care", name: "DXN Ganozhi Toner", desc: "", dp: 4800, mrp: 7200, pv: 429, sv: 82.2, image: "images/SC009.jpg" },
  { id: 79, code: "SC010", category: "Skin Care", name: "DXN Ganozhi Moisturizing Micro Emulsion", desc: "", dp: 7000, mrp: 10528, pv: 650, sv: 122.7, image: "images/SC010.jpg" },
  { id: 81, code: "SC020", category: "Skin Care", name: "DXN Aloe V Cleansing Gel", desc: "", dp: 825.6, mrp: 1238.4, pv: 54.6, sv: 12.3, image: "images/SC020.jpg" },
  { id: 84, code: "SC023", category: "Skin Care", name: "DXN Aloe V Nutricare Cream", desc: "", dp: 1174.4, mrp: 1763.2, pv: 92.3, sv: 17.7, image: "images/SC023.jpg" },
  { id: 85, code: "SC026", category: "Skin Care", name: "DXN Ganozhi E Deep Cleansing Cream", desc: "", dp: 3800, mrp: 5760, pv: 384.8, sv: 69.5, image: "images/SC026.jpg" },



];

// Sort products by DP: Low to High
products.sort((a, b) => a.dp - b.dp);

// Optional: High to Low
// products.sort((a, b) => b.dp - a.dp);
