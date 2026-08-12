// ==========================================
// js/main.js 【第 1 段 - 初始化與選單彈出邏輯】
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  initDropdownIcons(); // 渲染頂部高清彩寶 SVG 按鈕
  initLanguage();      
  initTheme();         
  initSocialsAndAbout(); // 渲染品牌故事與修復後的社群 Icon
  
  document.addEventListener("click", (e) => {
    if (!e.target.closest('.icon-menu-wrapper')) {
      document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
    }
  });

  if (document.getElementById("product-grid")) {
    renderIndexComponents();
    renderIndexProducts();
  }
  if (document.getElementById("product-detail-container")) {
    renderDetailPage();
  }
});

function toggleDropdown(id, event) {
  event.stopPropagation();
  const targetMenu = document.getElementById(id);
  const isOpen = targetMenu.classList.contains('open');
  document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
  if (!isOpen) {
    targetMenu.classList.add('open');
  }
}

// ==========================================
// js/main.js 【第 2 段 - 頂部高質感漸層寶石 Icon 與語系】
// ==========================================

function initDropdownIcons() {
  const langBtn = document.getElementById("btn-svg-lang");
  const themeBtn = document.getElementById("btn-svg-theme");
  
  if (langBtn) {
    langBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="24" height="24">
        <defs>
          <linearGradient id="globeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#3A86FF" />
            <stop offset="100%" stop-color="#004B93" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill="url(#globeGrad)" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10zm-9 10h18M5.5 6.5h13M5.5 17.5h13" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    `;
  }
  if (themeBtn) {
    themeBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="24" height="24">
        <defs>
          <linearGradient id="paletteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF007A" />
            <stop offset="50%" stop-color="#FF6B00" />
            <stop offset="100%" stop-color="#FFD600" />
          </linearGradient>
        </defs>
        <path fill="url(#paletteGrad)" d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.21-.64-1.67-.08-.1-.13-.21-.13-.33 0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"/>
        <circle cx="6.5" cy="9.5" r="1.5" fill="#FFF"/>
        <circle cx="9.5" cy="5.5" r="1.5" fill="#FFF"/>
        <circle cx="14.5" cy="5.5" r="1.5" fill="#FFF"/>
        <circle cx="17.5" cy="9.5" r="1.5" fill="#FFF"/>
      </svg>
    `;
  }
}

let currentLang = localStorage.getItem("site_lang") || siteConfig.default_lang;

function initLanguage() {
  const btnZh = document.getElementById("btn-lang-zh");
  const btnEn = document.getElementById("btn-lang-en");
  const btnMs = document.getElementById("btn-lang-ms");
  if (btnZh) btnZh.style.display = siteConfig.enable_zh ? "block" : "none";
  if (btnEn) btnEn.style.display = siteConfig.enable_en ? "block" : "none";
  if (btnMs) btnMs.style.display = siteConfig.enable_ms ? "block" : "none";
  updateLanguageUI();
}

function switchLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("site_lang", lang);
  updateLanguageUI();
  if (document.getElementById("product-grid")) {
    renderIndexComponents();
    renderIndexProducts();
  }
  if (document.getElementById("product-detail-container")) renderDetailPage();
  initSocialsAndAbout(); 
  document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
}

function updateLanguageUI() {
  document.querySelectorAll("[data-i18n-zh]").forEach(el => {
    el.textContent = el.getAttribute(`data-i18n-${currentLang}`);
  });
}

function initTheme() {
  const savedTheme = localStorage.getItem("site_theme") || "warm";
  setTheme(savedTheme);
}

function setTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem("site_theme", themeName);
}

// ==========================================
// js/main.js 【第 3 段 - 核心圖片修正與數據渲染】
// ==========================================

function initSocialsAndAbout() {
  const brandLogo = document.getElementById("brand-logo");
  if (brandLogo) brandLogo.textContent = siteConfig.shop_name;

  const storyText = document.getElementById("about-story-text");
  if (storyText) storyText.textContent = siteConfig.about_story[currentLang];

  const socialContainer = document.getElementById("social-links-bottom");
  if (!socialContainer) return;
  socialContainer.innerHTML = "";
  
  const svgIcons = {
    instagram: `<svg viewBox="0 0 24 24"><path fill="#FFF" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24"><path fill="#FFF" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24"><path fill="#FFF" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.05 1.62 4.2 1.23 1.33 2.97 2.09 4.75 2.26v3.91c-1.52-.05-3.01-.52-4.31-1.32-.4-.25-.78-.54-1.13-.86-.02 2.33-.01 4.65-.01 6.98 0 1.95-.51 3.92-1.64 5.51-1.42 2.05-3.83 3.32-6.32 3.31-2.97.02-5.85-1.73-7.01-4.47-1.37-3.13-.51-7.14 2.13-9.31 1.73-1.45 4.07-2.01 6.29-1.51v4.03c-1.07-.34-2.28-.15-3.19.54-.95.7-1.4 1.92-1.18 3.1.2 1.21 1.21 2.17 2.43 2.26 1.48.16 2.94-.78 3.31-2.22.1-.42.14-.86.13-1.29L12.51.02z"/></svg>`,
    xiaohongshu: `<svg viewBox="0 0 24 24"><path fill="#FFF" d="M18.17 3.5H5.83A2.33 2.33 0 0 0 3.5 5.83v12.34A2.33 2.33 0 0 0 5.83 20.5h12.34a2.33 2.33 0 0 0 2.33-2.33V5.83A2.33 2.33 0 0 0 18.17 3.5zm-5.04 12.87c-1.39 0-2.47-.36-2.47-1.63V11.2c0-1.04.81-1.42 1.83-1.42s1.83.38 1.83 1.42v3.54c0 1.27-1.08 1.63-2.47 1.63zm3.92-5.74c-.46-.38-.97-.56-1.59-.56a2.24 2.24 0 0 0-1.67 .75V8.19c0-.52-.35-.82-.87-.82s-.87.3-.87.82v7.1c0 .52.35.82.87.82s.87-.3.87-.82v-.65a2.22 2.22 0 0 0 1.67.73c.62 0 1.13-.18 1.59-.56.63-.53.97-1.38.97-2.37s-.34-1.84-.97-2.37z"/></svg>`,
    threads: `<svg viewBox="0 0 24 24"><path fill="#FFF" d="M15.42 11.23c-.15-2.03-1.23-3.14-2.91-3.14-1.74 0-3.03 1.23-3.03 3.3 0 2.05 1.27 3.25 3.01 3.25 1.37 0 2.32-.69 2.66-1.68h1.86c-.45 1.95-1.99 3.32-4.52 3.32-2.94 0-4.88-2.01-4.88-4.89s1.95-4.94 4.9-4.94c2.61 0 4.41 1.62 4.7 4.23h-1.78zm-2.9.23c0-.9-.45-1.46-1.13-1.46-.7 0-1.13.56-1.13 1.46 0 .89.43 1.46 1.13 1.46.68 0 1.13-.57 1.13-1.46zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24"><path fill="#FFF" d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`
  };

  Object.keys(siteConfig.socials).forEach(key => {
    const item = siteConfig.socials[key];
    if (item.enable && svgIcons[key]) {
      const btn = document.createElement("a");
      btn.href = item.url;
      btn.target = "_blank";
      btn.className = `social-circle-btn btn-${key}`;
      btn.innerHTML = svgIcons[key]; 
      socialContainer.appendChild(btn);
    }
  });
}

function renderIndexComponents() {
  const announceSec = document.getElementById("announcement-section");
  if (announceSec) {
    if (siteConfig.enable_announcement) {
      announceSec.style.display = "block";
      document.getElementById("announcement-text").textContent = siteConfig.announcement[currentLang];
    } else {
      announceSec.style.display = "none";
    }
  }

  const reviewSec = document.getElementById("reviews-section");
  if (reviewSec) {
    if (siteConfig.enable_reviews) {
      reviewSec.style.display = "block";
      const listContainer = document.getElementById("reviews-list");
      listContainer.innerHTML = "";
      
      siteConfig.reviews.forEach(rev => {
        const item = document.createElement("div");
        item.className = "review-item";
        item.innerHTML = `
          <strong>${rev.name}</strong>
          <p>"${rev[`text_${currentLang}`]}"</p>
        `;
        listContainer.appendChild(item);
      });
    } else {
      reviewSec.style.display = "none";
    }
  }
}

// 首頁產品網格：【修正】強制預設只讀取第 1 張照片 product.images[0]
function renderIndexProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = "";
  
  cakeProducts.forEach(product => {
    const name = product[`name_${currentLang}`];
    const size = product[`size_${currentLang}`];
    const weight = product[`weight_${currentLang}`];
    
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <a href="detail.html?id=${product.id}">
        <img src="${product.images[0]}" alt="${name}" loading="lazy">
        <div class="product-info">
          <h3>${name}</h3>
          <p class="price">${product.price}</p>
          <p class="specs">${size} | ${weight}</p>
        </div>
      </a>
    `;
    grid.appendChild(card);
  });
}

// 內頁詳細展示：【修正】大圖預設只讀取第 1 張照片 product.images[0]
function renderDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = cakeProducts.find(p => p.id === productId) || cakeProducts;
  if (!product) return;
  
  const name = product[`name_${currentLang}`];
  const size = product[`size_${currentLang}`];
  const weight = product[`weight_${currentLang}`];
  const detail = product[`detail_${currentLang}`];
  
  const container = document.getElementById("product-detail-container");
  container.innerHTML = `
    <div class="detail-gallery">
      <img id="main-view-img" class="main-image" src="${product.images[0]}" alt="${name}">
      <div class="thumb-list">
        ${product.images.map((img, index) => `
          <img class="thumb-img ${index === 0 ? 'active' : ''}" src="${img}" onclick="changeDetailImage(this)" alt="">
        `).join('')}
      </div>
    </div>
    <div class="detail-content">
      <h2>${name}</h2>
      <p class="detail-price">${product.price}</p>
      <div class="detail-specs">
        <p><span data-i18n-zh="尺寸" data-i18n-en="Size" data-i18n-ms="Saiz">尺寸</span>: ${size}</p>
        <p><span data-i18n-zh="重量" data-i18n-en="Weight" data-i18n-ms="Berat">重量</span>: ${weight}</p>
      </div>
      <p class="detail-text">${detail}</p>
      <button class="whatsapp-btn" onclick="sendWhatsApp('${product.id}')">
        💬 WhatsApp Order / 線上預訂
      </button>
    </div>
  `;
  updateLanguageUI();
}

function changeDetailImage(element) {
  document.getElementById("main-view-img").src = element.src;
  document.querySelectorAll(".thumb-img").forEach(el => el.classList.remove("active"));
  element.classList.add("active");
}

function sendWhatsApp(productId) {
  const product = cakeProducts.find(p => p.id === productId);
  if (!product) return;
  const name = product[`name_${currentLang}`];
  const size = product[`size_${currentLang}`];
  let text = "";
  if (currentLang === 'zh') {
    text = `你好！我想預訂/詢問【${name}】(${size} / ${product.price})。請問最近可以拿蛋糕的時間是什麼時候？`;
  } else if (currentLang === 'ms') {
    text = `Halo! Saya ingin menempah/bertanya tentang 【${name}】(${size} / ${product.price}). Bilakah tarikh pengambilan yang paling awal?`;
  } else {
    text = `Hi! I would like to order/enquire about 【${name}】(${size} / ${product.price}). When is the earliest available date for collection?`;
  }
  const url = "https://wa.me/" + siteConfig.whatsapp_number + "?text=" + encodeURIComponent(text);
  //const url = `https://wa.me{siteConfig.whatsapp_number}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}
