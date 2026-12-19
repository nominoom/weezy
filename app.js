/* ==========================================================================
   VEXEL_99 // RETRO OS WINDOW MANAGER, STOREFRONT & INTERACTIVE WIDGETS
   ========================================================================== */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xaejdooe';

const FOUNDERS = {
  seth: {
    id: 'seth',
    file: 'SETH.USR',
    initials: 'S',
    name: 'SETH',
    role: '01 // CO-FOUNDER',
    status: 'ONLINE // WEEZY_HQ',
    bio: 'One-third of the late-night Discord call that started WEEZY. Obsessed with bringing back authentic 2000s silhouettes, loud graphics, and pieces anyone can actually afford.',
    era: 'Early 2000s / Y2K',
    vibe: 'Baggy Fits & Retro Tech'
  },
  gabe: {
    id: 'gabe',
    file: 'GABE.USR',
    initials: 'G',
    name: 'GABE',
    role: '02 // CO-FOUNDER',
    status: 'ONLINE // WEEZY_HQ',
    bio: 'Co-founder of WEEZY and day-one visionary from the Discord call. Focused on quality you can feel, clean cuts, and keeping the 2000s culture alive for a new generation.',
    era: 'Y2K Streetwear',
    vibe: 'Heavyweight & Graphic'
  },
  azrael: {
    id: 'azrael',
    file: 'AZRAEL.USR',
    initials: 'A',
    name: 'AZRAEL',
    role: '03 // CO-FOUNDER',
    status: 'ONLINE // WEEZY_HQ',
    bio: 'Co-founder of WEEZY and architect of the nostalgic Y2K aesthetic. Turning late-night ideas, retro UI dreams, and 2000s energy into real-world pieces.',
    era: 'Neo City 2000s',
    vibe: 'Cyber Nostalgia'
  }
};

const PRODUCTS = [
  {
    id: 'hoodie',
    file: 'BIOS_HOODIE.PX',
    name: 'BIOS Heavy Zip Hoodie',
    price: 128,
    category: 'outerwear',
    tag: '480GSM',
    meta: 'Royal Purple / Acid Lime Piping',
    image: './assets/hoodie.jpg',
    desc: 'Oversized 480gsm heavyweight French terry zip hoodie in deep royal purple with neon acid-lime cyber piping, dual silver YKK hardware, and embroidered pixel emblem.'
  },
  {
    id: 'tee',
    file: 'SYSTEM_ERR_TEE.PX',
    name: 'SYSTEM_ERR Globe Tee',
    price: 54,
    category: 'tops',
    tag: 'BOXY FIT',
    meta: 'Washed Plum / Slime Print',
    image: './assets/tee.jpg',
    desc: 'Heavy 280gsm combed cotton boxy t-shirt in sun-faded plum violet featuring our 1999 wireframe globe and brutalist chrome chest graphic.'
  },
  {
    id: 'cargo',
    file: 'PARACHUTE_00.PX',
    name: 'PARACHUTE_00 Cargo',
    price: 145,
    category: 'bottoms',
    tag: 'RIPSTOP',
    meta: 'Dark Violet / Neon Bungee',
    image: './assets/cargo.jpg',
    desc: 'Ultra-baggy technical ripstop parachute cargos in dark charcoal-purple equipped with acid-green bungee hem adjusters, 8 utility pockets, and silver D-rings.'
  },
  {
    id: 'jacket',
    file: 'NEBULA_SHELL.PX',
    name: 'NEBULA Shell Jacket',
    price: 168,
    category: 'outerwear',
    tag: 'LIMITED',
    meta: 'Violet & Lime Colorblock',
    image: './assets/jacket.jpg',
    desc: 'Water-repellent Y2K crinkle nylon windbreaker track jacket in bold electric purple and toxic lime colorblocking with reflective piping and mesh lining.'
  }
];

const TRACKS = [
  { title: '1/3 NEO_CITY_LOUNGE', src: './assets/bgm.mp3' },
  { title: '2/3 HYPER_WAVE_99', src: './assets/bgm2.mp3' },
  { title: '3/3 BREAKCORE_CITY', src: './assets/bgm3.mp3' }
];

const state = {
  zIndex: 30,
  category: 'all',
  search: '',
  cart: [],
  soundOn: true,
  isPlaying: false,
  trackIdx: 0,
  popupOffset: 0
};

let audioCtx = null;
let musicTimer = null;

/* ==========================================================================
   RETRO WEB AUDIO CLICK FX & MINI SYNTH PLAYER
   ========================================================================== */

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playBeep(freq = 640, duration = 0.045, type = 'square', vol = 0.035) {
  if (!state.soundOn) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

function startSynthLoop() {
  stopSynthLoop();
  let step = 0;
  musicTimer = setInterval(() => {
    const track = TRACKS[state.trackIdx];
    const note = track.notes[step % track.notes.length];
    const ctx = getAudioCtx();
    if (ctx) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note, ctx.currentTime);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.29);
    }
    step++;
    // Subtle reactive CPU/VOL meter bounce
    const cpuEl = document.getElementById('cpuMeter');
    if (cpuEl) cpuEl.style.width = `${34 + Math.floor(Math.random() * 44)}%`;
  }, 310);
}

function stopSynthLoop() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

/* ==========================================================================
   CLOCK & METERS
   ========================================================================== */

function updateClocks() {
  const now = new Date();
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  let hours = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  const timeStr = `${String(hours).padStart(2, '0')}:${mins} ${ampm}`;
  const fullStr = `${days[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()}  ${timeStr}`;

  const menuClock = document.getElementById('menubarClock');
  const widgetClock = document.getElementById('widgetClock');
  if (menuClock) menuClock.textContent = fullStr;
  if (widgetClock) widgetClock.textContent = timeStr;
}

/* ==========================================================================
   WINDOW MANAGER (FOCUS, DRAG, OPEN, CLOSE, MINIMIZE, DOCK)
   ========================================================================== */

function focusWindow(win) {
  if (!win) return;
  state.zIndex += 1;
  win.style.zIndex = state.zIndex;

  document.querySelectorAll('.os-window').forEach(w => w.classList.remove('active-window'));
  win.classList.add('active-window');

  const titlebarText = win.dataset.title || win.querySelector('.window-title')?.textContent || 'WEEZY';
  const activeEl = document.getElementById('activeWindowTitle');
  if (activeEl) activeEl.textContent = titlebarText;

  renderDock();
}

function openWindow(id) {
  const win = document.getElementById(id);
  if (!win) return;
  win.hidden = false;
  focusWindow(win);
  playBeep(760, 0.04);
}

function closeWindow(win) {
  if (!win) return;
  playBeep(360, 0.05);
  if (win.dataset.dynamic === 'true') {
    win.remove();
  } else {
    win.hidden = true;
    win.classList.remove('is-maximized');
  }
  renderDock();
}

function makeDraggable(win) {
  const bar = win.querySelector('.window-titlebar');
  if (!bar) return;

  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  bar.addEventListener('mousedown', (e) => {
    if (e.target.closest('.window-controls')) return;
    if (win.classList.contains('is-maximized') || win.classList.contains('main-fullscreen-window')) return;
    dragging = true;
    focusWindow(win);
    startX = e.clientX;
    startY = e.clientY;
    const rect = win.getBoundingClientRect();
    const desktopRect = document.getElementById('desktop').getBoundingClientRect();
    origLeft = rect.left - desktopRect.left;
    origTop = rect.top - desktopRect.top;
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const desktop = document.getElementById('desktop');
    const maxLeft = Math.max(0, desktop.clientWidth - 140);
    const maxTop = Math.max(0, desktop.clientHeight - 60);
    const nextLeft = Math.min(Math.max(-80, origLeft + (e.clientX - startX)), maxLeft);
    const nextTop = Math.min(Math.max(4, origTop + (e.clientY - startY)), maxTop);
    win.style.left = `${nextLeft}px`;
    win.style.top = `${nextTop}px`;
  });

  window.addEventListener('mouseup', () => {
    dragging = false;
  });

  win.addEventListener('mousedown', () => focusWindow(win));
}

function renderDock() {
  const dock = document.getElementById('dockItems');
  if (!dock) return;
  const openWins = Array.from(document.querySelectorAll('.os-window')).filter(w => !w.hidden);
  dock.innerHTML = openWins.map(w => {
    const label = w.querySelector('.window-title')?.textContent?.split('—')[0]?.trim() || w.id;
    const isFocused = w.classList.contains('active-window');
    return `<button class="dock-pill ${isFocused ? 'is-focused' : ''}" data-dock-target="${w.id}">${label}</button>`;
  }).join('');
}

/* ==========================================================================
   SHOP CATALOG RENDERING
   ========================================================================== */

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const countEl = document.getElementById('shopStatusCount');
  if (!grid) return;

  const q = state.search.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchCat = state.category === 'all' || p.category === state.category;
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.meta.toLowerCase().includes(q) || p.category.includes(q);
    return matchCat && matchSearch;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} ITEM${filtered.length === 1 ? '' : 'S'} LOADED`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="cart-empty" style="grid-column: 1 / -1;">NO MATCHING FILES FOUND IN DROP_04.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="product-card" data-open-product="${p.id}" tabindex="0" role="button" aria-label="Inspect ${p.name}">
      <div class="card-header-bar">
        <span>${p.file}</span>
        <span class="card-tag">${p.tag}</span>
      </div>
      <div class="card-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card-info">
        <div class="card-title-row">
          <div class="card-name">${p.name}</div>
          <div class="card-price">$${p.price}</div>
        </div>
        <div class="card-meta">${p.meta}</div>
      </div>
    </article>
  `).join('');
}

/* ==========================================================================
   DYNAMIC POPUP MINI-WINDOWS: PRODUCT DETAIL & STACKED SYSTEM ALERTS
   ========================================================================== */

function openProductPopup(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = document.getElementById(`win-prod-${product.id}`);
  if (existing) {
    focusWindow(existing);
    playBeep(820, 0.04);
    return;
  }

  state.popupOffset = (state.popupOffset + 24) % 96;
  const popupWidth = Math.min(window.innerWidth * 0.92, 960);
  const topPos = Math.max(18, Math.floor((window.innerHeight - 620) / 2) - 18 + (state.popupOffset % 48));
  const leftPos = Math.max(16, Math.floor((window.innerWidth - popupWidth) / 2) + (state.popupOffset % 48) - 24);

  const win = document.createElement('section');
  win.className = 'os-window product-detail-window';
  win.id = `win-prod-${product.id}`;
  win.dataset.dynamic = 'true';
  win.dataset.title = `/weezy/drop_04 — ${product.file}`;
  win.style.top = `${topPos}px`;
  win.style.left = `${leftPos}px`;

  win.innerHTML = `
    <div class="window-titlebar titlebar-purple">
      <div class="titlebar-left">
        <span class="win-dot-tag"></span>
        <span class="window-title">${product.file} — GARMENT INSPECTOR</span>
      </div>
      <div class="window-controls">
        <button class="win-btn" data-maximize="${win.id}" aria-label="Maximize">&#9633;</button>
        <button class="win-btn win-close" data-close="${win.id}" aria-label="Close">X</button>
      </div>
    </div>
    <div class="window-body">
      <div class="product-popup-grid">
        <div class="popup-img-box" id="imgbox-${product.id}">
          <div class="popup-img-tag">${product.tag} // DROP_04</div>
          <img src="${product.image}" alt="${product.name}" />
          <button class="popup-dither-btn" data-toggle-dither="imgbox-${product.id}">TOGGLE 1-BIT RETRO VIEW</button>
        </div>
        <div class="popup-details-col">
          <div class="popup-kicker">WEEZY // NEO_CITY ARCHIVE // ${product.category.toUpperCase()}</div>
          <h2 class="popup-title">${product.name}</h2>
          <div class="popup-price-row">
            <div class="popup-price-badge">$${product.price}.00 USD</div>
            <div class="popup-stock-pill">IN STOCK // SHIPS IN 24H</div>
          </div>
          <p class="popup-desc">${product.desc}</p>

          <div class="popup-specs-box">
            <div><span>COLORWAY</span>${product.meta}</div>
            <div><span>SILHOUETTE</span>1999 Boxy / Oversized</div>
            <div><span>EDITION</span>Limited Drop_04 Run</div>
            <div><span>SHIPPING</span>Free Express Over $150</div>
          </div>

          <div class="size-header-row">
            <div class="size-picker-label">SELECT SIZE:</div>
            <button class="size-guide-link" data-action="open-window" data-target="win-size">OPEN SIZE_GUIDE.TXT &nearr;</button>
          </div>
          <div class="size-picker" data-size-group="${product.id}">
            <button class="size-opt" data-size="S">S</button>
            <button class="size-opt is-selected" data-size="M">M</button>
            <button class="size-opt" data-size="L">L</button>
            <button class="size-opt" data-size="XL">XL</button>
          </div>

          <button class="brutal-btn btn-dark popup-add-btn" data-add-cart="${product.id}">
            <span>ADD TO BAG — $${product.price}.00</span>
            <span class="btn-arrow">&rarr;</span>
          </button>

          <div class="popup-footnote">
            <span>THREE HOMIES TRYNA BRING BACK THE 2000S // WEEZY</span>
            <span>FILE: ${product.file}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('dynamicWindowsLayer').appendChild(win);
  makeDraggable(win);
  focusWindow(win);
  playBeep(880, 0.05);
}

function openFounderPopup(founderId) {
  const founder = FOUNDERS[founderId];
  if (!founder) return;

  const existing = document.getElementById(`win-founder-${founder.id}`);
  if (existing) {
    focusWindow(existing);
    playBeep(820, 0.04);
    return;
  }

  state.popupOffset = (state.popupOffset + 26) % 104;
  const topPos = Math.max(48, Math.floor((window.innerHeight - 360) / 2) - 24 + (state.popupOffset % 52));
  const leftPos = Math.max(16, Math.floor((window.innerWidth - 440) / 2) + (state.popupOffset % 52) - 26);

  const win = document.createElement('section');
  win.className = 'os-window founder-popup-window';
  win.id = `win-founder-${founder.id}`;
  win.dataset.dynamic = 'true';
  win.dataset.title = `/weezy/founders — ${founder.file}`;
  win.style.top = `${topPos}px`;
  win.style.left = `${leftPos}px`;

  win.innerHTML = `
    <div class="window-titlebar titlebar-purple">
      <div class="titlebar-left">
        <span class="win-dot-tag"></span>
        <span class="window-title">${founder.file} — FOUNDER CARD</span>
      </div>
      <div class="window-controls">
        <button class="win-btn win-close" data-close="${win.id}" aria-label="Close">X</button>
      </div>
    </div>
    <div class="window-body">
      <div class="founder-popup-top">
        <div class="founder-avatar-box">${founder.initials}</div>
        <div>
          <h3 class="founder-popup-name">${founder.name}</h3>
          <div class="founder-popup-role">${founder.role}</div>
          <div class="founder-status-pill">&#9679; ${founder.status}</div>
        </div>
      </div>
      <p class="founder-popup-bio">${founder.bio}</p>
      <div class="founder-stats-grid">
        <div class="founder-stat-box"><span>FAV ERA</span>${founder.era}</div>
        <div class="founder-stat-box"><span>SIGNATURE VIBE</span>${founder.vibe}</div>
      </div>
      <button class="brutal-btn btn-dark btn-xs" data-close="${win.id}" style="width:100%;">CLOSE CARD</button>
    </div>
  `;

  document.getElementById('dynamicWindowsLayer').appendChild(win);
  makeDraggable(win);
  focusWindow(win);
  playBeep(860, 0.05);
}

function spawnSystemPopup({ title = 'SYSTEM', message, primaryLabel = 'YES', secondaryLabel = 'NO', onPrimary, showInput = false, inputPlaceholder = 'you@domain.99' }) {
  const id = `win-sys-${Date.now()}`;
  const win = document.createElement('section');
  win.className = 'os-window system-alert-window';
  win.id = id;
  win.dataset.dynamic = 'true';
  win.dataset.title = `/weezy/sys — ${title}`;
  win.style.top = `${155 + (state.popupOffset % 70)}px`;
  win.style.left = `${Math.max(24, Math.floor(window.innerWidth / 2 - 205))}px`;
  win.style.width = '410px';

  win.innerHTML = `
    <div class="window-titlebar titlebar-purple">
      <div class="titlebar-left">
        <span class="window-title">${title}</span>
      </div>
      <div class="window-controls">
        <button class="win-btn win-close" data-close="${id}" aria-label="Close">X</button>
      </div>
    </div>
    <div class="system-alert-body">
      <svg viewBox="0 0 56 50" width="54" height="48" fill="none" style="flex-shrink:0;" aria-hidden="true">
        <path d="M28 4L53 46H3L28 4Z" fill="#38BDF8" stroke="#0A091C" stroke-width="3.5" stroke-linejoin="miter"/>
        <rect x="25.5" y="17" width="5" height="14" fill="#110B1A"/>
        <rect x="25.5" y="35" width="5" height="5" fill="#110B1A"/>
      </svg>
      <div style="flex:1;">
        <div class="system-alert-text">${message}</div>
        ${showInput ? `<input type="text" class="vip-input" id="input-${id}" placeholder="${inputPlaceholder}" />` : ''}
        <div class="system-alert-actions">
          <button class="brutal-btn btn-dark btn-xs" id="ok-${id}">${primaryLabel}</button>
          ${secondaryLabel ? `<button class="brutal-btn btn-light btn-xs" id="cancel-${id}">${secondaryLabel}</button>` : ''}
        </div>
      </div>
    </div>
  `;

  document.getElementById('dynamicWindowsLayer').appendChild(win);
  makeDraggable(win);
  focusWindow(win);
  playBeep(520, 0.06, 'square', 0.04);

  const okBtn = document.getElementById(`ok-${id}`);
  const cancelBtn = document.getElementById(`cancel-${id}`);
  if (okBtn) {
    okBtn.addEventListener('click', () => {
      const val = showInput ? document.getElementById(`input-${id}`)?.value?.trim() : null;
      if (onPrimary) onPrimary(val);
      closeWindow(win);
    });
  }
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => closeWindow(win));
  }
}

/* ==========================================================================
   SHOPPING CART LOGIC
   ========================================================================== */

function addToCart(productId, size) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.cart.push({ ...product, size, uid: `${product.id}-${size}-${Date.now()}` });
  renderCart();

  spawnSystemPopup({
    title: 'SYSTEM // BAG_UPDATED',
    message: `${product.name.toUpperCase()} [SIZE ${size}] ADDED TO BAG.BIN. OPEN YOUR BAG NOW?`,
    primaryLabel: 'OPEN BAG',
    secondaryLabel: 'KEEP SHOPPING',
    onPrimary: () => openWindow('win-cart')
  });
}

function renderCart() {
  const list = document.getElementById('cartItemsContainer');
  const shippingEl = document.getElementById('cartShipping');
  const totalEl = document.getElementById('cartTotal');
  const navCount = document.getElementById('menubarCartCount');
  const deskCount = document.getElementById('desktopCartCount');
  const sideCount = document.getElementById('sidebarCartCount');

  if (navCount) navCount.textContent = state.cart.length;
  if (deskCount) deskCount.textContent = state.cart.length;
  if (sideCount) sideCount.textContent = state.cart.length;

  const subtotal = state.cart.reduce((sum, item) => sum + item.price, 0);
  const shipping = subtotal === 0 || subtotal >= 150 ? 0 : 12;
  const total = subtotal + shipping;

  if (shippingEl) shippingEl.textContent = subtotal >= 150 ? 'FREE (VIP)' : `$${shipping}.00`;
  if (totalEl) totalEl.textContent = `$${total}.00`;

  if (!list) return;
  if (state.cart.length === 0) {
    list.innerHTML = `<div class="cart-empty">BAG.BIN IS EMPTY.<br />CLICK ANY ITEM IN SHOP.EXE TO ADD.</div>`;
    return;
  }

  list.innerHTML = state.cart.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <div class="cart-row-title">${item.name}</div>
        <div class="cart-row-sub">SIZE: ${item.size} &bull; $${item.price}.00</div>
      </div>
      <button class="cart-remove-btn" data-remove-uid="${item.uid}">DEL</button>
    </div>
  `).join('');
}

/* ==========================================================================
   EVENT DELEGATION & INITIALIZATION
   ========================================================================== */

function switchMainTab(tabName) {
  openWindow('win-shop');
  document.querySelectorAll('.main-tab-btn').forEach(btn => {
    const active = btn.dataset.mainTab === tabName;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const shopPanel = document.getElementById('tab-shop');
  const aboutPanel = document.getElementById('tab-about');
  const toolbar = document.getElementById('shopToolbar');
  const activeTitle = document.getElementById('activeWindowTitle');

  if (shopPanel) shopPanel.hidden = tabName !== 'shop';
  if (aboutPanel) aboutPanel.hidden = tabName !== 'about';
  if (toolbar) toolbar.hidden = tabName !== 'shop';

  const shopBody = document.querySelector('#win-shop .shop-body');
  if (shopBody) shopBody.scrollTop = 0;

  if (activeTitle) {
    activeTitle.textContent =
      tabName === 'about'
        ? '/weezy/history — ABOUT_US.TAB'
        : '/weezy — COMING_SOON.EXE';
  }
  playBeep(tabName === 'about' ? 800 : 700, 0.04);
}

function closeAllDropdowns() {
  document.querySelectorAll('.retro-dropdown').forEach(d => (d.hidden = true));
  document.querySelectorAll('.menu-trigger').forEach(b => b.classList.remove('is-open'));
}

function init() {
  updateClocks();
  setInterval(updateClocks, 15000);

  renderProducts();
  renderCart();

  document.querySelectorAll('.os-window').forEach(win => makeDraggable(win));
  renderDock();

  // Global click handler
  document.addEventListener('click', (e) => {
    // 1. Top menu dropdown triggers
    const trigger = e.target.closest('.menu-trigger[data-menu]');
    if (trigger) {
      e.stopPropagation();
      const menuId = trigger.dataset.menu;
      const menu = document.getElementById(menuId);
      const wasHidden = menu.hidden;
      closeAllDropdowns();
      if (wasHidden) {
        menu.hidden = false;
        trigger.classList.add('is-open');
        playBeep(680, 0.03);
      }
      return;
    }

    if (!e.target.closest('.retro-dropdown')) {
      closeAllDropdowns();
    }

    // 2. Desktop icons & sidebar app shortcuts
    const deskIcon = e.target.closest('[data-open]');
    if (deskIcon) {
      openWindow(deskIcon.dataset.open);
      return;
    }

    // 3. Window controls (close, minimize, maximize)
    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) {
      closeWindow(document.getElementById(closeBtn.dataset.close));
      return;
    }

    const minBtn = e.target.closest('[data-minimize]');
    if (minBtn) {
      const w = document.getElementById(minBtn.dataset.minimize);
      if (w) {
        w.hidden = true;
        playBeep(420, 0.04);
        renderDock();
      }
      return;
    }

    const maxBtn = e.target.closest('[data-maximize]');
    if (maxBtn) {
      const w = document.getElementById(maxBtn.dataset.maximize);
      if (w) {
        if (w.id === 'win-shop') {
          w.classList.toggle('main-fullscreen-window');
        } else {
          w.classList.toggle('is-maximized');
        }
        focusWindow(w);
        playBeep(700, 0.04);
      }
      return;
    }

    // 4. Dock pills
    const dockBtn = e.target.closest('[data-dock-target]');
    if (dockBtn) {
      openWindow(dockBtn.dataset.dockTarget);
      return;
    }

    // 5. Product card click -> open product mini-window
    const prodCard = e.target.closest('[data-open-product]');
    if (prodCard) {
      openProductPopup(prodCard.dataset.openProduct);
      return;
    }

    // 5.5 Founder card click -> open founder profile mini-window
    const founderCard = e.target.closest('[data-open-founder]');
    if (founderCard) {
      openFounderPopup(founderCard.dataset.openFounder);
      return;
    }

    // 6. Product popup size selector
    const sizeBtn = e.target.closest('.size-opt');
    if (sizeBtn) {
      const group = sizeBtn.closest('.size-picker');
      group.querySelectorAll('.size-opt').forEach(b => b.classList.remove('is-selected'));
      sizeBtn.classList.add('is-selected');
      playBeep(740, 0.03);
      return;
    }

    // 7. Product popup 1-bit dither toggle
    const ditherBtn = e.target.closest('[data-toggle-dither]');
    if (ditherBtn) {
      const box = document.getElementById(ditherBtn.dataset.toggleDither);
      if (box) box.classList.toggle('is-dither');
      playBeep(620, 0.03);
      return;
    }

    // 8. Add to cart inside product popup
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      const pid = addBtn.dataset.addCart;
      const win = addBtn.closest('.os-window');
      const selectedSize = win.querySelector('.size-opt.is-selected')?.dataset.size || 'M';
      addToCart(pid, selectedSize);
      return;
    }

    // 9. Remove item from cart
    const remBtn = e.target.closest('[data-remove-uid]');
    if (remBtn) {
      state.cart = state.cart.filter(i => i.uid !== remBtn.dataset.removeUid);
      renderCart();
      playBeep(390, 0.04);
      return;
    }

    // 9.5 Main window tabs (Shop / About Us)
    const mainTabBtn = e.target.closest('[data-main-tab]');
    if (mainTabBtn) {
      switchMainTab(mainTabBtn.dataset.mainTab);
      return;
    }

    // 10. Generic menu & CTA data-actions
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      closeAllDropdowns();

      if (action === 'open-tab') {
        switchMainTab(actionEl.dataset.tab);
      } else if (action === 'open-window') {
        openWindow(actionEl.dataset.target);
      } else if (action === 'open-product') {
        openProductPopup(actionEl.dataset.id);
      } else if (action === 'filter-cat') {
        switchMainTab('shop');
        state.category = actionEl.dataset.cat;
        document.querySelectorAll('.filter-tabs .tab-btn').forEach(b => {
          b.classList.toggle('is-active', b.dataset.cat === state.category);
        });
        renderProducts();
      } else if (action === 'set-theme') {
        document.body.className = actionEl.dataset.theme;
        playBeep(840, 0.05);
      } else if (action === 'toggle-crt') {
        document.getElementById('crtOverlay')?.classList.toggle('is-off');
        playBeep(600, 0.04);
      } else if (action === 'toggle-sound') {
        toggleSound();
      } else if (action === 'tile-windows') {
        const shop = document.getElementById('win-shop');
        if (shop) {
          shop.hidden = false;
          shop.classList.add('main-fullscreen-window');
          focusWindow(shop);
        }
        playBeep(700, 0.04);
      } else if (action === 'open-vip') {
        spawnSystemPopup({
          title: 'SYSTEM // VIP_DROP_ACCESS',
          message: 'ENTER YOUR EMAIL FOR EARLY ACCESS CODES & SECRET DROP_05 ARCHIVE PASSWORDS:',
          primaryLabel: 'SUBMIT ->',
          secondaryLabel: 'CANCEL',
          showInput: true,
          onPrimary: (email) => {
            spawnSystemPopup({
              title: 'SYSTEM // CONFIRMED',
              message: email
                ? `REGISTERED ${email.toUpperCase()} TO WEEZY VIP TERMINAL. CODE: WEEZY99`
                : 'VIP GUEST PASS ACTIVATED. USE CODE WEEZY99 AT CHECKOUT.',
              primaryLabel: 'COOL!',
              secondaryLabel: null
            });
          }
        });
      }
    }
  });

  // Search & Category filter tabs
  document.getElementById('shopSearch')?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.querySelectorAll('.filter-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      document.querySelectorAll('.filter-tabs .tab-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProducts();
      playBeep(720, 0.03);
    });
  });

  // Lookbook 1-bit retro toggle
  const lbFrame = document.getElementById('lookbookFrame');
  const lbColor = document.getElementById('lookbookColorBtn');
  const lbDither = document.getElementById('lookbookDitherBtn');
  lbColor?.addEventListener('click', () => {
    lbFrame?.classList.remove('is-dither');
    lbColor.classList.add('is-active');
    lbDither?.classList.remove('is-active');
    playBeep(720, 0.03);
  });
  lbDither?.addEventListener('click', () => {
    lbFrame?.classList.add('is-dither');
    lbDither.classList.add('is-active');
    lbColor?.classList.remove('is-active');
    playBeep(560, 0.03);
  });

  // Cart Clear & Checkout (triggers Stacked SYSTEM Mini-Window!)
  document.getElementById('clearCartBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    spawnSystemPopup({
      title: 'SYSTEM // WARNING',
      message: 'CLEAR ALL GARMENTS FROM BAG.BIN? CHANGES CANNOT BE UNDONE.',
      primaryLabel: 'YES',
      secondaryLabel: 'NO',
      onPrimary: () => {
        state.cart = [];
        renderCart();
      }
    });
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) {
      spawnSystemPopup({
        title: 'SYSTEM // ERROR 404',
        message: 'YOUR BAG.BIN IS EMPTY. SELECT AT LEAST ONE ITEM FROM SHOP.EXE FIRST.',
        primaryLabel: 'GO TO SHOP',
        secondaryLabel: 'OK',
        onPrimary: () => openWindow('win-shop')
      });
      return;
    }
    const orderId = `WZ99-${Math.floor(1000 + Math.random() * 9000)}`;
    spawnSystemPopup({
      title: 'SYSTEM // ORDER_TRANSMITTED',
      message: `ORDER #${orderId} LOCKED IN! THANK YOU FOR SUPPORTING WEEZY DIGITAL APPAREL.`,
      primaryLabel: 'AWESOME',
      secondaryLabel: null,
      onPrimary: () => {
        state.cart = [];
        renderCart();
      }
    });
  });

  // Sound toggle pill
  function toggleSound() {
    state.soundOn = !state.soundOn;
    const btn = document.getElementById('soundToggleBtn');
    if (btn) btn.textContent = state.soundOn ? 'SFX: ON' : 'SFX: OFF';
  }
  document.getElementById('soundToggleBtn')?.addEventListener('click', toggleSound);

  // Background Music Playlist Player (3 MP3 Tracks)
  const bgAudio = document.getElementById('bgMusic');
  const playBtn = document.getElementById('playTrackBtn');
  const bgmPill = document.getElementById('bgmToggleBtn');
  const trackLabel = document.getElementById('playerTrack');
  const volMeter = document.getElementById('volMeter');
  const volSlider = document.getElementById('volSlider');
  const cpuMeter = document.getElementById('cpuMeter');

  let userPausedBgm = false;
  let meterTimer = null;

  if (bgAudio) {
    bgAudio.volume = volSlider ? Number(volSlider.value) / 100 : 0.5;
    bgAudio.src = TRACKS[state.trackIdx].src;
  }

  volSlider?.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    if (bgAudio) bgAudio.volume = pct / 100;
    if (volMeter) volMeter.style.width = `${pct}%`;
  });

  function updateBgmUI() {
    const playing = Boolean(bgAudio && !bgAudio.paused);
    state.isPlaying = playing;
    const current = TRACKS[state.trackIdx];
    if (trackLabel) {
      trackLabel.textContent = playing ? current.title : `PAUSED // ${current.title}`;
    }
    if (playBtn) {
      playBtn.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
      playBtn.classList.toggle('is-playing', playing);
    }
    if (bgmPill) {
      bgmPill.textContent = playing ? 'BGM: ON' : 'BGM: OFF';
      bgmPill.classList.toggle('is-playing', playing);
    }
    if (volMeter && bgAudio) {
      volMeter.style.width = `${Math.round(bgAudio.volume * 100)}%`;
    }
    if (playing && !meterTimer) {
      meterTimer = setInterval(() => {
        if (cpuMeter) cpuMeter.style.width = `${32 + Math.floor(Math.random() * 48)}%`;
      }, 360);
    } else if (!playing && meterTimer) {
      clearInterval(meterTimer);
      meterTimer = null;
      if (cpuMeter) cpuMeter.style.width = '28%';
    }
  }

  function startBgm() {
    if (!bgAudio) return;
    bgAudio.play().then(() => {
      updateBgmUI();
    }).catch(() => {
      updateBgmUI();
    });
  }

  function loadTrack(index, autoPlay = true) {
    state.trackIdx = (index + TRACKS.length) % TRACKS.length;
    if (bgAudio) {
      bgAudio.src = TRACKS[state.trackIdx].src;
      bgAudio.currentTime = 0;
      if (autoPlay) {
        userPausedBgm = false;
        startBgm();
      } else {
        updateBgmUI();
      }
    }
  }

  function toggleBgm() {
    if (!bgAudio) return;
    if (bgAudio.paused) {
      userPausedBgm = false;
      startBgm();
    } else {
      userPausedBgm = true;
      bgAudio.pause();
      updateBgmUI();
    }
  }

  // Auto-advance to the next song in the playlist when a track ends
  bgAudio?.addEventListener('ended', () => {
    loadTrack(state.trackIdx + 1, true);
  });

  // Try autoplay on load; if blocked, seamlessly start on first user interaction
  startBgm();
  const unlockBgmOnce = (e) => {
    if (e.target.closest('#playTrackBtn, #bgmToggleBtn')) return;
    if (!userPausedBgm && bgAudio && bgAudio.paused) {
      startBgm();
    }
    document.removeEventListener('pointerdown', unlockBgmOnce);
    document.removeEventListener('keydown', unlockBgmOnce);
  };
  document.addEventListener('pointerdown', unlockBgmOnce);
  document.addEventListener('keydown', unlockBgmOnce);

  playBtn?.addEventListener('click', toggleBgm);
  bgmPill?.addEventListener('click', toggleBgm);

  document.getElementById('prevTrackBtn')?.addEventListener('click', () => {
    loadTrack(state.trackIdx - 1, true);
    playBeep(660, 0.03);
  });

  document.getElementById('nextTrackBtn')?.addEventListener('click', () => {
    loadTrack(state.trackIdx + 1, true);
    playBeep(760, 0.03);
  });

  // Coming Soon Email Signup Form -> submits to Formspree & triggers stacked SYSTEM mini-window
  const csForm = document.getElementById('comingSoonForm');
  const csEmail = document.getElementById('comingSoonEmail');
  const csBtn = csForm?.querySelector('button[type="submit"]');
  csForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = csEmail?.value?.trim();
    if (!email) return;

    if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) {
      spawnSystemPopup({
        title: 'SYSTEM // FORMSPREE NOT LINKED',
        message: 'PASTE YOUR FORMSPREE FORM URL INTO FORMSPREE_ENDPOINT AT LINE 5 OF APP.JS TO START SAVING EMAILS.',
        primaryLabel: 'GOT IT',
        secondaryLabel: null
      });
      return;
    }

    const prevBtnHtml = csBtn ? csBtn.innerHTML : '';
    if (csBtn) {
      csBtn.disabled = true;
      csBtn.innerHTML = '<span>SENDING...</span>';
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          source: 'WEEZY Coming Soon Page'
        })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      csEmail.value = '';
      spawnSystemPopup({
        title: 'SYSTEM // YOU ARE ON THE LIST',
        message: `${email.toUpperCase()} HAS BEEN REGISTERED! WE WILL HIT YOU UP THE SECOND WEEZY DROPS.`,
        primaryLabel: 'LETS GO',
        secondaryLabel: null
      });
    } catch (err) {
      spawnSystemPopup({
        title: 'SYSTEM // ERROR',
        message: 'COULD NOT SUBMIT YOUR EMAIL RIGHT NOW. PLEASE CHECK YOUR CONNECTION AND TRY AGAIN.',
        primaryLabel: 'OK',
        secondaryLabel: null
      });
    } finally {
      if (csBtn) {
        csBtn.disabled = false;
        csBtn.innerHTML = prevBtnHtml;
      }
    }
  });

  // Retro #drop-04 Community Chat
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const msg = document.createElement('div');
    msg.className = 'chat-msg';
    msg.innerHTML = `<div class="chat-msg-head"><strong>guest_99</strong> <span>${stamp}</span></div><p></p>`;
    msg.querySelector('p').textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    chatInput.value = '';
    playBeep(860, 0.04);
  });
}

document.addEventListener('DOMContentLoaded', init);
