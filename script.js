const WA = '201080028108';
const EN = {
'من نحن':'About Us','هويتنا':'Our Identity','خدماتنا':'Our Services','منتجاتنا':'Our Products','تواصل معنا':'Contact Us',
'عالمي المستوى، مصري الروح':'Global Quality, Egyptian Soul','اكتشف المجموعة':'Discover the Collection','تحميل ملف تعريف الشركة':'Download Company Profile',
'هويتنا المؤسسية':'Corporate Identity','رؤيتنا':'Our Vision','مهمتنا':'Our Mission','قيمنا':'Our Values',
'أن نكون علامة مصرية موثوقة تصل إلى أسواق أفريقيا والعالم العربي والعالم.':'To be a trusted Egyptian brand reaching Africa, the Arab world and global markets.',
'تقديم منتجات عناية وتنظيف عالية الجودة بأسعار عادلة وبمكونات مدروسة.':'To deliver high-quality care and cleaning products at fair prices with carefully chosen ingredients.',
'الجودة، الصدق، الابتكار، والاعتزاز بالهوية المصرية.':'Quality, honesty, innovation and pride in our Egyptian identity.',
'التصنيع':'Manufacturing','تصنيع منتجات العناية الشخصية والمنزلية.':'Manufacturing of personal and home care products.',
'التصنيع للغير':'Contract Manufacturing','تطوير وتعبئة منتجات بعلامات تجارية خاصة.':'Developing and filling private-label products.',
'التوريد والتوزيع':'Supply & Distribution','توريد للتجزئة والجملة والمؤسسات.':'Supply for retail, wholesale and institutions.',
'العناية الشخصية':'Personal Care','العناية المنزلية':'Home Hygiene','العناية بالسيارات':'Auto Care',
'مميزات المنتجات':'Product Features','جودة ثابتة':'Consistent Quality','تركيبات مدروسة وفحص جودة في كل دفعة.':'Carefully formulated, with quality checks on every batch.',
'عطور فرنسية':'French Fragrances','زيوت عطرية فرنسية بتدرج عطري متوازن.':'French fragrance oils with a balanced scent pyramid.',
'روح مصرية':'Egyptian Soul','صُنع في مصر بمعايير عالمية.':'Made in Egypt to global standards.',
'تحدث مع زيمو الآن!':'Chat with Zimo now!','اتصال':'Call','واتساب':'WhatsApp','زيمو':'Zimo',
'أهلاً بك! أنا زيمو. اكتب رسالتك وسيتم تحويلك مباشرة إلى واتساب أوزيم.':"Welcome! I'm Zimo. Type your message and you'll be taken straight to Oozem on WhatsApp.",
'إرسال':'Send','سلة المشتريات':'Shopping Cart','إرسال الطلب عبر الواتساب':'Send order via WhatsApp','الإجمالي:':'Total:','ج.م':'EGP',
'مميزاتنا':'Our Features','نبذة عن أوزيم':'About Oozem','ملف تعريف الشركة':'Company Profile','محادثة زيمو':'Chat with Zimo','وسائل التواصل':'Contact & Social','أهلاً بك في أوزيم':'Welcome to Oozem','علامة مصرية للعناية الشخصية والمنزلية والسيارات':'An Egyptian brand for personal, home and car care','ادخل الموقع':'Enter the site','السلة فارغة':'Your cart is empty','منتج جديد قريباً':'New product coming soon'
};
const UI = { ar: { add:'أضف إلى السلة', now:'اطلب الآن', best:'الأكثر مبيعاً', soon:'السعر قريباً', cur:'ج.م', hi:'مرحباً أوزيم، أريد طلب:', tot:'الإجمالي', ph:'اكتب رسالتك هنا...', chat:'مرحباً أوزيم، ' },
             en: { add:'Add to Cart', now:'Order Now', best:'Best Seller', soon:'Price coming soon', cur:'EGP', hi:'Hello Oozem, I would like to order:', tot:'Total', ph:'Type your message here...', chat:'Hello Oozem, ' } };
let lang = 'ar';
const u = k => UI[lang][k];
const tr = s => lang === 'en' ? (EN[s] || s) : s;

// بيانات احتياطية تُستخدم إذا لم يوجد content/products.json — الأسعار أمثلة مؤقتة
// بيانات احتياطية تُستخدم إذا لم يوجد content/products.json — الأسعار أمثلة مؤقتة
const FALLBACK = {"care": [{"title": "مجموعة غسول الجسم", "title_en": "Body Wash Collection", "visible": true, "items": [{"name": "فونكس آيس", "name_en": "VonyxIce", "desc": "", "desc_en": "", "price": 163, "sale": 150, "best": false, "visible": true}, {"name": "آيس كان", "name_en": "IceCane", "desc": "", "desc_en": "", "price": 163, "sale": 150, "best": false, "visible": true}, {"name": "لافلفي", "name_en": "Lavelvi", "desc": "", "desc_en": "", "price": 163, "sale": 150, "best": false, "visible": true}, {"name": "فيني", "name_en": "Vini", "desc": "", "desc_en": "", "price": 163, "sale": 150, "best": false, "visible": true}], "promo": {"on": true, "text": "اسأل عن هديتك عند الشراء من مجموعة غسول الجسم", "text_en": "Ask about your gift when you buy from the Body Wash Collection"}}, {"title": "مجموعة غسول اليد", "title_en": "Hand Wash Collection", "visible": true, "items": [], "promo": {"on": false, "text": "", "text_en": ""}}], "hygiene": [{"name": "فيروز منعم ملابس", "name_en": "Firooz Fabric Softener", "price": 85, "sale": 0, "best": false, "visible": true}, {"name": "أوزي باور جل", "name_en": "Ozzy Power Gel", "price": 70, "sale": 0, "best": true, "visible": true}, {"name": "Rovee", "name_en": "Rovee", "desc": "منعم ومكيّف للأقمشة", "desc_en": "Fabric Softener & Conditioner", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "Ozell", "name_en": "Ozell", "desc": "منظف جل", "desc_en": "Gel Detergent", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "Saff", "name_en": "Saff", "desc": "سائل غسيل الأطباق", "desc_en": "Dishwashing Liquid", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "Zealer", "name_en": "Zealer", "desc": "منظف متعدد الاستخدامات برغوة مكثفة", "desc_en": "Hyper Foam Multi-purpose Cleaner", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "Rofa", "name_en": "Rofa", "desc": "معطر جو", "desc_en": "Air Freshener", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "Derv", "name_en": "Derv", "desc": "مطهر ومعقم عام", "desc_en": "General Antiseptic & Disinfectant", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "منتج جديد قريباً", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "منتج جديد قريباً", "price": 0, "sale": 0, "best": false, "visible": true}], "auto": [{"name": "منتج جديد قريباً", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "منتج جديد قريباً", "price": 0, "sale": 0, "best": false, "visible": true}, {"name": "منتج جديد قريباً", "price": 0, "sale": 0, "best": false, "visible": true}], "hygiene_promo": {"on": false, "text": "", "text_en": ""}, "auto_promo": {"on": false, "text": "", "text_en": ""}};
const cart = {}; let products = [];
const $ = s => document.querySelector(s);
const eff = p => (p.sale && p.sale > 0 && p.sale < p.price) ? p.sale : p.price;
const nAr = n => Number(n).toLocaleString('ar-EG'), nEn = n => Number(n).toLocaleString('en-US');
// تنسيق السعر: العربي يميناً (١٢٠ ج.م) والإنجليزي يساراً (120 LE)
function priceHTML(p) {
  const sale = eff(p) !== p.price, en = lang === 'en';
  const f = n => en ? `${nEn(n)} LE` : `${nAr(n)} ج.م`;
  return `<div class="pr"><span class="${en ? 'pr-en en' : 'pr-ar'}">${sale ? `<s>${f(p.price)}</s>` : ''}<b class="${sale ? 'sale' : ''}">${f(eff(p))}</b></span></div>`;
}
const totalHTML = n => lang === 'en' ? `<span class="pr-en en">${nEn(n)} LE</span>` : `<span class="pr-ar">${nAr(n)} ج.م</span>`;
const pname = p => lang === 'en' ? (p.name_en || EN[p.name] || p.name) : p.name;
const placeholderImg = () => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#dfeef2"/><rect x="70" y="50" width="60" height="110" rx="14" fill="#2ABFBF"/><rect x="85" y="34" width="30" height="20" fill="#CCFF00"/><text x="100" y="112" font-size="14" text-anchor="middle" fill="#fff" font-family="sans-serif">OOZEM</text></svg>');

let groups = {}, curSec = 'products', curBranch = 'care';
async function load() {
  let j;
  try { const r = await fetch('content/products.json'); if (!r.ok) throw 0; j = await r.json(); } catch (e) { j = FALLBACK; }
  let id = 0; products = []; groups = {};
  ['care', 'hygiene', 'auto'].forEach(s => {
    let raw = j[s] || []; if (raw.length && !raw[0].items) raw = [{ items: raw, promo: j[s + '_promo'] }];   // قائمة مسطحة = مجموعة بلا عنوان
    groups[s] = raw.filter(g => g.visible !== false).map(g => ({
      title: g.title, title_en: g.title_en, promo: g.promo,
      items: (g.items || []).filter(p => p.visible !== false).slice(0, 30).map(p => { const q = { ...p, section: s, id: id++ }; products.push(q); return q; })
    }));
  });
  render();
}
function cardHTML(p) {
  const ok = p.price > 0, c = document.createElement('div'); c.className = 'card';
  const d = lang === 'en' ? (p.desc_en || '') : (p.desc || p.desc_en || '');
  c.innerHTML = `${p.best ? `<span class="tag">${u('best')}</span>` : ''}
    <img alt="" src="${p.image || placeholderImg()}"><h4></h4><p class="desc"></p>
    <div class="price">${ok ? priceHTML(p) : `<div class="pr"><span class="${lang === 'en' ? 'pr-en en' : 'pr-ar'}">${u('soon')}</span></div>`}</div>
    <button class="btn neon" ${ok ? '' : 'disabled'} data-add="${p.id}">${u('add')}</button>
    <button class="btn ghost" ${ok ? '' : 'disabled'} data-now="${p.id}">${u('now')}</button>`;
  c.querySelector('h4').textContent = pname(p); c.querySelector('.desc').textContent = d;
  if (!d) c.querySelector('.desc').remove();
  return c;
}
let promos = [];
const mark = () => { const m = document.createElement('span'); m.className = 'pmark'; return m; };
function render() {
  promos = [];
  document.querySelectorAll('.products').forEach(box => {
    box.innerHTML = '';
    (groups[box.dataset.section] || []).forEach(g => {
      const sm = mark(); box.appendChild(sm);
      const t = lang === 'en' ? (g.title_en || g.title) : (g.title || g.title_en);
      if (t) { const h = document.createElement('h4'); h.className = 'group-title'; h.textContent = t; box.appendChild(h); }
      if (!g.items.length && t) { const e = document.createElement('p'); e.className = 'group-empty'; e.textContent = lang === 'en' ? 'Products coming soon' : 'منتجات قريباً'; box.appendChild(e); }
      g.items.forEach(p => box.appendChild(cardHTML(p)));
      const em = mark(); box.appendChild(em);
      const pr = g.promo, pt = pr && pr.on ? (lang === 'en' ? (pr.text_en || pr.text) : (pr.text || pr.text_en)) : '';
      if (pt) promos.push({ s: sm, e: em, text: pt, key: pt });
    });
  });
  updateCloud();
}
function draw() {
  const ids = Object.keys(cart); let total = 0, count = 0;
  $('#cartItems').innerHTML = ids.length ? '' : `<p>${tr('السلة فارغة')}</p>`;
  ids.forEach(id => {
    const p = products[id], q = cart[id]; total += eff(p) * q; count += q;
    const r = document.createElement('div'); r.className = 'row';
    r.innerHTML = `<span></span><span class="qty"><button data-d="-1" data-id="${id}">−</button> <b class="en">${q}</b> <button data-d="1" data-id="${id}">+</button></span>`;
    r.firstChild.textContent = pname(p); $('#cartItems').appendChild(r);
  });
  $('#cartTotal').innerHTML = totalHTML(total); $('#cartCount').textContent = count;
}
function applyLang() {
  const h = document.documentElement; h.lang = lang; h.dir = lang === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-en]').forEach(el => { if (el._ar === undefined) el._ar = el.innerHTML; el.innerHTML = lang === 'en' ? el.dataset.en : el._ar; });
  document.querySelectorAll('body *').forEach(el => {
    if (el.children.length || el.closest('.products,#cartItems,.more,.cloud,script,svg,[data-en]')) return;
    const t = el.textContent.trim();
    if (el._ar === undefined && EN[t]) el._ar = t;
    if (el._ar !== undefined) el.textContent = lang === 'en' ? EN[el._ar] : el._ar;
  });
  document.querySelectorAll('#langBtn,#langBtn2').forEach(b => b.textContent = lang === 'en' ? 'عربي' : 'English');
  $('#chatMsg').placeholder = u('ph');
  render(); draw(); renderMore();
}
const line = (p, q) => `• ${pname(p)} × ${q} = ${eff(p) * q} ${u('cur')}`;
const wa = text => window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank');
const toggle = on => { $('#drawer').classList.toggle('on', on); $('#overlay').classList.toggle('on', on); $('#drawer').setAttribute('aria-hidden', !on); };

document.addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.add) { cart[t.dataset.add] = (cart[t.dataset.add] || 0) + 1; draw(); toggle(true); }
  if (t.dataset.now) wa(`${u('hi')}\n${line(products[t.dataset.now], 1)}`);
  if (t.dataset.d) { const id = t.dataset.id; cart[id] += +t.dataset.d; if (cart[id] <= 0) delete cart[id]; draw(); }
});
$('#cartBtn').onclick = () => toggle(true);
$('#closeCart').onclick = $('#overlay').onclick = () => toggle(false);
$('#langBtn').onclick = $('#langBtn2').onclick = e => { e.preventDefault(); lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); };
$('#sendOrder').onclick = () => {
  const ids = Object.keys(cart); if (!ids.length) return;
  const total = ids.reduce((s, id) => s + eff(products[id]) * cart[id], 0);
  wa(`${u('hi')}\n${ids.map(id => line(products[id], cart[id])).join('\n')}\n\n${u('tot')}: ${total} ${u('cur')}`);
};
const sendChat = () => { const m = $('#chatMsg').value.trim(); wa(u('chat') + m); $('#chatMsg').value = ''; };
$('#chatSend').onclick = sendChat;
$('#chatMsg').addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
load().then(draw);

// إظهار القسم (والقسم الأب) ثم الانتقال إليه
const gatedAll = [...document.querySelectorAll('#about,#products,#services,#identity,#features,.branch,.products')];
const setHH = () => document.documentElement.style.setProperty('--hh', document.querySelector('.nav').offsetHeight + 'px');
function setActive(id) { document.querySelectorAll('.ddb').forEach(b => b.classList.toggle('active', b.dataset.sec === id)); }
// الانتقال المباشر للقسم + إغلاق أي قسم مفتوح آخر (حتى داخل نفس القسم) + تنشيط عنوان القسم في الهيدر
function reveal(id, sel) {
  const el = document.getElementById(id); if (!el) return;
  const keep = new Set(); for (let n = el; n && n !== document.body; n = n.parentElement) keep.add(n);
  if (el.classList.contains('branch')) keep.add(el.nextElementSibling);
  if (id === 'products') { const c = document.getElementById('care'); keep.add(c); keep.add(c.nextElementSibling); }
  gatedAll.forEach(g => g.classList.toggle('gated', !keep.has(g)));
  document.querySelectorAll('.sel').forEach(x => x.classList.remove('sel'));
  if (sel) el.classList.add('sel');
  const sec = el.closest('section[id]'); setActive(sec && sec.id);
  curSec = sec ? sec.id : 'products'; curBranch = el.classList.contains('branch') ? id : (curSec === 'products' ? 'care' : null); renderMore();
  const go = () => { setHH(); el.scrollIntoView({ behavior: 'instant', block: 'start' }); };
  go(); requestAnimationFrame(go);
}
const menu = $('#menu'), dds = [...document.querySelectorAll('.dd')];
const closeDD = () => dds.forEach(d => d.classList.remove('open'));
function openDD(sec) {   // يفتح شريط الأقسام ثم القائمة الداخلية للقسم الرئيسي
  menu.classList.add('open'); $('#burger').setAttribute('aria-expanded', true);
  const d = dds.find(x => x.querySelector('.ddb').dataset.sec === sec); if (!d) return;
  closeDD(); d.classList.add('open'); requestAnimationFrame(placeMenu);
}
function placeMenu() {
  const d = dds.find(x => x.classList.contains('open')); if (!d || innerWidth > 900) return;
  const m = d.querySelector('.dd-menu'), b = d.querySelector('.ddb').getBoundingClientRect(), n = document.querySelector('.nav').getBoundingClientRect();
  m.style.top = n.bottom + 'px'; m.style.right = 'auto';
  m.style.left = Math.max(8, Math.min(b.left, innerWidth - m.offsetWidth - 8)) + 'px';
}
$('#burger').onclick = () => { const o = menu.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); if (!o) closeDD(); };
dds.forEach(d => d.querySelector('.ddb').onclick = () => {
  closeDD(); d.classList.add('open');   // الضغط على عنوان رئيسي يُظهر أقسامه الداخلية دائماً
  reveal(d.querySelector('.ddb').dataset.sec); placeMenu();
});
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault(); reveal(a.getAttribute('href').slice(1), true); closeDD();
}));
addEventListener('scroll', placeMenu, { passive: true }); menu.addEventListener('scroll', placeMenu, { passive: true });
document.addEventListener('click', e => { if (!e.target.closest('.dd')) closeDD(); });

const closeSplash = () => { $('#splash').classList.add('hide'); setTimeout(() => $('#splash').remove(), 700); };
$('#enter').onclick = closeSplash; setTimeout(() => $('#splash') && closeSplash(), 6000);
addEventListener('scroll', () => document.querySelector('.nav').classList.toggle('compact', scrollY > 120), { passive: true });

// تمييز القسم المفتوح (ظل) حسب موضع التمرير
const spyIds = ['about', 'products', 'services', 'identity', 'features', 'contact'];
let spyLast = null;
function spy() {
  let cur = null;
  spyIds.forEach(id => { const el = document.getElementById(id), r = el && el.getBoundingClientRect(); if (el && el.offsetParent !== null && r.top <= 190 && r.bottom > 190) cur = id; });
  if (cur === spyLast) return; spyLast = cur;
  document.querySelectorAll('.ddb').forEach(b => b.classList.toggle('active', b.dataset.sec === cur));
  const a = document.querySelector('.ddb.active');
  if (a && menu.scrollWidth > menu.clientWidth) {
    const ar = a.getBoundingClientRect(), sr = menu.getBoundingClientRect();
    menu.scrollBy({ left: ar.left + ar.width / 2 - (sr.left + sr.width / 2) });
  }
}
addEventListener('scroll', spy, { passive: true }); spy();

// ===== سحابة ترويجية عائمة على اليسار: تظهر مع المجموعة/القسم الذي يتصفحه العميل =====
const dismissed = new Set(); let cloudKey = null;
const cloud = document.createElement('div'); cloud.id = 'cloud'; cloud.className = 'cloud';
cloud.innerHTML = '<button class="cx" type="button" aria-label="×">✕</button><span class="ct"></span><i class="t1"></i><i class="t2"></i>';
document.body.appendChild(cloud);
cloud.querySelector('.cx').onclick = () => { dismissed.add(cloudKey); cloud.classList.remove('on'); };
function updateCloud() {
  let hit = null; const vh = innerHeight;
  for (const p of promos) {
    if (!p.s.isConnected || p.s.offsetParent === null) continue;
    const a = p.s.getBoundingClientRect(), b = p.e.getBoundingClientRect();
    if (a.top < vh * 0.8 && b.bottom > vh * 0.25) { hit = p; break; }
  }
  if (hit && !dismissed.has(hit.key) && !document.getElementById('splash')) { cloudKey = hit.key; cloud.querySelector('.ct').textContent = hit.text; cloud.classList.add('on'); }
  else cloud.classList.remove('on');
}
addEventListener('scroll', updateCloud, { passive: true }); addEventListener('resize', updateCloud);

// ===== عند نهاية القسم: عناوين باقي الأقسام بشكل مظلل لتشجيع الاستمرار في التصفح =====
const MORE_SECS = [['about', 'من نحن', 'About Us'], ['products', 'منتجاتنا', 'Our Products'], ['services', 'خدماتنا', 'Our Services'], ['identity', 'هويتنا', 'Our Identity'], ['features', 'مميزاتنا', 'Our Features']];
const MORE_BR = [['care', 'العناية الشخصية', 'Oozem Care'], ['hygiene', 'العناية المنزلية', 'Oozem Home Hygiene'], ['auto', 'العناية بالسيارات', 'Oozem Car Care']];
const moreEl = document.createElement('div'); moreEl.className = 'more'; moreEl.id = 'more';
function renderMore() {
  const en = lang === 'en';
  const items = [];
  // الأولوية لأقسام المنتجات (باستثناء القسم الحالي)، ثم باقي الأقسام
  MORE_BR.filter(b => !(curSec === 'products' && b[0] === curBranch)).forEach(b => items.push([b[0], en ? b[2] : b[1], true]));
  MORE_SECS.filter(s => s[0] !== curSec && s[0] !== 'products').forEach(s => items.push([s[0], en ? s[2] : s[1], false]));
  moreEl.innerHTML = `<h3>${en ? 'Keep exploring' : 'تابع التصفح'}</h3><div class="more-list"></div>`;
  const list = moreEl.querySelector('.more-list');
  items.forEach(([id, label, br]) => {
    const a = document.createElement('a'); a.href = '#' + id; a.className = 'more-item'; a.textContent = label;
    a.onclick = e => { e.preventDefault(); e.stopPropagation(); reveal(id, br); closeDD(); if (!br) openDD(id); };
    list.appendChild(a);
  });
  const sec = document.getElementById(curSec); if (sec) sec.after(moreEl);
}
renderMore();

if (location.hash.length > 1) reveal(location.hash.slice(1));

// ===== عناوين الأقسام الرئيسية (مثل منتجاتنا) قابلة للضغط لإظهار الأقسام الداخلية =====
let tmenu = null;
const closeTitleMenu = () => { if (tmenu) { tmenu.remove(); tmenu = null; } };
document.querySelectorAll('section[id] > h2').forEach(h => {
  h.classList.add('clickable');
  h.onclick = e => {
    e.stopPropagation();
    const same = tmenu && tmenu._h === h; closeTitleMenu(); if (same) return;
    const src = document.querySelector(`.ddb[data-sec="${h.parentElement.id}"]`); if (!src) return;
    const m = document.createElement('div'); m.className = 'dd-menu tmenu'; m._h = h;
    src.parentElement.querySelectorAll('.dd-menu a').forEach(a => {
      const c = a.cloneNode(true);
      c.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); closeTitleMenu(); reveal(a.getAttribute('href').slice(1), true); };
      m.appendChild(c);
    });
    document.body.appendChild(m); tmenu = m;
    const r = h.getBoundingClientRect();
    m.style.top = (r.bottom + 6 + m.offsetHeight > innerHeight ? Math.max(8, r.top - m.offsetHeight - 6) : r.bottom + 6) + 'px';
    m.style.left = Math.max(8, Math.min(r.left + r.width / 2 - m.offsetWidth / 2, innerWidth - m.offsetWidth - 8)) + 'px';
  };
});
document.addEventListener('click', closeTitleMenu); addEventListener('scroll', closeTitleMenu, { passive: true });

// صورة الهيرو من لوحة التحكم (content/settings.json). إن لم توجد تبقى الزجاجة الافتراضية
fetch('content/settings.json').then(r => r.ok ? r.json() : null).then(s => {
  if (!s || !s.hero_image) return;
  const i = $('#heroImg');
  i.onload = () => { i.classList.add('on'); const b = document.querySelector('.bottle'); if (b) b.style.display = 'none'; };
  i.src = s.hero_image;
}).catch(() => {});
