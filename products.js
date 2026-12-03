// ============================================================
// products.js | DXN Bangladesh price list (Daehsan Bangladesh Pvt. Ltd.)
// ============================================================

const CONFIG = {
  // তোমার WhatsApp number: country code সহ, + বা space ছাড়া
  // উদাহরণ: 01712345678 হলে লিখবে 8801712345678
  whatsappNumber: "8801567884423",
  shopName: "Grow With CA Team",
  currency: "৳",
};

// দ্রষ্টব্য: PV/SV এখানে price list এ যেভাবে ছাপা আছে সেভাবেই বসানো হয়েছে।
// যদি DXN এ PV ১০.৭০ আকারে দেখাও (১০৭০ না), তাহলে PV ও SV সংখ্যা ১০০ দিয়ে ভাগ করতে হবে।
// image: images/ ফোল্ডারে product code দিয়ে ছবি রাখো (যেমন images/HF345.jpg)

const products = [
  { id: 1, code: "HF345", category: "Health Food", name: "DXN RG Powder 50 g", desc: "", dp: 3455, mrp: 4145, pv: 1070, sv: 1450, image: "images/HF345.jpg" },
  { id: 2, code: "HF344", category: "Health Food", name: "DXN GL Powder 80 g", desc: "", dp: 2550, mrp: 3060, pv: 770, sv: 1071, image: "images/HF344.jpg" },
  { id: 3, code: "HF235", category: "Health Food", name: "DXN Cordyceps Powder 30 g", desc: "", dp: 2730, mrp: 3275, pv: 760, sv: 1197, image: "images/HF235.jpg" },
  { id: 4, code: "HF236", category: "Health Food", name: "DXN Lion's Mane Powder 30 g", desc: "", dp: 1400, mrp: 1680, pv: 390, sv: 614, image: "images/HF236.jpg" },
  { id: 5, code: "FB098", category: "Food & Beverage", name: "DXN White Coffee Zino", desc: "", dp: 2125, mrp: 2550, pv: 290, sv: 815, image: "images/FB098.jpg" },
  { id: 6, code: "FB723", category: "Food & Beverage", name: "DXN Spirulina Cereal Premix", desc: "", dp: 1570, mrp: 1885, pv: 320, sv: 660, image: "images/FB723.jpg" },
  { id: 7, code: "FB724", category: "Food & Beverage", name: "DXN Cordyceps Cereal Premix", desc: "", dp: 1790, mrp: 2150, pv: 415, sv: 750, image: "images/FB724.jpg" },
  { id: 8, code: "FB570", category: "Food & Beverage", name: "DXN Lamonzhi", desc: "", dp: 745, mrp: 895, pv: 175, sv: 286, image: "images/FB570.jpg" },
  { id: 9, code: "FB571", category: "Food & Beverage", name: "DXN Zhi Mocha", desc: "", dp: 1260, mrp: 1510, pv: 290, sv: 482, image: "images/FB571.jpg" },
  { id: 10, code: "FB310", category: "Food & Beverage", name: "DXN Zhi Yobite 30 g", desc: "", dp: 700, mrp: 840, pv: 125, sv: 298, image: "images/FB310.jpg" },
  { id: 11, code: "FB311", category: "Food & Beverage", name: "DXN Lina Yobite 30 g", desc: "", dp: 700, mrp: 840, pv: 125, sv: 298, image: "images/FB311.jpg" },
  { id: 12, code: "FB522", category: "Food & Beverage", name: "DXN Lingzhi Black Coffee", desc: "", dp: 990, mrp: 1190, pv: 350, sv: 424, image: "images/FB522.jpg" },
  { id: 13, code: "FB523", category: "Food & Beverage", name: "DXN Lingzhi Coffee 3 in 1", desc: "", dp: 2050, mrp: 2460, pv: 475, sv: 813, image: "images/FB523.jpg" },
  { id: 14, code: "FB524", category: "Food & Beverage", name: "DXN Cordyceps Coffee", desc: "", dp: 1940, mrp: 2330, pv: 450, sv: 745, image: "images/FB524.jpg" },
  { id: 15, code: "FB525", category: "Food & Beverage", name: "DXN Cocozhi", desc: "", dp: 2245, mrp: 2695, pv: 525, sv: 857, image: "images/FB525.jpg" },
  { id: 16, code: "FB066", category: "Food & Beverage", name: "DXN Lingzhi Coffee 3 in 1 Lite", desc: "", dp: 1975, mrp: 2370, pv: 365, sv: 779, image: "images/FB066.jpg" },
  { id: 17, code: "FB127", category: "Food & Beverage", name: "DXN Eu Café", desc: "", dp: 1785, mrp: 2140, pv: 300, sv: 682, image: "images/FB127.jpg" },
  { id: 18, code: "FB128", category: "Food & Beverage", name: "DXN Vita Café", desc: "", dp: 2050, mrp: 2460, pv: 345, sv: 785, image: "images/FB128.jpg" },
  { id: 19, code: "FB458", category: "Food & Beverage", name: "DXN Reishi Gano Tea", desc: "", dp: 455, mrp: 545, pv: 90, sv: 175, image: "images/FB458.jpg" },
  { id: 20, code: "FB460", category: "Food & Beverage", name: "DXN Masala Tea", desc: "", dp: 250, mrp: 300, pv: 60, sv: 96, image: "images/FB460.jpg" },
  { id: 21, code: "FB206", category: "Food & Beverage", name: "DXN Apple Enzyme Drink", desc: "", dp: 3385, mrp: 4060, pv: 570, sv: 1289, image: "images/FB206.jpg" },
  { id: 22, code: "FB215", category: "Food & Beverage", name: "DXN Lion's Mane Coffee", desc: "", dp: 2365, mrp: 2840, pv: 390, sv: 901, image: "images/FB215.jpg" },
  { id: 23, code: "FB237", category: "Food & Beverage", name: "DXN Apple Fermented Jam", desc: "", dp: 1295, mrp: 1555, pv: 225, sv: 496, image: "images/FB237.jpg" },
  { id: 24, code: "FB250", category: "Food & Beverage", name: "DXN Lion's Mane Oocha", desc: "", dp: 2340, mrp: 2810, pv: 395, sv: 892, image: "images/FB250.jpg" },
  { id: 25, code: "FB300", category: "Food & Beverage", name: "DXN Spirudle", desc: "", dp: 1020, mrp: 1225, pv: 190, sv: 393, image: "images/FB300.jpg" },
  { id: 26, code: "FB315", category: "Food & Beverage", name: "DXN Lion's Mane Lemon Matcha", desc: "", dp: 1685, mrp: 2020, pv: 305, sv: 642, image: "images/FB315.jpg" },
  { id: 27, code: "FB318", category: "Food & Beverage", name: "DXN Oocha Noodle", desc: "", dp: 1020, mrp: 1225, pv: 175, sv: 393, image: "images/FB318.jpg" },
  { id: 28, code: "FB345", category: "Food & Beverage", name: "DXN Goji Berries", desc: "", dp: 3430, mrp: 4115, pv: 625, sv: 1150, image: "images/FB345.jpg" },
  { id: 29, code: "FB357", category: "Food & Beverage", name: "DXN Oocha Noodle (T Y F)", desc: "", dp: 1595, mrp: 1915, pv: 235, sv: 616, image: "images/FB357.jpg" },
  { id: 30, code: "PC015", category: "Personal Care", name: "DXN Talcum Powder", desc: "", dp: 1190, mrp: 1430, pv: 225, sv: 453, image: "images/PC015.jpg" },
  { id: 31, code: "PC046", category: "Personal Care", name: "DXN Ganozhi Soap", desc: "", dp: 390, mrp: 470, pv: 65, sv: 149, image: "images/PC046.jpg" },
  { id: 32, code: "PC106", category: "Personal Care", name: "DXN Aloe Vera Bathing Bar", desc: "", dp: 155, mrp: 210, pv: 35, sv: 68, image: "images/PC106.jpg" },
  { id: 33, code: "PC108", category: "Personal Care", name: "DXN Aloe Vera Bathing Bar Family Pack", desc: "", dp: 410, mrp: 560, pv: 95, sv: 182, image: "images/PC108.jpg" },
  { id: 34, code: "PC109", category: "Personal Care", name: "Neem Bathing Bar", desc: "", dp: 175, mrp: 210, pv: 35, sv: 68, image: "images/PC109.jpg" },
  { id: 35, code: "PC110", category: "Personal Care", name: "Neem Bathing Bar Family Pack", desc: "", dp: 410, mrp: 560, pv: 95, sv: 182, image: "images/PC110.jpg" },
  { id: 36, code: "PC154", category: "Personal Care", name: "DXN Shampoo 200ml", desc: "", dp: 365, mrp: 440, pv: 65, sv: 156, image: "images/PC154.jpg" },
  { id: 37, code: "PC006", category: "Personal Care", name: "DXN Ganozhi Toothpaste 150g", desc: "", dp: 835, mrp: 1000, pv: 110, sv: 318, image: "images/PC006.jpg" },
  { id: 38, code: "PC019", category: "Personal Care", name: "DXN Ganozhi Toothpaste 75g", desc: "", dp: 535, mrp: 640, pv: 70, sv: 204, image: "images/PC019.jpg" },
  { id: 39, code: "PC047", category: "Personal Care", name: "DXN Ganozhi Plus Toothpaste 150g", desc: "", dp: 700, mrp: 840, pv: 135, sv: 270, image: "images/PC047.jpg" },
  { id: 40, code: "PC063", category: "Personal Care", name: "DXN Ganozhi Plus Toothpaste 75g", desc: "", dp: 470, mrp: 565, pv: 85, sv: 180, image: "images/PC063.jpg" },
  { id: 41, code: "PC094", category: "Personal Care", name: "DXN Hair Oil 100G", desc: "", dp: 590, mrp: 710, pv: 135, sv: 228, image: "images/PC094.jpg" },
  { id: 42, code: "SC020", category: "Skin Care", name: "DXN Aloe V Cleansing Gel", desc: "", dp: 1090, mrp: 1310, pv: 145, sv: 415, image: "images/SC020.jpg" },
  { id: 43, code: "SC024", category: "Skin Care", name: "DXN Aloe V Hand & Body Lotion", desc: "", dp: 1275, mrp: 1530, pv: 180, sv: 4902, image: "images/SC024.jpg" },  // CHECK: SV price list এ ৪৯০২ ছাপা আছে, সম্ভবত ভুল
  { id: 44, code: "SC032", category: "Skin Care", name: "DXN Aloe V Facial Scrub", desc: "", dp: 1165, mrp: 1400, pv: 190, sv: 446, image: "images/SC032.jpg" },
  { id: 45, code: "SC099", category: "Skin Care", name: "DXN Papaya Facial Scrub", desc: "", dp: 235, mrp: 280, pv: 55, sv: 90, image: "images/SC099.jpg" },
  { id: 46, code: "SC100", category: "Skin Care", name: "DXN Neem Facewash", desc: "", dp: 190, mrp: 230, pv: 45, sv: 73, image: "images/SC100.jpg" },
  { id: 47, code: "SC234", category: "Skin Care", name: "DXN Hair Pack", desc: "", dp: 240, mrp: 290, pv: 45, sv: 103, image: "images/SC234.jpg" },
  { id: 48, code: "SC232", category: "Skin Care", name: "DXN Body Scrub", desc: "", dp: 450, mrp: 540, pv: 90, sv: 193, image: "images/SC232.jpg" },
  { id: 49, code: "SC233", category: "Skin Care", name: "DXN Skin Lotion 100 ml", desc: "", dp: 245, mrp: 295, pv: 35, sv: 105, image: "images/SC233.jpg" },
  { id: 50, code: "SC109", category: "Skin Care", name: "DXN Apricot Facial Scrub", desc: "", dp: 235, mrp: 280, pv: 55, sv: 90, image: "images/SC109.jpg" },
  { id: 51, code: "HP015", category: "Home Care", name: "DXN Vegi Cleen", desc: "", dp: 885, mrp: 1060, pv: 170, sv: 350, image: "images/HP015.jpg" },
];
