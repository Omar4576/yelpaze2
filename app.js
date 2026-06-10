/* ═══════════════════════════════════════════
   TAPIL — app.js
   All interactivity, data, animations
   ═══════════════════════════════════════════ */

// ─── DATA ───────────────────────────────────────

const CATEGORIES = [
  { icon: '🍽', name: 'Restoranlar', count: '3,240+', id: 'restaurants' },
  { icon: '☕', name: 'Kafelər',     count: '1,180+', id: 'cafes' },
  { icon: '💨', name: 'Nargilə',    count: '420+',   id: 'shisha' },
  { icon: '🌙', name: 'Gecə Həyatı',count: '310+',   id: 'nightlife' },
  { icon: '🏨', name: 'Otellər',    count: '890+',   id: 'hotels' },
  { icon: '🎭', name: 'Təcrübələr', count: '560+',   id: 'experiences' },
];

const LISTINGS = [
  { id: 1,  name: 'Firuzə Restoranı',     category: 'Fine Dining',        emoji: '🍷', rating: 4.9, reviews: 1240, tags: ['Azərbaycanlı','Dəniz Mənzərəsi','Romantik'],   location: 'Bakı Bulvarı',  price: '$$$', badge: 'Ən Yaxşı', badgeType: 'amber', bg: '#0A1A24' },
  { id: 2,  name: 'Çay Evi 145',          category: 'Ənənəvi Çay Evi',   emoji: '🫖', rating: 4.8, reviews: 876,  tags: ['Ənənəvi','Rahat','İrsi'],                      location: 'İçərişəhər',    price: '₼',   badge: 'Gizli Xəzinə', badgeType: 'teal', bg: '#0A2018' },
  { id: 3,  name: 'Nargile Lounge',       category: 'Nargilə & Kokteyl', emoji: '💨', rating: 4.7, reviews: 543,  tags: ['Dam Mərtəbəsi','Mənzərə','Gecə Həyatı'],      location: 'Fontanlar Meydanı', price: '$$', badge: 'Trend', badgeType: 'teal', bg: '#0A1028' },
  { id: 4,  name: 'Palıd Brasserie',      category: 'Avropa Füzyonu',    emoji: '🥩', rating: 4.8, reviews: 2100, tags: ['Füzyon','Mükafatlı','Biznes'],                  location: 'Nizami Küçəsi', price: '$$$', badge: null, bg: '#1A1010' },
  { id: 5,  name: 'Karvan Qəhvəsi',       category: 'Spesial Qəhvə',    emoji: '☕', rating: 4.9, reviews: 1680, tags: ['Spesial','İş Dostu','Brunch'],                   location: 'Sahil Metro',   price: '$$',  badge: 'Ən Yaxşı Qəhvə', badgeType: 'amber', bg: '#1A1404' },
  { id: 6,  name: 'Sea Breeze Resort',    category: 'Sahil Restoranı',   emoji: '🌊', rating: 4.6, reviews: 987,  tags: ['Sahil','Dəniz Məhsulları','Gün Batımı'],       location: 'Novxanı',       price: '$$$', badge: null, bg: '#051424' },
  { id: 7,  name: 'Şirvanşah Muzey Restoranı', category: 'Tarixi Nahar', emoji: '🏰', rating: 4.9, reviews: 1560, tags: ['Tarixi','Azərbaycanlı','Dövlət Xörəyi'],     location: 'İçərişəhər',    price: '$$$', badge: 'Redaktor Seçimi', badgeType: 'amber', bg: '#1A1008' },
  { id: 8,  name: 'Mugam Klubu',          category: 'Musiqi & Nahar',   emoji: '🎵', rating: 4.8, reviews: 932,  tags: ['Canlı Musiqi','Azərbaycanlı','Mədəniyyət'],    location: 'Bakı',          price: '$$',  badge: null, bg: '#0A0A1A' },
  { id: 9,  name: 'Pomegranate Garden',   category: 'Açıq Hava Kafeyi', emoji: '🌿', rating: 4.7, reviews: 745,  tags: ['Açıq Hava','Sağlam','Brunch'],                  location: 'Həsənov Parkı', price: '$$',  badge: null, bg: '#081A10' },
];

const PLACES = [
  { id:'narin-rooftop',   name:'Narin Rooftop',         city:'Bakı',   area:'İçərişəhər',        category:'Restoranlar', rating:4.9, reviews:842,  price:'$$$', distance:0.8, open:true,  x:'65%', y:'35%', icon:'R', tags:['plov','terras','Xəzər mənzərəsi'], copy:'Zəfəranlı düyü, köz balıq və qala divarları üzərindəki gecə mənzərəsi üçün sinematik dam restoranı.', bestFor:'Romantik axşam' },
  { id:'sheki-saffron',   name:'Şəki Zəfəran Evi',      city:'Şəki',   area:'Karvansaray',        category:'Kafelər',    rating:4.8, reviews:516,  price:'$$',  distance:287, open:true,  x:'44%', y:'43%', icon:'T', tags:['çay','paxlava','xalı otağı'],     copy:'Çay xidməti, Şəki şirniyyatı, vitraj işığı və gününüzü yenidən qurmaq üçün yetərli sakitlik.', bestFor:'Yavaş günorta' },
  { id:'shahdag',         name:'Şahdağ Afterdark',       city:'Qusar',  area:'Dağ ətəyi',          category:'Otellər',   rating:4.7, reviews:391,  price:'$$$', distance:205, open:true,  x:'48%', y:'20%', icon:'S', tags:['qar','sauna','ulduz seyri'],      copy:'İsti qoz ağacı interyerli, gecə marşrutlu və zirvələrə şüşə mənzərəli dağ oteli.', bestFor:'Həftəsonu qaçışı' },
  { id:'icheri',          name:'İçərişəhər Muzey Laboratoriyası', city:'Bakı', area:'Köhnə Şəhər', category:'Mədəniyyət',rating:4.8, reviews:624,  price:'$$',  distance:1.1, open:false, x:'60%', y:'49%', icon:'C', tags:['tarix','interaktiv','ailə'],       copy:'Qədim divarlar proyeksiya otaqları, miniatür əlyazmalar və Bakı tarixinə rahat giriş yolu ilə birləşir.', bestFor:'İlk gəlişdə' },
  { id:'ganja-bazaar',    name:'Gəncə Gecə Bazarı',      city:'Gəncə', area:'Cavad Xan küçəsi',   category:'Alış-veriş',rating:4.6, reviews:278,  price:'₼',   distance:365, open:true,  x:'31%', y:'57%', icon:'B', tags:['ədviyyat','küçə yeməyi','sənət'], copy:'Mis qab, təzə ot, nar şirəsi və cəld xörəklər üçün canlı gecə bazarı.', bestFor:'Hədiyyə axtarışı' },
  { id:'caspian-loop',    name:'Xəzər Loop Studiyası',   city:'Bakı',   area:'Dəniz Bulvarı',      category:'Gecə Həyatı',rating:4.7, reviews:735, price:'$$',  distance:2.4, open:true,  x:'72%', y:'61%', icon:'N', tags:['musiqi','kokteyls','dəniz mehi'],  copy:'Yerli DJ-lərlə, çay kokteylləri ilə və yeriynən sona çatmaq üçün bulvar ilə işıqlı sahil loun.', bestFor:'Axşamdan sonra' },
];

const TOP_REVIEWED = [
  { name:'Şirvanşah Muzey Restoranı', cat:'Tarixi Nahar',     emoji:'🏰', stars:5, review:'"15-ci əsrdə yeyirsiniz kimi hiss edirsiz. İnanılmaz atmosfer, quzu mükəmməl idi."' },
  { name:'Kafe Ədəbiyyat',            cat:'Kafe & Kitablar',  emoji:'📚', stars:5, review:'"Bütün Bakıda ən yaxşı espresso. Heyət hər rəfdəki hər kitabı tanıyır."' },
  { name:'Muğam Klubu',               cat:'Musiqi & Nahar',   emoji:'🎵', stars:5, review:'"Canlı muğam + ənənəvi yemək = bütün gecə boyunca tükürpərtici. 10/10."' },
  { name:'Dolma Restoranı',           cat:'Azərbaycanlı',     emoji:'🫙', stars:5, review:'"Nənəm bundan yaxşı edə bilməzdi. Ev dadı belə olur."' },
  { name:'Park Inn Rooftop',          cat:'Kokteyl Barı',     emoji:'🍸', stars:5, review:'"Gecə Alov Qüllələri mənzərəsi hər qəpiyinə dəyər."' },
  { name:'Sumaq Sənət Kafeyi',        cat:'Sənət & Qəhvə',    emoji:'🎨', stars:5, review:'"Yarı qaleriya, yarı kafe. Nar deserti həyatımı dəyişdirdi."' },
];

const CITIES = [
  { name:'Bakı',      emoji:'🌆', count:'8,200+ məkan',    bg:'linear-gradient(135deg,#071A24,#0D3040)' },
  { name:'Şəki',      emoji:'🏛',  count:'340+ məkan',     bg:'linear-gradient(135deg,#1A1408,#2A2010)' },
  { name:'Qəbələ',    emoji:'⛰',  count:'520+ məkan',     bg:'linear-gradient(135deg,#081A10,#103020)' },
  { name:'Gəncə',     emoji:'🕌', count:'780+ məkan',     bg:'linear-gradient(135deg,#14081A,#201030)' },
  { name:'Lənkəran',  emoji:'🌿', count:'290+ məkan',     bg:'linear-gradient(135deg,#0A1A10,#102018)' },
  { name:'Qusar',     emoji:'🏔', count:'160+ məkan',     bg:'linear-gradient(135deg,#0A1424,#101830)' },
];

const FILTERS = ['Hamısı','Restoranlar','Kafelər','Nargilə','Gecə Həyatı','Otellər','Təcrübələr'];
const ROTATE_WORDS = ['yerinizi','macəranızı','gizli xəzinənizi','ən yaxşı plovu','mükəmməl kafe','yeni həvəsinizi'];

// ─── STATE ──────────────────────────────────────
const state = {
  query: '', city: 'all', category: 'All', price: 'all',
  openOnly: false, topRated: false, sort: 'recommended',
  selectedId: PLACES[0].id, saved: new Set(),
  activeFilter: 'Hamısı', visibleCount: 6,
};

let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, ringX = 0, ringY = 0;
let rotateIdx = 0;
let savedListings = new Set();
let revealObserver;
let statsTriggered = false;

// ─── INIT ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initHeroCanvas();
  initNavScroll();
  initMobileMenu();
  initRotatingWord();
  initScrollStory();
  initCategories();
  initFilterPills();
  renderListings();
  initHorizontalScroll();
  initCities();
  initBizMockup();
  initStats();
  initParallax();
  initRevealObserver();
  initSearchInteractions();
  initExplore();
  initHscrollArrows();
  document.getElementById('load-more-btn')?.addEventListener('click', () => {
    state.visibleCount += 3;
    renderListings();
  });
});

// ─── CURSOR ─────────────────────────────────────
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  function loop() {
    cursorX += (mouseX - cursorX) * 0.9;
    cursorY += (mouseY - cursorY) * 0.9;
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    dot.style.left = cursorX + 'px';
    dot.style.top  = cursorY + 'px';
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(loop);
  }
  loop();

  const hoverEls = 'a,button,.tag,.cat-card,.listing-card,.hcard,.filter-pill,.place-card,.city-card,input,select';
  document.addEventListener('mouseover', e => { if (e.target.closest(hoverEls)) document.body.classList.add('hovering'); });
  document.addEventListener('mouseout',  e => { if (e.target.closest(hoverEls)) document.body.classList.remove('hovering'); });
}

// ─── HERO CANVAS ────────────────────────────────
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, tiles = [], frame = 0;

  function resize() {
    w = canvas.width  = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    buildTiles();
  }

  function buildTiles() {
    tiles = [];
    const size = 64;
    const cols = Math.ceil(w / size) + 2;
    const rows = Math.ceil(h / size) + 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        tiles.push({ x: c * size - size/2, y: r * size - size/2, size, phase: (r + c) * 0.28, type: (r * 3 + c) % 4 });
      }
    }
  }

  function drawTile(t, time) {
    const pulse = Math.sin(time * 0.5 + t.phase) * 0.5 + 0.5;
    const alpha = 0.08 + pulse * 0.2;
    const isTeal = t.type < 3;
    ctx.strokeStyle = isTeal ? `rgba(0,180,166,${alpha})` : `rgba(245,166,35,${alpha * 0.6})`;
    ctx.lineWidth = 0.8;
    const cx = t.x + t.size/2, cy = t.y + t.size/2, s = t.size/2 - 6;
    ctx.beginPath();
    if (t.type === 0) {
      ctx.moveTo(cx, cy-s); ctx.lineTo(cx+s, cy); ctx.lineTo(cx, cy+s); ctx.lineTo(cx-s, cy); ctx.closePath();
    } else if (t.type === 1) {
      for (let i = 0; i < 8; i++) {
        const a = (i/8)*Math.PI*2, r = i%2===0 ? s : s*0.45;
        i===0 ? ctx.moveTo(cx+Math.cos(a)*r, cy+Math.sin(a)*r) : ctx.lineTo(cx+Math.cos(a)*r, cy+Math.sin(a)*r);
      }
      ctx.closePath();
    } else if (t.type === 2) {
      const s2 = s*0.3;
      [0,Math.PI/2,Math.PI,Math.PI*1.5].forEach((a,i) => {
        const nx = cx+Math.cos(a)*s, ny = cy+Math.sin(a)*s;
        i===0 ? ctx.moveTo(nx,ny) : ctx.lineTo(nx,ny);
      });
      ctx.closePath();
    } else {
      ctx.arc(cx, cy, s*0.7, 0, Math.PI*2);
    }
    ctx.stroke();
  }

  function animate() {
    frame++;
    ctx.clearRect(0, 0, w, h);
    tiles.forEach(t => drawTile(t, frame * 0.016));
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
}

// ─── NAV ────────────────────────────────────────
function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ─── MOBILE MENU ────────────────────────────────
function initMobileMenu() {
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('mobileMenu');
  burger?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
}
function closeMobileMenu() {
  document.getElementById('mobileMenu')?.classList.remove('open');
}

// ─── ROTATING WORD ───────────────────────────────
function initRotatingWord() {
  const el = document.getElementById('rotating-word');
  if (!el) return;
  el.style.transition = 'opacity .45s, transform .45s';
  setInterval(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    setTimeout(() => {
      rotateIdx = (rotateIdx + 1) % ROTATE_WORDS.length;
      el.textContent = ROTATE_WORDS[rotateIdx];
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 380);
  }, 2800);
}

// ─── SCROLL STORY (pomegranate opening) ─────────
function initScrollStory() {
  const section = document.getElementById('scroll-story');
  const steps = document.querySelectorAll('.story-step');
  const seeds = document.querySelectorAll('.seed');
  const seedLabels = document.querySelectorAll('.seed-label');
  const cracks = document.querySelectorAll('.crack');
  const pomShell = document.getElementById('pom-shell');
  if (!section) return;

  function getProgress() {
    const rect = section.getBoundingClientRect();
    const totalH = section.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;
    return Math.max(0, Math.min(1, scrolled / totalH));
  }

  function updateStory() {
    const p = getProgress();

    // Pomegranate shell grows as scroll starts
    if (pomShell) {
      const scale = 0.6 + p * 0.4;
      pomShell.setAttribute('rx', Math.round(170 * scale));
      pomShell.setAttribute('ry', Math.round(190 * scale));
      pomShell.setAttribute('opacity', 0.06 + p * 0.25);
    }

    // Cracks open
    cracks.forEach((c, i) => {
      const dashLen = parseFloat(c.getAttribute('stroke-dasharray')) || 80;
      const offset = Math.max(0, dashLen - p * dashLen * 3);
      c.setAttribute('stroke-dashoffset', offset);
    });

    // Seeds fade in sequentially
    seeds.forEach((seed, i) => {
      const threshold = 0.15 + i * 0.1;
      const seedP = Math.max(0, Math.min(1, (p - threshold) / 0.12));
      seed.setAttribute('opacity', seedP * 0.88);
      if (seedLabels[i]) seedLabels[i].setAttribute('opacity', seedP);
    });

    // Steps
    const stepIdx = Math.min(steps.length - 1, Math.floor(p * steps.length * 1.2));
    steps.forEach((s, i) => {
      s.classList.toggle('active', i === stepIdx);
    });
  }

  window.addEventListener('scroll', updateStory, { passive: true });
  updateStory();
}

// ─── CATEGORIES ──────────────────────────────────
function initCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;
  CATEGORIES.forEach((cat, i) => {
    const card = document.createElement('div');
    card.className = `cat-card reveal reveal-delay-${Math.min(i+1,5)}`;
    card.innerHTML = `<div class="cat-icon">${cat.icon}</div><div class="cat-name">${cat.name}</div><div class="cat-count">${cat.count}</div>`;
    card.addEventListener('click', () => {
      state.activeFilter = cat.name;
      renderListings();
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p.textContent === cat.name));
      document.getElementById('featured')?.scrollIntoView({ behavior:'smooth', block:'start' });
    });
    grid.appendChild(card);
  });
}

// ─── FILTER PILLS ────────────────────────────────
function initFilterPills() {
  const wrap = document.getElementById('filter-pills');
  if (!wrap) return;
  FILTERS.forEach(f => {
    const pill = document.createElement('button');
    pill.className = 'filter-pill' + (f === 'Hamısı' ? ' active' : '');
    pill.textContent = f;
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeFilter = f;
      renderListings();
    });
    wrap.appendChild(pill);
  });
}

// ─── LISTINGS ────────────────────────────────────
function renderListings() {
  const grid = document.getElementById('listings-grid');
  if (!grid) return;

  let filtered = LISTINGS;
  if (state.activeFilter !== 'Hamısı') {
    const map = { 'Restoranlar':'Dining', 'Kafelər':'Qəhvə', 'Nargilə':'Nargilə', 'Gecə Həyatı':'Gecə', 'Otellər':'Otel', 'Təcrübələr':'Təcrübə' };
    filtered = LISTINGS.filter(l =>
      l.category.toLowerCase().includes(state.activeFilter.toLowerCase().replace('hamısı','')) ||
      l.tags.some(t => t.toLowerCase().includes(state.activeFilter.toLowerCase()))
    );
    if (filtered.length === 0) filtered = LISTINGS;
  }

  const toShow = filtered.slice(0, state.visibleCount);
  grid.innerHTML = '';

  toShow.forEach((listing, i) => {
    const card = document.createElement('div');
    card.className = `listing-card reveal reveal-delay-${(i%3)+1}`;
    const saved = savedListings.has(listing.id);
    const starsHtml = '★'.repeat(Math.floor(listing.rating)) + (listing.rating % 1 >= 0.5 ? '½' : '');

    card.innerHTML = `
      <div class="listing-img" style="background:${listing.bg}">
        <div class="listing-img-inner">${listing.emoji}</div>
        ${listing.badge ? `<div class="listing-badge ${listing.badgeType === 'amber' ? 'amber' : ''}">${listing.badge}</div>` : ''}
        <div class="listing-save" data-id="${listing.id}">${saved ? '❤️' : '🤍'}</div>
      </div>
      <div class="listing-body">
        <div class="listing-cat">${listing.category}</div>
        <div class="listing-name">${listing.name}</div>
        <div class="listing-meta">
          <span class="stars">${starsHtml}</span>
          <span class="rating-num">${listing.rating}</span>
          <span class="review-count">(${listing.reviews.toLocaleString()})</span>
        </div>
        <div class="listing-tags">${listing.tags.map(t => `<span class="ltag">${t}</span>`).join('')}</div>
      </div>
      <div class="listing-footer">
        <span class="listing-location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          ${listing.location}
        </span>
        <span class="listing-price">${listing.price}</span>
      </div>
    `;

    card.querySelector('.listing-save').addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(e.currentTarget.dataset.id);
      if (savedListings.has(id)) { savedListings.delete(id); e.currentTarget.textContent = '🤍'; }
      else { savedListings.add(id); e.currentTarget.textContent = '❤️'; heartPulse(e.currentTarget); }
    });

    grid.appendChild(card);
  });

  observeReveal();

  const btn = document.getElementById('load-more-btn');
  if (btn) btn.style.display = state.visibleCount >= filtered.length ? 'none' : 'inline-block';
}

function heartPulse(el) {
  el.style.transform = 'scale(1.5)';
  el.style.transition = 'transform .2s';
  setTimeout(() => { el.style.transform = 'scale(1)'; }, 200);
}

// ─── HORIZONTAL SCROLL ───────────────────────────
function initHorizontalScroll() {
  const wrap = document.getElementById('horizontal-scroll');
  if (!wrap) return;
  TOP_REVIEWED.forEach(item => {
    const card = document.createElement('div');
    card.className = 'hcard';
    card.innerHTML = `
      <div class="hcard-img">${item.emoji}</div>
      <div class="hcard-body">
        <div class="hcard-cat">${item.cat}</div>
        <div class="hcard-name">${item.name}</div>
        <div class="hcard-stars">${'★'.repeat(item.stars)}</div>
        <div class="hcard-review">${item.review}</div>
      </div>
    `;
    wrap.appendChild(card);
  });

  let isDown = false, startX, scrollLeft;
  wrap.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - wrap.offsetLeft; scrollLeft = wrap.scrollLeft; });
  wrap.addEventListener('mouseleave', () => { isDown = false; });
  wrap.addEventListener('mouseup', () => { isDown = false; });
  wrap.addEventListener('mousemove', e => {
    if (!isDown) return; e.preventDefault();
    const x = e.pageX - wrap.offsetLeft;
    wrap.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });
}

function initHscrollArrows() {
  const wrap = document.getElementById('horizontal-scroll');
  document.getElementById('hscrollLeft')?.addEventListener('click', () => { wrap.scrollBy({ left: -320, behavior:'smooth' }); });
  document.getElementById('hscrollRight')?.addEventListener('click', () => { wrap.scrollBy({ left: 320, behavior:'smooth' }); });
}

// ─── CITIES ──────────────────────────────────────
function initCities() {
  const grid = document.getElementById('cities-grid');
  if (!grid) return;
  CITIES.forEach((city, i) => {
    const card = document.createElement('div');
    card.className = 'city-card reveal reveal-delay-' + ((i%3)+1);
    card.innerHTML = `
      <div class="city-card-bg" style="background:${city.bg}">${city.emoji}</div>
      <div class="city-card-overlay"></div>
      <div class="city-card-content">
        <div class="city-card-name">${city.name}</div>
        <div class="city-card-count">${city.count}</div>
      </div>
    `;
    card.addEventListener('click', () => { showToast(`${city.name} kəşf edilir…`); });
    grid.appendChild(card);
  });
}

// ─── BIZ MOCKUP ──────────────────────────────────
function initBizMockup() {
  const mockup = document.getElementById('biz-mockup');
  if (!mockup) return;
  mockup.innerHTML = `
    <div style="padding:24px;height:100%;display:flex;flex-direction:column;gap:14px;position:relative;z-index:1">
      <div style="font-family:var(--font-display);font-size:1rem;color:rgba(240,235,225,.9);font-weight:700">📊 Biznes Paneli</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div style="background:rgba(0,180,166,.08);border:1px solid rgba(0,180,166,.2);border-radius:10px;padding:12px">
          <div style="font-size:.68rem;color:#00B4A6;text-transform:uppercase;letter-spacing:.1em;margin-bottom:5px">Bu gün baxışlar</div>
          <div style="font-family:var(--font-display);font-size:1.6rem;color:#F0EBE1;font-weight:700" id="mock-views">0</div>
        </div>
        <div style="background:rgba(245,166,35,.08);border:1px solid rgba(245,166,35,.2);border-radius:10px;padding:12px">
          <div style="font-size:.68rem;color:#F5A623;text-transform:uppercase;letter-spacing:.1em;margin-bottom:5px">Yeni rəylər</div>
          <div style="font-family:var(--font-display);font-size:1.6rem;color:#F0EBE1;font-weight:700" id="mock-reviews">0</div>
        </div>
      </div>
      <div style="flex:1;background:rgba(255,255,255,.03);border-radius:10px;border:1px solid rgba(255,255,255,.07);padding:14px;overflow:hidden">
        <div style="font-size:.7rem;color:rgba(240,235,225,.35);margin-bottom:10px;text-transform:uppercase;letter-spacing:.1em">Həftəlik trafik</div>
        <canvas id="mini-chart" style="width:100%;height:80px"></canvas>
      </div>
      <div style="background:rgba(255,255,255,.03);border-radius:10px;border:1px solid rgba(255,255,255,.07);padding:12px">
        <div style="font-size:.7rem;color:rgba(240,235,225,.35);margin-bottom:8px">Son rəy</div>
        <div style="font-size:.82rem;color:rgba(240,235,225,.7);font-style:italic;">"Mütləq geri qayıdacam, inanılmaz mənzərə!"</div>
        <div style="font-size:.7rem;color:#F5A623;margin-top:5px">★★★★★ — Leyla A.</div>
      </div>
    </div>
  `;
  animateNum(document.getElementById('mock-views'), 1847, 2000);
  animateNum(document.getElementById('mock-reviews'), 14, 2200);

  setTimeout(() => {
    const canvas = document.getElementById('mini-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = [42,68,55,80,95,72,110];
    const days = ['B.e','Ç.a','Ç','C','C.a','Ş','B'];
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = 160;
    ctx.scale(2,2);
    const w2 = canvas.offsetWidth/2, h2 = 80, max = Math.max(...data);
    const barW = (w2/data.length)*0.6, gap = (w2/data.length)*0.4;
    data.forEach((val,i) => {
      const barH = (val/max)*(h2-20), x = i*(barW+gap)+gap/2, y = h2-barH-10;
      const grad = ctx.createLinearGradient(0,y,0,y+barH);
      grad.addColorStop(0,'rgba(0,180,166,0.9)');
      grad.addColorStop(1,'rgba(245,166,35,0.4)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.roundRect(x,y,barW,barH,3); ctx.fill();
      ctx.fillStyle='rgba(240,235,225,0.35)';
      ctx.font='8px DM Sans'; ctx.textAlign='center';
      ctx.fillText(days[i], x+barW/2, h2-1);
    });
  }, 400);
}

// ─── STATS ───────────────────────────────────────
function initStats() {
  const nums = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !statsTriggered) {
        statsTriggered = true;
        nums.forEach(el => animateNum(el, parseInt(el.dataset.target), 1800));
      }
    });
  }, { threshold: 0.4 });
  nums.forEach(n => observer.observe(n));
}

function animateNum(el, target, dur = 1500) {
  if (!el) return;
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now-start)/dur, 1);
    const eased = 1 - Math.pow(1-t,3);
    el.textContent = Math.floor(eased*target).toLocaleString();
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(tick);
}

// ─── PARALLAX ────────────────────────────────────
function initParallax() {
  const bg = document.getElementById('parallax-bg');
  if (!bg) return;
  window.addEventListener('scroll', () => {
    const section = bg.closest('#parallax-banner');
    const rect = section.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const offset = (window.innerHeight/2 - rect.top - rect.height/2) * 0.38;
      bg.style.transform = `translateY(${offset}px)`;
    }
  }, { passive: true });
}

// ─── REVEAL OBSERVER ─────────────────────────────
function initRevealObserver() {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  observeReveal();
}

function observeReveal() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => revealObserver?.observe(el));
}

// ─── SEARCH ──────────────────────────────────────
function initSearchInteractions() {
  const input  = document.getElementById('search-input');
  const locIn  = document.getElementById('location-input');
  const btn    = document.getElementById('search-btn');
  const acBox  = document.getElementById('autocomplete-box');

  const suggestions = ['Restoranlar','Qəhvə','Nargilə Barı','Dam Barı','Ənənəvi Yemək','Dəniz Mənzərəsi','Ailə Dostları','Səhər yeməyi','Otel','Tarixi Məkan'];

  function doSearch() {
    const q = input?.value?.trim();
    const loc = locIn?.value?.trim();
    if (q) showToast(`"${q}" axtarılır — ${loc || 'Azərbaycan'}`);
    acBox.classList.remove('open');
    acBox.innerHTML = '';
  }

  btn?.addEventListener('click', doSearch);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

  input?.addEventListener('input', e => {
    const val = e.target.value.toLowerCase().trim();
    if (!val) { acBox.classList.remove('open'); acBox.innerHTML = ''; return; }
    const matches = suggestions.filter(s => s.toLowerCase().includes(val));
    if (!matches.length) { acBox.classList.remove('open'); return; }
    acBox.innerHTML = matches.map(m => `<div class="ac-item"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(0,180,166,0.6)" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>${m}</div>`).join('');
    acBox.classList.add('open');
    acBox.querySelectorAll('.ac-item').forEach(item => {
      item.addEventListener('click', () => { input.value = item.textContent.trim(); acBox.classList.remove('open'); doSearch(); });
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-hero')) { acBox.classList.remove('open'); }
  });

  // Tags
  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      const catMap = { restaurants:'Restoranlar', cafes:'Kafelər', shisha:'Nargilə', nightlife:'Gecə Həyatı', hotels:'Otellər', experiences:'Təcrübələr' };
      state.activeFilter = catMap[tag.dataset.cat] || 'Hamısı';
      renderListings();
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p.textContent === state.activeFilter));
      setTimeout(() => document.getElementById('featured')?.scrollIntoView({ behavior:'smooth', block:'start' }), 200);
    });
  });
}

// ─── EXPLORE (filter+results+map+spotlight) ──────
function initExplore() {
  renderExplore();

  document.getElementById('priceFilters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-price]');
    if (!btn) return;
    state.price = btn.dataset.price;
    document.querySelectorAll('#priceFilters button').forEach(b => b.classList.toggle('is-active', b===btn));
    renderExplore();
  });

  document.getElementById('openToggle')?.addEventListener('change', e => { state.openOnly = e.target.checked; renderExplore(); });
  document.getElementById('topRatedToggle')?.addEventListener('change', e => { state.topRated = e.target.checked; renderExplore(); });
  document.getElementById('sortSelect')?.addEventListener('change', e => { state.sort = e.target.value; renderExplore(); });

  document.getElementById('resetButton')?.addEventListener('click', () => {
    state.price = 'all'; state.openOnly = false; state.topRated = false; state.sort = 'recommended';
    document.getElementById('openToggle').checked = false;
    document.getElementById('topRatedToggle').checked = false;
    document.getElementById('sortSelect').value = 'recommended';
    document.querySelectorAll('#priceFilters button').forEach(b => b.classList.toggle('is-active', b.dataset.price==='all'));
    renderExplore();
    showToast('Filterlər sıfırlandı.');
  });

  document.getElementById('resultsList')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    const card = e.target.closest('.place-card');
    if (btn?.dataset.action === 'save') {
      const id = btn.dataset.id;
      if (state.saved.has(id)) { state.saved.delete(id); showToast('Saxlanılanlardan silindi.'); }
      else { state.saved.add(id); showToast('Marşrutunuza əlavə edildi.'); }
      renderExplore(); return;
    }
    const id = btn?.dataset.id || card?.dataset.id;
    if (id) { state.selectedId = id; renderExplore(); }
  });

  document.getElementById('mapCanvas')?.addEventListener('click', e => {
    const pin = e.target.closest('.map-pin');
    if (pin) { state.selectedId = pin.dataset.id; renderExplore(); }
  });

  document.getElementById('spotlight')?.addEventListener('click', e => {
    const rb = e.target.closest('[data-action="route"]');
    if (rb) {
      const place = PLACES.find(p => p.id === rb.dataset.id);
      if (place) showToast(`Marşrut hazırlanır: ${place.name}`);
    }
  });
}

function getFilteredPlaces() {
  let filtered = PLACES.filter(p => {
    const priceMatch = state.price === 'all' || p.price === state.price;
    const openMatch  = !state.openOnly || p.open;
    const ratingMatch = !state.topRated || p.rating >= 4.8;
    return priceMatch && openMatch && ratingMatch;
  });
  return filtered.sort((a,b) => {
    if (state.sort === 'rating')   return b.rating - a.rating;
    if (state.sort === 'distance') return a.distance - b.distance;
    if (state.sort === 'reviews')  return b.reviews - a.reviews;
    return (b.rating*100 + b.reviews/25) - (a.rating*100 + a.reviews/25);
  });
}

function renderExplore() {
  const filtered = getFilteredPlaces();
  if (filtered.length && !filtered.some(p => p.id === state.selectedId)) state.selectedId = filtered[0].id;

  // Results count
  const rc = document.getElementById('resultCount');
  if (rc) rc.textContent = `${filtered.length} məkan`;

  // Results list
  const list = document.getElementById('resultsList');
  if (list) {
    if (!filtered.length) {
      list.innerHTML = '<div class="empty-state"><p>Bu filterlərə uyğun məkan tapılmadı. Sıfırlayın.</p></div>';
    } else {
      list.innerHTML = filtered.map(p => {
        const sel = p.id === state.selectedId ? ' is-selected' : '';
        const sav = state.saved.has(p.id) ? ' is-saved' : '';
        return `<article class="place-card${sel}" data-id="${p.id}">
          <div class="place-image" style="background:${p.id==='ganja-bazaar'?'#1A1008':p.id==='shahdag'?'#0A1428':'#0A1A24'}">${p.icon}</div>
          <div class="place-body">
            <div class="place-top">
              <div><h3 class="place-name">${p.name}</h3><p class="place-meta">${p.area} · ${p.city} · ${p.price} · ${p.distance} km</p></div>
              <span class="rating-pill">★ ${p.rating.toFixed(1)}</span>
            </div>
            <p class="place-copy">${p.copy}</p>
            <div class="tag-row">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
            <div class="card-actions">
              <button class="mini-button" data-action="select" data-id="${p.id}"><span>⌖</span><span>Bax</span></button>
              <button class="mini-button${sav}" data-action="save" data-id="${p.id}"><span>${state.saved.has(p.id)?'◆':'◇'}</span><span>${state.saved.has(p.id)?'Saxlanıldı':'Saxla'}</span></button>
            </div>
          </div>
        </article>`;
      }).join('');
    }
  }

  // Map
  const mapCanvas = document.getElementById('mapCanvas');
  if (mapCanvas) {
    mapCanvas.innerHTML = filtered.map(p => `
      <button class="map-pin${p.id===state.selectedId?' is-selected':''}" data-id="${p.id}" style="--x:${p.x};--y:${p.y}" title="${p.name}">
        <span>${p.icon}</span>
      </button>
    `).join('');
  }

  // Spotlight
  const place = PLACES.find(p => p.id === state.selectedId) || filtered[0] || PLACES[0];
  const spotlight = document.getElementById('spotlight');
  if (spotlight) {
    spotlight.innerHTML = `
      <div class="spotlight-head">
        <div><p class="eyebrow">${place.category}</p><h2 class="spotlight-title">${place.name}</h2></div>
        <span class="status-pill${place.open?'':' is-closed'}">${place.open?'Açıq':'Qapalı'}</span>
      </div>
      <div class="spotlight-media">${place.icon}</div>
      <p class="place-copy">${place.copy}</p>
      <div class="detail-grid">
        <p class="detail-line"><strong>${place.rating.toFixed(1)} reytinq</strong>${place.reviews.toLocaleString()} rəy</p>
        <p class="detail-line"><strong>${place.price}</strong>${place.bestFor}</p>
        <p class="detail-line"><strong>${place.city}</strong>${place.area}</p>
        <p class="detail-line"><strong>${place.distance} km</strong>axtarış nöqtənizdən</p>
      </div>
      <button class="action-button" data-action="route" data-id="${place.id}"><span>↗</span><span>Marşrut Başlat</span></button>
    `;
  }
}

// ─── TOAST ───────────────────────────────────────
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('visible'), 3000);
}

// ─── HERO SCROLL EFFECT ──────────────────────────
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  const content = hero?.querySelector('.hero-content');
  if (content && window.scrollY < window.innerHeight) {
    const offset = window.scrollY * 0.28;
    const opacity = 1 - window.scrollY / (window.innerHeight * 0.75);
    content.style.transform = `translateY(${offset}px)`;
    content.style.opacity = Math.max(0, opacity);
  }
}, { passive: true });
