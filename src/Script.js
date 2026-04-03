const initialProducts = [
  // PHỤ KIỆN
  {
    id: 1,
    name: "Tai nghe Sony WH-CH520",
    price: 1190000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    description: "Tai nghe không dây pin lâu, thiết kế trẻ trung, phù hợp học tập và giải trí.",
    comments: []
  },
  {
    id: 2,
    name: "Sạc nhanh Anker Nano 20W",
    price: 390000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80",
    description: "Củ sạc nhỏ gọn, hỗ trợ sạc nhanh ổn định cho điện thoại và tablet.",
    comments: []
  },
  {
    id: 3,
    name: "Cáp sạc Baseus Type-C",
    price: 129000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1616578273576-8b61b1d4f5b7?auto=format&fit=crop&w=1200&q=80",
    description: "Cáp sạc bền bỉ, hỗ trợ truyền dữ liệu và sạc nhanh tiện lợi.",
    comments: []
  },
  {
    id: 4,
    name: "Pin dự phòng Xiaomi 10000mAh",
    price: 520000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1609592806787-3d9f63fe1f5d?auto=format&fit=crop&w=1200&q=80",
    description: "Dung lượng vừa đủ dùng hằng ngày, thiết kế gọn, dễ mang theo.",
    comments: []
  },
  {
    id: 5,
    name: "Loa Bluetooth JBL Go 3",
    price: 890000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1200&q=80",
    description: "Loa mini âm thanh sống động, chống nước cơ bản, phù hợp đi chơi.",
    comments: []
  },
  {
    id: 6,
    name: "Giá đỡ điện thoại Ugreen",
    price: 185000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    description: "Giá đỡ tiện lợi cho học online, xem phim và làm việc trên bàn.",
    comments: []
  },
  {
    id: 7,
    name: "Tai nghe AirPods 2",
    price: 2490000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=1200&q=80",
    description: "Tai nghe true wireless kết nối nhanh, tiện lợi cho người dùng iPhone.",
    comments: []
  },
  {
    id: 8,
    name: "USB Kingston 64GB",
    price: 179000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=1200&q=80",
    description: "USB tốc độ ổn định, phù hợp lưu tài liệu học tập và công việc.",
    comments: []
  },
  {
    id: 9,
    name: "Thẻ nhớ SanDisk 128GB",
    price: 320000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=1200&q=80",
    description: "Thẻ nhớ dung lượng lớn cho điện thoại, máy ảnh hoặc camera hành trình.",
    comments: []
  },
  {
    id: 10,
    name: "Bàn di chuột Logitech Studio",
    price: 210000,
    category: "Phụ kiện",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=80",
    description: "Bề mặt mượt, chống trượt tốt, phù hợp chuột văn phòng và gaming nhẹ.",
    comments: []
  },

  // THIẾT BỊ
  {
    id: 11,
    name: "Bàn phím cơ AKKO 3087",
    price: 1490000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1200&q=80",
    description: "Bàn phím cơ layout gọn, gõ êm và chắc tay, phù hợp học tập và làm việc.",
    comments: []
  },
  {
    id: 12,
    name: "Chuột Logitech MX Master 3S",
    price: 2390000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=80",
    description: "Chuột cao cấp cho dân văn phòng, cuộn siêu mượt và cầm nắm thoải mái.",
    comments: []
  },
  {
    id: 13,
    name: "Màn hình Dell 24 inch Full HD",
    price: 3890000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=80",
    description: "Màn hình sắc nét, phù hợp làm việc văn phòng và học online.",
    comments: []
  },
  {
    id: 14,
    name: "Webcam Logitech C920",
    price: 1890000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=80",
    description: "Webcam Full HD hình ảnh rõ nét cho họp trực tuyến và học online.",
    comments: []
  },
  {
    id: 15,
    name: "Ổ cứng SSD Samsung T7 500GB",
    price: 1790000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
    description: "SSD di động tốc độ cao, lưu trữ dữ liệu an toàn và gọn nhẹ.",
    comments: []
  },
  {
    id: 16,
    name: "Máy in Canon PIXMA G3010",
    price: 4690000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1612810809248-470f0f7f0cde?auto=format&fit=crop&w=1200&q=80",
    description: "Máy in phun màu đa năng phù hợp gia đình, sinh viên và văn phòng nhỏ.",
    comments: []
  },
  {
    id: 17,
    name: "Router TP-Link Archer AX23",
    price: 1490000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?auto=format&fit=crop&w=1200&q=80",
    description: "Router Wi-Fi 6 cho tốc độ ổn định, phù hợp gia đình và phòng làm việc.",
    comments: []
  },
  {
    id: 18,
    name: "Bộ phát Wi-Fi Mercusys Halo",
    price: 2290000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1563770660941-10a636076a8b?auto=format&fit=crop&w=1200&q=80",
    description: "Hệ thống Wi-Fi mesh phủ sóng tốt, phù hợp nhà nhiều tầng.",
    comments: []
  },
  {
    id: 19,
    name: "Tablet Samsung Galaxy Tab A9",
    price: 4490000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=80",
    description: "Máy tính bảng nhỏ gọn, tiện học tập, giải trí và đọc tài liệu.",
    comments: []
  },
  {
    id: 20,
    name: "Laptop ASUS Vivobook 15",
    price: 14990000,
    category: "Thiết bị",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
    description: "Laptop mỏng nhẹ, cấu hình ổn cho học sinh, sinh viên và dân văn phòng.",
    comments: []
  },

  // GAMING
  {
    id: 21,
    name: "Chuột Gaming Razer DeathAdder",
    price: 990000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1613141412501-9012977f1969?auto=format&fit=crop&w=1200&q=80",
    description: "Chuột gaming cảm biến tốt, form cầm thoải mái, phù hợp nhiều game thủ.",
    comments: []
  },
  {
    id: 22,
    name: "Bàn phím Gaming Corsair K55",
    price: 1390000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=1200&q=80",
    description: "Bàn phím gaming có đèn RGB nổi bật, thao tác nhanh và ổn định.",
    comments: []
  },
  {
    id: 23,
    name: "Tai nghe Gaming HyperX Cloud Stinger",
    price: 1190000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=1200&q=80",
    description: "Âm thanh rõ, đệm tai êm, phù hợp chơi game lâu và học online.",
    comments: []
  },
  {
    id: 24,
    name: "Ghế Gaming E-Dra Jupiter",
    price: 3290000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1200&q=80",
    description: "Ghế gaming thiết kế mạnh mẽ, hỗ trợ ngồi lâu thoải mái hơn.",
    comments: []
  },
  {
    id: 25,
    name: "Lót chuột RGB XXL",
    price: 450000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&w=1200&q=80",
    description: "Lót chuột kích thước lớn, có LED viền, phù hợp góc máy gaming.",
    comments: []
  },
  {
    id: 26,
    name: "Tay cầm Xbox Wireless Controller",
    price: 1490000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=1200&q=80",
    description: "Tay cầm chơi game chính hãng, kết nối ổn định với PC và console.",
    comments: []
  },
  {
    id: 27,
    name: "Màn hình Gaming LG UltraGear 27",
    price: 5990000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
    description: "Màn hình tần số quét cao, hiển thị mượt cho game FPS và MOBA.",
    comments: []
  },
  {
    id: 28,
    name: "Micro HyperX SoloCast",
    price: 1490000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    description: "Micro phù hợp stream, gọi thoại và học online với chất lượng tốt.",
    comments: []
  },
  {
    id: 29,
    name: "Case PC Gaming Xigmatek",
    price: 1190000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&w=1200&q=80",
    description: "Case kính cường lực, hỗ trợ build góc máy đẹp mắt và thoáng khí.",
    comments: []
  },
  {
    id: 30,
    name: "Quạt tản nhiệt RGB Cooler Master",
    price: 650000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
    description: "Quạt tản nhiệt RGB hỗ trợ làm mát tốt, tăng tính thẩm mỹ cho PC.",
    comments: []
  },

  // VĂN PHÒNG
  {
    id: 31,
    name: "Giá đỡ laptop Nillkin Pro",
    price: 420000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    description: "Giá đỡ chắc chắn, giúp nâng màn hình laptop lên tầm nhìn hợp lý.",
    comments: []
  },
  {
    id: 32,
    name: "Đèn bàn LED Xiaomi",
    price: 790000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    description: "Đèn bàn ánh sáng dịu, phù hợp học tập và làm việc buổi tối.",
    comments: []
  },
  {
    id: 33,
    name: "Máy tính Casio JS-120TVS",
    price: 320000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1591696331111-ef9586a5b17f?auto=format&fit=crop&w=1200&q=80",
    description: "Máy tính để bàn tiện lợi cho kế toán, văn phòng và học sinh.",
    comments: []
  },
  {
    id: 34,
    name: "Sổ tay Moleskine Classic",
    price: 280000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=1200&q=80",
    description: "Sổ tay bìa cứng sang trọng, phù hợp ghi chú công việc hằng ngày.",
    comments: []
  },
  {
    id: 35,
    name: "Bút ký Parker Jotter",
    price: 450000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1200&q=80",
    description: "Bút ký thiết kế thanh lịch, phù hợp dân văn phòng và làm quà tặng.",
    comments: []
  },
  {
    id: 36,
    name: "Máy hủy giấy Aurora AS890C",
    price: 1690000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?auto=format&fit=crop&w=1200&q=80",
    description: "Máy hủy giấy nhỏ gọn cho văn phòng cá nhân và doanh nghiệp nhỏ.",
    comments: []
  },
  {
    id: 37,
    name: "Ghế công thái học SIHOO M57",
    price: 4590000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1200&q=80",
    description: "Ghế lưới công thái học hỗ trợ ngồi làm việc lâu thoải mái hơn.",
    comments: []
  },
  {
    id: 38,
    name: "Kệ tài liệu 3 tầng",
    price: 260000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1586282023358-8905290f9d28?auto=format&fit=crop&w=1200&q=80",
    description: "Kệ tài liệu giúp bàn làm việc gọn gàng, dễ sắp xếp hồ sơ giấy tờ.",
    comments: []
  },
  {
    id: 39,
    name: "Bảng ghi chú từ tính mini",
    price: 190000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    description: "Bảng note tiện lợi cho nhắc việc, lịch làm việc và kế hoạch hằng ngày.",
    comments: []
  },
  {
    id: 40,
    name: "Hộp đựng bút đa năng",
    price: 145000,
    category: "Văn phòng",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80",
    description: "Hộp đựng bút nhỏ gọn, giúp bàn làm việc ngăn nắp và đẹp hơn.",
    comments: []
  }
];

const storageKeys = {
  products: "nova_shop_products",
  favorites: "nova_shop_favorites",
  cart: "nova_shop_cart",
  currentUser: "nova_shop_current_user",
  accounts: "nova_shop_accounts"
};

let products = JSON.parse(localStorage.getItem(storageKeys.products)) || initialProducts;
let favorites = JSON.parse(localStorage.getItem(storageKeys.favorites)) || [];
let cart = JSON.parse(localStorage.getItem(storageKeys.cart)) || [];
let currentUser = JSON.parse(localStorage.getItem(storageKeys.currentUser)) || null;
let accounts = JSON.parse(localStorage.getItem(storageKeys.accounts)) || [
  { id: 1, fullName: "Demo User", email: "demo@gmail.com", password: "123456" }
];
let selectedProductId = null;

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-btn");
const pageLinks = document.querySelectorAll("[data-page-link]");
const categoryCards = document.querySelectorAll(".category-card");

const globalSearch = document.getElementById("globalSearch");
const globalSearchResults = document.getElementById("globalSearchResults");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

const productsList = document.getElementById("productsList");
const featuredProducts = document.getElementById("featuredProducts");
const favoritesList = document.getElementById("favoritesList");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");

const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");

function saveState() {
  localStorage.setItem(storageKeys.products, JSON.stringify(products));
  localStorage.setItem(storageKeys.favorites, JSON.stringify(favorites));
  localStorage.setItem(storageKeys.cart, JSON.stringify(cart));
  localStorage.setItem(storageKeys.currentUser, JSON.stringify(currentUser));
  localStorage.setItem(storageKeys.accounts, JSON.stringify(accounts));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(value);
}

function getOldPrice(price) {
  return Math.round(price * 1.18);
}

function showPage(pageId) {
  pages.forEach(page => page.classList.remove("active"));
  navButtons.forEach(btn => btn.classList.remove("active"));

  const targetPage = document.getElementById(`${pageId}Page`);
  const targetNav = document.querySelector(`.nav-btn[data-page="${pageId}"]`);

  if (targetPage) targetPage.classList.add("active");
  if (targetNav) targetNav.classList.add("active");
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text, keyword) {
  if (!keyword) return text;
  const regex = new RegExp(`(${escapeRegExp(keyword)})`, "gi");
  return text.replace(regex, '<span class="search-highlight">$1</span>');
}

function getGlobalSearchResults(keyword) {
  const term = keyword.trim().toLowerCase();
  if (!term) return [];

  return products.filter(product =>
    product.name.toLowerCase().includes(term) ||
    product.category.toLowerCase().includes(term) ||
    product.description.toLowerCase().includes(term)
  ).slice(0, 6);
}

function renderGlobalSearchResults() {
  if (!globalSearch || !globalSearchResults) return;

  const keyword = globalSearch.value.trim();
  if (!keyword) {
    globalSearchResults.classList.add("hidden");
    globalSearchResults.innerHTML = "";
    return;
  }

  const results = getGlobalSearchResults(keyword);

  if (!results.length) {
    globalSearchResults.classList.remove("hidden");
    globalSearchResults.innerHTML = `
      <div class="global-search-empty">Không tìm thấy sản phẩm phù hợp.</div>
    `;
    return;
  }

  globalSearchResults.classList.remove("hidden");
  globalSearchResults.innerHTML = `
    ${results.map(product => `
      <div class="global-search-item" onclick="handleGlobalSearchSelect(${product.id})">
        <img src="${product.image}" alt="${product.name}">
        <div class="global-search-info">
          <h4>${highlightText(product.name, keyword)}</h4>
          <p>${highlightText(product.category, keyword)}</p>
        </div>
        <div class="global-search-price">${formatCurrency(product.price)}</div>
      </div>
    `).join("")}

    <div class="global-search-view-all" onclick="handleViewAllSearchResults()">
      Xem tất cả kết quả
    </div>
  `;
}

function handleGlobalSearchSelect(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  if (globalSearchResults) {
    globalSearchResults.classList.add("hidden");
  }

  showPage("products");
  openProductDetail(productId);
}

function handleViewAllSearchResults() {
  if (!globalSearch) return;

  if (searchInput) {
    searchInput.value = globalSearch.value;
  }

  if (globalSearchResults) {
    globalSearchResults.classList.add("hidden");
  }

  showPage("products");
  renderProducts();
}

if (globalSearch) {
  globalSearch.addEventListener("input", renderGlobalSearchResults);

  globalSearch.addEventListener("focus", () => {
    if (globalSearch.value.trim()) {
      renderGlobalSearchResults();
    }
  });
}

document.addEventListener("click", (event) => {
  const box = document.querySelector(".global-search-box");
  if (!box || !globalSearchResults) return;

  if (!box.contains(event.target)) {
    globalSearchResults.classList.add("hidden");
  }
});


function updateHeader() {
  const favoriteCount = favorites.length;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const favoriteCountEl = document.getElementById("favoriteCount");
  const cartCountEl = document.getElementById("cartCount");
  const favoriteBadgeEl = document.getElementById("favoriteBadge");
  const cartBadgeEl = document.getElementById("cartBadge");

  if (favoriteCountEl) favoriteCountEl.textContent = favoriteCount;
  if (cartCountEl) cartCountEl.textContent = cartCount;
  if (favoriteBadgeEl) favoriteBadgeEl.textContent = favoriteCount;
  if (cartBadgeEl) cartBadgeEl.textContent = cartCount;
}

function renderCategoryFilter() {
  if (!categoryFilter) return;

  const categories = [...new Set(products.map(item => item.category))];
  categoryFilter.innerHTML = `
    <option value="all">Tất cả danh mục</option>
    ${categories.map(category => `<option value="${category}">${category}</option>`).join("")}
  `;
}

function getFilteredProducts() {
  let filtered = [...products];

  const keyword = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const category = categoryFilter ? categoryFilter.value : "all";
  const sort = sortFilter ? sortFilter.value : "default";

  if (keyword) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword) ||
      product.description.toLowerCase().includes(keyword)
    );
  }

  if (category !== "all") {
    filtered = filtered.filter(product => product.category === category);
  }

  if (sort === "priceAsc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "priceDesc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "nameAsc") filtered.sort((a, b) => a.name.localeCompare(b.name, "vi"));

  return filtered;
}


function createProductCard(product) {
  const isFavorite = favorites.includes(product.id);

  return `
    <div class="product-card">
      <div class="product-thumb-wrap">
        <img class="product-thumb" src="${product.image}" alt="${product.name}">
        <span class="product-badge">-18%</span>
        <button class="favorite-btn" onclick="toggleFavorite(${product.id})">
          ${isFavorite ? "❤️" : "🤍"}
        </button>
      </div>
      <div class="product-info">
        <span class="category-badge">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-price-row">
          <p class="product-price">${formatCurrency(product.price)}</p>
          <span class="old-price">${formatCurrency(getOldPrice(product.price))}</span>
        </div>
        <p class="product-desc">${product.description}</p>
        <div class="product-actions">
          <button class="outline-btn" onclick="openProductDetail(${product.id})">Chi tiết</button>
          <button class="primary-btn" onclick="addToCart(${product.id})">Thêm giỏ</button>
        </div>
        <button class="delete-btn" onclick="deleteProduct(${product.id})">Xóa sản phẩm</button>
      </div>
    </div>
  `;
}

function renderProducts() {
  if (!productsList) return;

  const filtered = getFilteredProducts();

  if (!filtered.length) {
    productsList.innerHTML = `<p class="empty-text">Không tìm thấy sản phẩm phù hợp.</p>`;
    return;
  }

  productsList.innerHTML = filtered.map(createProductCard).join("");
}

function renderFeaturedProducts() {
  if (!featuredProducts) return;

  const categories = [...new Set(products.map(product => product.category))];
  const featured = categories
    .map(category => products.find(product => product.category === category))
    .filter(Boolean);

  if (!featured.length) {
    featuredProducts.innerHTML = `<p class="empty-text">Chưa có sản phẩm nổi bật.</p>`;
    return;
  }

  featuredProducts.innerHTML = featured.map(createProductCard).join("");
}

function renderFavorites() {
  if (!favoritesList) return;

  const favoriteProducts = products.filter(product => favorites.includes(product.id));

  if (!favoriteProducts.length) {
    favoritesList.innerHTML = `<p class="empty-text">Chưa có sản phẩm yêu thích.</p>`;
    return;
  }

  favoritesList.innerHTML = favoriteProducts.map(product => `
    <div class="favorite-item">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <strong>${product.name}</strong>
        <p>${formatCurrency(product.price)}</p>
      </div>
    </div>
  `).join("");
}

function renderCart() {
  if (!cartList || !cartTotal) return;

  if (!cart.length) {
    cartList.innerHTML = `<p class="empty-text">Giỏ hàng đang trống.</p>`;
    cartTotal.textContent = formatCurrency(0);
    return;
  }

  let total = 0;

  cartList.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return "";

    const itemTotal = product.price * item.quantity;
    total += itemTotal;

    return `
      <div class="cart-item">
        <strong>${product.name}</strong>
        <p>${formatCurrency(product.price)}</p>
        <p class="meta-text">Tạm tính: ${formatCurrency(itemTotal)}</p>
        <div class="cart-qty">
          <button class="outline-btn" onclick="updateCartQuantity(${item.productId}, -1)">-</button>
          <button class="outline-btn">${item.quantity}</button>
          <button class="outline-btn" onclick="updateCartQuantity(${item.productId}, 1)">+</button>
        </div>
      </div>
    `;
  }).join("");

  cartTotal.textContent = formatCurrency(total);
}

function renderAccount() {
  const authSection = document.getElementById("authSection");
  const profileSection = document.getElementById("profileSection");
  const profileName = document.getElementById("profileName");
  const profileEmail = document.getElementById("profileEmail");

  if (!authSection || !profileSection) return;

  if (currentUser) {
    authSection.classList.add("hidden");
    profileSection.classList.remove("hidden");
    if (profileName) profileName.textContent = currentUser.fullName;
    if (profileEmail) profileEmail.textContent = currentUser.email;
  } else {
    authSection.classList.remove("hidden");
    profileSection.classList.add("hidden");
  }
}

function renderAll() {
  saveState();
  updateHeader();
  renderCategoryFilter();
  renderProducts();
  renderFeaturedProducts();
  renderFavorites();
  renderCart();
  renderAccount();
}

function requireLogin(message) {
  if (!currentUser) {
    alert(message);
    showPage("account");
    return false;
  }
  return true;
}

function toggleFavorite(id) {
  if (!requireLogin("Vui lòng đăng nhập để thêm yêu thích.")) return;

  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  renderAll();
}

function addToCart(id) {
  if (!requireLogin("Vui lòng đăng nhập để thêm vào giỏ hàng.")) return;

  const existing = cart.find(item => item.productId === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId: id, quantity: 1 });
  }

  renderAll();
}

function updateCartQuantity(productId, delta) {
  cart = cart
    .map(item =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter(item => item.quantity > 0);

  renderAll();
}

function deleteProduct(id) {
  products = products.filter(product => product.id !== id);
  favorites = favorites.filter(item => item !== id);
  cart = cart.filter(item => item.productId !== id);

  if (selectedProductId === id) closeModal();

  renderAll();
}

function openProductDetail(id) {
  selectedProductId = id;
  const product = products.find(item => item.id === id);
  if (!product || !modal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-layout">
      <img class="modal-image" src="${product.image}" alt="${product.name}">
      <div>
        <span class="category-badge">${product.category}</span>
        <h2 class="modal-title">${product.name}</h2>
        <p class="modal-price">${formatCurrency(product.price)}</p>
        <p class="meta-text">${product.description}</p>
        <div class="modal-actions">
          <button class="primary-btn" onclick="addToCart(${product.id})">Thêm giỏ hàng</button>
          <button class="outline-btn" onclick="toggleFavorite(${product.id})">
            ${favorites.includes(product.id) ? "Bỏ yêu thích" : "Thêm yêu thích"}
          </button>
        </div>
      </div>
    </div>

    <div class="comments-box">
      <h3>Bình luận sản phẩm</h3>
      <div class="comment-list">
        ${
          product.comments.length
            ? product.comments.map(comment => `
                <div class="comment-item">
                  <strong>${comment.user}</strong>
                  <p>${comment.content}</p>
                </div>
              `).join("")
            : `<p class="empty-text">Chưa có bình luận nào.</p>`
        }
      </div>
      <div class="comment-form">
        <input type="text" id="commentInput" placeholder="Nhập bình luận...">
        <button class="primary-btn" onclick="addComment()">Gửi</button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
}

function closeModal() {
  if (modal) modal.classList.add("hidden");
}

function addComment() {
  if (!requireLogin("Vui lòng đăng nhập để bình luận.")) return;

  const input = document.getElementById("commentInput");
  const content = input ? input.value.trim() : "";

  if (!content) return;

  products = products.map(product => {
    if (product.id === selectedProductId) {
      return {
        ...product,
        comments: [
          ...product.comments,
          {
            id: Date.now(),
            user: currentUser.fullName,
            content
          }
        ]
      };
    }
    return product;
  });

  renderAll();
  openProductDetail(selectedProductId);
}

function login() {
  const emailEl = document.getElementById("loginEmail");
  const passEl = document.getElementById("loginPassword");
  const email = emailEl ? emailEl.value.trim() : "";
  const password = passEl ? passEl.value.trim() : "";

  const found = accounts.find(acc => acc.email === email && acc.password === password);

  if (!found) {
    alert("Sai email hoặc mật khẩu.");
    return;
  }

  currentUser = found;
  if (emailEl) emailEl.value = "";
  if (passEl) passEl.value = "";
  renderAll();
}

function register() {
  const nameEl = document.getElementById("registerName");
  const emailEl = document.getElementById("registerEmail");
  const passEl = document.getElementById("registerPassword");

  const fullName = nameEl ? nameEl.value.trim() : "";
  const email = emailEl ? emailEl.value.trim() : "";
  const password = passEl ? passEl.value.trim() : "";

  if (!fullName || !email || !password) {
    alert("Vui lòng nhập đầy đủ thông tin đăng ký.");
    return;
  }

  if (accounts.some(acc => acc.email === email)) {
    alert("Email đã tồn tại.");
    return;
  }

  const newUser = {
    id: Date.now(),
    fullName,
    email,
    password
  };

  accounts.push(newUser);
  currentUser = newUser;

  if (nameEl) nameEl.value = "";
  if (emailEl) emailEl.value = "";
  if (passEl) passEl.value = "";

  renderAll();
}

function logout() {
  currentUser = null;
  renderAll();
}

navButtons.forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.page));
});

pageLinks.forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.pageLink));
});

categoryCards.forEach(card => {
  card.addEventListener("click", () => {
    showPage("products");
    if (categoryFilter) categoryFilter.value = card.dataset.category;
    renderProducts();
  });
});

const logo = document.querySelector(".logo");
if (logo) {
  logo.addEventListener("click", () => showPage("home"));
}

if (globalSearch) {
  globalSearch.addEventListener("input", () => {
    renderProducts();
    renderFeaturedProducts();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", renderProducts);
}

if (sortFilter) {
  sortFilter.addEventListener("change", renderProducts);
}

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const logoutBtn = document.getElementById("logoutBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalOverlay = document.getElementById("closeModalOverlay");

if (loginBtn) loginBtn.addEventListener("click", login);
if (registerBtn) registerBtn.addEventListener("click", register);
if (logoutBtn) logoutBtn.addEventListener("click", logout);
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (closeModalOverlay) closeModalOverlay.addEventListener("click", closeModal);

document.querySelectorAll(".tab-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));

    button.classList.add("active");
    const tab = document.getElementById(`${button.dataset.tab}Tab`);
    if (tab) tab.classList.add("active");
  });
});

let currentSlide = 0;
const slides = document.querySelectorAll(".banner-slide");

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  if (slides[index]) slides[index].classList.add("active");
}

function nextSlide() {
  if (!slides.length) return;
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  if (!slides.length) return;
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

const nextBtn = document.getElementById("nextSlide");
const prevBtn = document.getElementById("prevSlide");

if (nextBtn) nextBtn.addEventListener("click", nextSlide);
if (prevBtn) prevBtn.addEventListener("click", prevSlide);

if (slides.length) {
  setInterval(nextSlide, 4500);
}


window.toggleFavorite = toggleFavorite;
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.deleteProduct = deleteProduct;
window.openProductDetail = openProductDetail;
window.addComment = addComment;
window.handleGlobalSearchSelect = handleGlobalSearchSelect;
window.handleViewAllSearchResults = handleViewAllSearchResults;
renderAll();