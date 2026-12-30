const photos = [
  { title: "هدوء الجبال", category: "طبيعة", price: 12, height: "tall", image: "assets/mountain.svg" },
  { title: "شروق ساحلي", category: "سفر", price: 15, height: "medium", image: "assets/coast.svg" },
  { title: "هندسة الظل", category: "تصميم", price: 18, height: "medium", image: "assets/architecture.svg" },
  { title: "أفق المدينة", category: "مدن", price: 14, height: "tall", image: "assets/city.svg" },
  { title: "غابة الضباب", category: "طبيعة", price: 16, height: "medium", image: "assets/forest.svg" },
  { title: "تفاصيل معمارية", category: "تصميم", price: 11, height: "tall", image: "assets/architecture.svg" },
  { title: "شارعٌ هادئ", category: "مدن", price: 13, height: "medium", image: "assets/city.svg" },
  { title: "رحلة البرية", category: "سفر", price: 17, height: "medium", image: "assets/desert.svg" },
  { title: "زهور الربيع", category: "طبيعة", price: 10, height: "medium", image: "assets/forest.svg" }
];

const grid = document.getElementById("galleryGrid");
const toast = document.getElementById("toast");
const modalBackdrop = document.getElementById("modalBackdrop");
let visibleCount = 6;
let activeFilter = "الكل";
let searchTerm = "";
let cart = 0;
let selectedPhoto = null;

function photoHeight(photo) {
  if (photo.height === "tall") return "520px";
  return "380px";
}

function matches(photo) {
  const filterMatch = activeFilter === "الكل" || photo.category === activeFilter;
  const query = searchTerm.trim();
  const searchMatch = !query || photo.title.includes(query) || photo.category.includes(query);
  return filterMatch && searchMatch;
}

function renderPhotos() {
  const filtered = photos.filter(matches);
  grid.innerHTML = filtered.slice(0, visibleCount).map((photo, index) => `
    <article class="photo-card" data-index="${photos.indexOf(photo)}" style="height:${photoHeight(photo)}">
      <img src="${photo.image}" alt="${photo.title}" loading="lazy" style="height:100%;object-fit:cover" />
      <div class="photo-overlay">
        <span>${photo.category} · ${photo.title}</span>
        <strong>$${photo.price}</strong>
      </div>
    </article>
  `).join("");

  if (!filtered.length) {
    grid.innerHTML = '<p style="text-align:center;padding:40px">لا توجد صور مطابقة لبحثك.</p>';
  }

  document.querySelectorAll(".photo-card").forEach(card => {
    card.addEventListener("click", () => openModal(photos[Number(card.dataset.index)]));
  });
  document.getElementById("loadMore").style.display = visibleCount >= filtered.length ? "none" : "block";
}

function openModal(photo) {
  selectedPhoto = photo;
  document.getElementById("modalImage").src = photo.image;
  document.getElementById("modalImage").alt = photo.title;
  document.getElementById("modalCategory").textContent = photo.category;
  document.getElementById("modalTitle").textContent = photo.title;
  document.getElementById("modalPrice").textContent = `$${photo.price}`;
  modalBackdrop.hidden = false;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    visibleCount = 6;
    renderPhotos();
  });
});

document.getElementById("loadMore").addEventListener("click", () => {
  visibleCount += 3;
  renderPhotos();
});

function runSearch() {
  searchTerm = document.getElementById("searchInput").value;
  activeFilter = "الكل";
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.filter === "الكل"));
  visibleCount = 9;
  renderPhotos();
  document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("searchSubmit").addEventListener("click", runSearch);
document.getElementById("searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") runSearch();
});
document.getElementById("searchButton").addEventListener("click", () => {
  document.getElementById("searchInput").focus();
  document.querySelector(".hero").scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll("[data-search]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("searchInput").value = button.dataset.search;
    runSearch();
  });
});

document.getElementById("modalClose").addEventListener("click", () => modalBackdrop.hidden = true);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) modalBackdrop.hidden = true;
});
document.getElementById("modalAdd").addEventListener("click", () => {
  cart += 1;
  document.getElementById("cartCount").textContent = cart;
  modalBackdrop.hidden = true;
  showToast(`تمت إضافة "${selectedPhoto.title}" إلى السلة`);
  openCheckout(selectedPhoto.price);
});
document.getElementById("cartButton").addEventListener("click", () => {
  showToast(cart ? `لديك ${cart} صورة في السلة` : "السلة فارغة");
});
document.getElementById("subscribeButton").addEventListener("click", () => {
  openCheckout(29);
});

const checkoutBackdrop = document.getElementById("checkoutBackdrop");
const cryptoWalletAddress = "0x89ABAA0ec2ba6B0684430a882A0954dB38fBfE41";

function openCheckout(amount) {
  document.getElementById("checkoutTotal").textContent = `$${amount}`;
  document.getElementById("walletAddress").textContent = cryptoWalletAddress;
  checkoutBackdrop.hidden = false;
}

document.getElementById("checkoutClose").addEventListener("click", () => checkoutBackdrop.hidden = true);
checkoutBackdrop.addEventListener("click", event => {
  if (event.target === checkoutBackdrop) checkoutBackdrop.hidden = true;
});
document.querySelectorAll(".crypto-option").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".crypto-option").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
  });
});
document.getElementById("checkoutConfirm").addEventListener("click", () => {
  const token = document.querySelector(".crypto-option.active").dataset.token;
  const network = document.getElementById("cryptoNetwork").value;
  showToast(`يرجى إرسال ${token} عبر شبكة ${network}`);
  checkoutBackdrop.hidden = true;
});

renderPhotos();
