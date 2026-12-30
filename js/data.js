// ==========================================
// data.js：網站共用的資料
// 店名只要改這一行，整個網站都會一起換掉
// ==========================================
const SHOP_NAME = "店名待定";

// 照片都放在 images 資料夾（來源是 Pexels，可免費使用），這個函式組出圖片路徑
function photo(name) {
  return "images/" + name + ".jpg";
}

// 商品資料：用「陣列」裝很多個「物件」，每個物件是一個商品
const PRODUCTS = [
  { id: 1, name: "原味古早味蛋糕", category: "蛋糕", price: 250, desc: "每天現烤，口感像雲朵一樣鬆軟，蛋香濃郁。", photo: "sponge", badge: "招牌" },
  { id: 2, name: "起司古早味蛋糕", category: "蛋糕", price: 300, desc: "濃郁乳酪融進蛋糕體，鹹甜剛剛好。", photo: "cheese", badge: "人氣" },
  { id: 3, name: "可可古早味蛋糕", category: "蛋糕", price: 300, desc: "使用純可可粉，微苦回甘，大人小孩都愛。", photo: "choco" },
  { id: 4, name: "抹茶紅豆蛋糕", category: "蛋糕", price: 320, desc: "日本宇治抹茶搭配屏東萬丹紅豆。", photo: "matcha", badge: "季節限定" },
  { id: 5, name: "蜂蜜千層切片", category: "小點心", price: 85, desc: "龍眼蜂蜜一層層刷上，單片包裝。", photo: "honey" },
  { id: 6, name: "奶油瑪德蓮（6入）", category: "小點心", price: 180, desc: "發酵奶油製作，外酥內軟的貝殼蛋糕。", photo: "madeleine" },
  { id: 7, name: "古早味鮮奶茶", category: "飲品", price: 60, desc: "阿薩姆紅茶加上在地鮮乳，搭蛋糕最對味。", photo: "milktea" },
  { id: 8, name: "冰檸檬紅茶", category: "飲品", price: 55, desc: "現切檸檬，酸甜解膩。", photo: "lemontea" }
];

// 照片出處（放在加分頁），連結到 Pexels 的照片頁面
const CREDITS = [
  { use: "原味古早味蛋糕、首頁大圖", url: "https://www.pexels.com/photo/person-holding-chopping-board-with-sponge-cake-1359330/" },
  { use: "起司古早味蛋糕", url: "https://www.pexels.com/photo/cheesecake-on-a-plate-6199595/" },
  { use: "可可古早味蛋糕", url: "https://www.pexels.com/photo/sliced-chocolate-cake-on-ceramic-saucer-132694/" },
  { use: "抹茶紅豆蛋糕", url: "https://www.pexels.com/photo/elegant-matcha-cake-with-slices-and-utensils-30700689/" },
  { use: "蜂蜜千層切片", url: "https://www.pexels.com/photo/close-up-of-layered-honey-cake-slice-30254428/" },
  { use: "奶油瑪德蓮", url: "https://www.pexels.com/photo/close-up-shot-of-madeleines-5194490/" },
  { use: "古早味鮮奶茶", url: "https://www.pexels.com/photo/refreshing-iced-milk-tea-with-condensation-41498002/" },
  { use: "冰檸檬紅茶", url: "https://www.pexels.com/photo/refreshing-tall-glass-of-iced-tea-with-lemon-33573179/" },
  { use: "關於我們：食材", url: "https://www.pexels.com/photo/baking-ingredients-on-a-table-13112020/" },
  { use: "關於我們：烘烤", url: "https://www.pexels.com/photo/person-taking-out-cake-into-oven-8900081/" }
];
