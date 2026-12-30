// ==========================================
// main.js：每一頁都會用到的共用程式
// ==========================================

// 1. 把畫面上所有 class="shop-name" 的地方換成店名
function fillShopName() {
  document.querySelectorAll(".shop-name").forEach(function (el) {
    el.textContent = SHOP_NAME;
  });
  document.title = document.title.replace("店名待定", SHOP_NAME);
}

// 2. 手機版的漢堡選單：按一下打開，再按一下關起來
function setupMenu() {
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-links");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    const open = nav.classList.toggle("open");   // 加上或拿掉 open 這個 class
    btn.setAttribute("aria-expanded", open);
  });
}

// 3. 往下捲動時，頁首加上陰影
function setupHeaderShadow() {
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 10);
  });
}

// 4. 捲動到畫面裡才淡入（IntersectionObserver 會告訴我們元素有沒有進到畫面）
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);   // 出現過一次就不用再看
      }
    });
  }, { threshold: 0.15 });
  items.forEach(function (el) { observer.observe(el); });
}

// 5. 購物車：存在瀏覽器的 localStorage，關掉網頁再打開還會在
//    存的格式是陣列，例如 [{id:1, qty:2}, {id:5, qty:1}]
function getCart() {
  try {
    const text = localStorage.getItem("cart");   // 拿出來是文字
    return text ? JSON.parse(text) : [];         // 文字轉回陣列；沒有就給空陣列
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
  updateCartCount();
}

function addToCart(id) {
  const cart = getCart();
  const item = cart.find(function (c) { return c.id === id; });
  if (item) {
    item.qty += 1;                 // 已經在購物車：數量加 1
  } else {
    cart.push({ id: id, qty: 1 }); // 還沒有：放一筆新的
  }
  saveCart(cart);
  const p = PRODUCTS.find(function (x) { return x.id === id; });
  showToast("已將「" + p.name + "」加入購物車");
}

// 右上角購物車圖示上的數字
function updateCartCount() {
  const total = getCart().reduce(function (sum, c) { return sum + c.qty; }, 0);
  document.querySelectorAll(".cart-count").forEach(function (el) {
    el.textContent = total;
    el.hidden = total === 0;
  });
}

// 6. 小提示框：出現 2.5 秒後自動消失
function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function () { toast.classList.remove("show"); }, 2500);
}

// 7. 商品卡片的 HTML（首頁和商品頁都會用，所以寫成共用函式）
function productCard(p) {
  return `
    <article class="product">
      <div class="product-photo">
        <img src="${photo(p.photo)}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <p class="product-cat">${p.category}</p>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          <span class="price">NT$ ${p.price}</span>
          <button class="btn btn-small" onclick="addToCart(${p.id})">加入購物車</button>
        </div>
      </div>
    </article>`;
}

// 網頁載入完成後，執行共用的初始化
document.addEventListener("DOMContentLoaded", function () {
  fillShopName();
  setupMenu();
  setupHeaderShadow();
  updateCartCount();
  setupReveal();
});
