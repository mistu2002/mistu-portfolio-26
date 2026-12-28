/* Learn Next Door interactive showcase. Loaded by index.html. */
{
const BASE = new URL("assets/", document.currentScript.src);
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

const ICONS = {
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3 2.700 3 5.500"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
  tune: '<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.500" cy="7" r="2.300"/><circle cx="8.500" cy="17" r="2.300"/>',
  left: '<path d="M20 12H4M10 6l-6 6 6 6"/>', right: '<path d="M4 12h16M14 6l6 6-6 6"/>', chev: '<path d="m9 5 7 7-7 7"/>',
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M10 20v-5h4v5"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c.6-4 3.500-6 7.500-6s6.900 2 7.500 6"/>',
  wand: '<path d="m4 20 10-10M12.500 8.500l3 3M17 3v4M15 5h4M20 11v3M18.500 12.500h3"/>',
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<circle cx="12" cy="12" r="8.500"/><path d="M12 8v8M8 12h8"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 11.500 2.200 2.200L15 10"/>',
  help: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="2"/><rect x="17" y="13" width="4" height="6" rx="2"/>',
  play: '<path d="M8 5.500v13l10.500-6.500z"/>', stop: '<rect x="7" y="7" width="10" height="10" rx="1.500"/>',
  full: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>', id: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.500" cy="11" r="2"/><path d="M5.500 16c.5-1.500 1.500-2 3-2s2.500.5 3 2M14 10h4M14 14h4"/>',
  tag: '<path d="M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8z"/><circle cx="8.500" cy="8.500" r="1.200"/>',
  chat: '<path d="M4 20l1.500-4.500A8 8 0 1 1 8.700 18.500z"/>'
};
const i = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- Logo, from the brand vector. The leaf is its own shape so it can swing. ---------- */
const CAP = "M1208 447V505C1208 505 1068.900 473.800 1068.900 473.800 971 259 755 263 755 263S539 259 441 474L210 376 755 127 1300 376 1241 401C1229 405 1208 420 1208 447Z";
const CAP_BODY = "M1137 445 1069 474C971 259 755 263 755 263S539 259 441 474L210 376 755 127 1300 376 1241 401C1241 401 1208 414 1208 447V470H1174V457C1173 433 1140 444 1137 445Z";
const TASSEL = "M1174 440V504.600C1174 504.600 1173.800 518 1166 528.500 1160 535 1156.800 543 1156.800 552 1156.800 559 1159 566 1163 571.600 1170.700 583 1165.700 605 1165.700 605L1144.300 688.600S1173 692.600 1191 692.600 1238 688.600 1238 688.600L1216.500 605S1211.600 583 1219 571.600C1223 566 1225.500 559 1225.500 552 1225.500 543 1222 535 1216 528.500 1208.500 518 1208.500 504.600 1208.500 504.600V440Z";
const FRAME = "M458.500 1084.300 455.800 593.800C455.800 556.400 464 519.300 480.800 485 561 308.600 746.600 313.600 755.600 313.900 768.700 313.500 948.300 310.800 1027.600 485 1044.200 519.300 1052.500 556.400 1052.500 593.800L1049.900 1084.300H852V1022.700H989.300L985.400 586C985.600 533 962.300 479 923.200 439.400 855.500 371 764 371.600 753.500 371.900 742.600 371.600 662 371.300 596.200 429.100 545 480 521 533 521 586L522 1084.300Z";
const LEAF = "M737.400 772.400C748.300 772.400 757 785.700 757 802S748.300 831.900 737.400 831.900 717.600 818.500 717.600 802 726.400 772.400 737.400 772.400ZM560 440 601 426.200C601 426.200 758.500 412.800 796.400 567.500 801 586.200 803 605.400 803 624.600V1178.300L460.700 1085.400 456 594C456 540 490 470 560 440Z";
const OPENING = "M521 1084 520 586C520 533 545 480 596 429 662 371 742 371.600 753 372 764 371.600 855 371 923 439 962 479 985.600 533 985.400 586L989 1084Z";
const box = 'viewBox="200 110 1110 1080" aria-hidden="true"';
const smallLogo = (ink = "#3f3590") => `<svg ${box}><path fill="#ee9a55" d="${CAP_BODY}"/><path fill="#ee9a55" d="${TASSEL}"/><path fill="${ink}" d="${FRAME}"/><path fill="${ink}" fill-rule="evenodd" d="${LEAF}"/></svg>`;

/* ---------- Class art. Add a name here once assets/<name>.webp exists, and it replaces the illustrated tile. ---------- */
const PHOTOS = Object.fromEntries(["dance", "tabla", "abacus", "guitar", "yoga", "racket", "palette", "chess", "pot", "mic"].map(k => [k, `${BASE}${k}.webp`]));
const art = k => `<svg class="art" viewBox="0 0 64 64" aria-hidden="true">${CLASS_ICONS[k]}</svg>`;
const coin = (k, w, extra = "") => `<span class="coin" style="width:${w}px;height:${w}px;${extra}">${art(k)}</span>`;
const picture = (k, label = "", more = "") => `<span class="thumb ${more} ${PHOTOS[k] ? "photo" : ""}" ${PHOTOS[k] ? `style="background-image:url(${PHOTOS[k]})"` : ""}>${PHOTOS[k] ? "" : art(k)}${label}</span>`;

/* ---------- Sample classes ---------- */
const C = [
  { n: "Classical Bharatanatyam", k: "dance", cat: "Performing Arts", type: "Regular", off: "Free Trial", when: "Mon, Wed, Fri", p: 2000, km: .4, a: -62 },
  { n: "Hindustani Vocals", k: "mic", cat: "Performing Arts", type: "Regular", off: "Free Trial", when: "Mon, Wed, Fri", p: 2000, km: 1.2, a: 18 },
  { n: "Abacus Maths", k: "abacus", cat: "Brain Boost", type: "Regular", off: "Free Trial", when: "Mon, Wed, Fri", p: 2000, km: 1.7, a: 168 },
  { n: "Badminton", k: "racket", cat: "Sports Lab", type: "Course", off: "Early Bird", when: "3 months", p: 1600, was: 2000, km: 2.3, a: -22 },
  { n: "Sketching Pro", k: "palette", cat: "Art & Craft", type: "Course", when: "1 month", p: 3500, km: 2.6, a: 120 },
  { n: "Chess Weekend", k: "chess", cat: "Brain Boost", type: "Workshop", off: "Early Bird", when: "30 May", p: 800, was: 1200, km: 3.1, a: -128 },
  { n: "Guitar Basics", k: "guitar", cat: "Performing Arts", type: "Regular", when: "Tue, Thu", p: 1500, km: 3.7, a: 46 },
  { n: "Pottery Morning", k: "pot", cat: "Art & Craft", type: "Workshop", when: "6 June", p: 900, km: 4.2, a: 152 },
  { n: "Yoga", k: "yoga", cat: "Sports Lab", type: "Regular", when: "Tue, Thu", p: 1200, km: 4.7, a: -92 }
];
const rs = n => "₹" + Number(n).toLocaleString("en-IN");
const tag = o => o ? `<span class="t ${o === "Free Trial" ? "trial" : "bird"}">${o}</span>` : "";
const cost = c => `<span class="price ${c.off ? "deal" : ""}">${c.was ? `<s>${rs(c.was)}</s> ` : ""}${rs(c.p)}${c.type === "Regular" ? "/m" : ""}</span>`;
const thumb = c => picture(c.k, `<span class="t">${c.type}</span>`);

/* ---------- Deck ---------- */
const track = $("track"), slides = [...track.children];
let cur = 0;
const enter = {}, leave = {};
$("prev").innerHTML = i("left"); $("next").innerHTML = i("right"); $("full").innerHTML = i("full");
$("dots").innerHTML = slides.map((s, n) => `<button aria-label="Slide ${n + 1}, ${s.getAttribute("aria-label")}"></button>`).join("");
const go = n => { if (loopT) loopStop(); track.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, n)) * track.clientWidth, behavior: calm ? "auto" : "smooth" }); };
function mark(n, first) {
  if (n === cur && !first) return;
  leave[slides[cur].id]?.();
  cur = n;
  [...$("dots").children].forEach((b, k) => b.setAttribute("aria-current", k === n));
  slides.forEach((s, k) => s.inert = k !== n);
  $("prev").disabled = !n; $("next").disabled = n === slides.length - 1;
  enter[slides[n].id]?.();
}
track.addEventListener("scroll", () => mark(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
$("prev").onclick = () => go(cur - 1); $("next").onclick = () => go(cur + 1);
[...$("dots").children].forEach((b, n) => b.onclick = () => go(n));
if (!document.fullscreenEnabled) $("full").hidden = true;
$("full").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
addEventListener("keydown", e => {
  if (e.target.matches?.("input") || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(cur + 1); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(cur - 1); }
});

/* Every stage is designed at one size, then scaled to the room it has. */
let shape = "";
const tight = id => $(id).closest(".fit").classList.contains("tight");
function fit() {
  let now = "";
  document.querySelectorAll(".fit").forEach(el => {
    const box = el.parentElement, W = box.clientWidth, H = box.clientHeight;
    const [l, p] = [el.dataset.l, el.dataset.p].map(d => { const [w, h, max] = d.split(",").map(Number); return { w, max, s: Math.min(W / w, H / h, 1.5) }; });
    const t = p.s > l.s * (l.s < .7 ? 1.05 : el.dataset.stack || 1.5), { w, max, s } = t ? p : l; // stack only when it is clearly larger
    el.classList.toggle("tight", t); now += +t;
    el.style.width = w + "px"; el.style.height = Math.min(max, H / s) + "px"; el.style.setProperty("--s", s);
  });
  if (now !== shape) { shape = now; drawMap(); drawLoop(); drawLive(); }
  track.scrollTo({ left: cur * track.clientWidth, behavior: "auto" });
}

/* ---------- 1. Door ---------- */
const coins = [["guitar", -330, -190, -14], ["tabla", 330, -170, 12], ["racket", 385, 30, -10], ["palette", -385, 10, 8], ["chess", -300, 190, -8], ["dance", 320, 200, 10]];
$("door").innerHTML = `<svg ${box}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdca3"/><stop offset="1" stop-color="#ffb14d"/></linearGradient></defs>
  <path class="glow" fill="url(#g)" d="${OPENING}"/><path fill="#fff" d="${FRAME}"/><path fill="#f0a567" d="${CAP_BODY}"/><path class="tassel" fill="#f0a567" d="${TASSEL}"/></svg>
  ${coins.map(([k, x, y, r], n) => coin(k, 96, `--x:${x / 9}cqw;--y:${y / 6}cqh;--r:${r}deg;--d:${n * .06}s`)).join("")}
  <svg class="leaf" ${box}><path fill="#fff" fill-rule="evenodd" d="${LEAF}"/></svg>`;
let doorTimer;
function open() {
  const d = $("door");
  if (d.classList.contains("open")) return go(1);
  d.classList.add("knock");
  setTimeout(() => { d.classList.remove("knock"); d.classList.add("open"); $("knock").textContent = "Come on in"; }, calm ? 0 : 360);
  doorTimer = setTimeout(() => cur === 0 && go(1), 2600);
}
$("door").onclick = $("knock").onclick = open;
leave["s-door"] = () => { clearTimeout(doorTimer); setTimeout(() => { $("door").classList.remove("open"); $("knock").textContent = "Knock knock"; }, 500); };

/* ---------- 2. Nearby ---------- */
const reach = km => 9 + km / 5 * 37; // percent of the map, from the centre
function drawMap() {
  $("map").innerHTML = `<div class="reach" id="reach"></div>` + [1, 3, 5].map(k => `<div class="ring" style="width:${reach(k) * 2}%;height:${reach(k) * 2}%"><span>${k} km</span></div>`).join("")
    + `<div class="you" title="You">${smallLogo("#fff")}</div>`
    + C.map((c, n) => { const r = reach(c.km), a = c.a * Math.PI / 180; return `<div class="pin ${c.a < 0 && c.km < 4.5 ? "up" : ""}" data-n="${n}" style="left:${50 + r * Math.cos(a)}%;top:${50 + r * Math.sin(a)}%">${coin(c.k, tight("map") ? 50 : 68)}<b>${c.n.replace("Classical ", "")}<small>${c.km} km</small></b></div>`; }).join("");
  near();
}
function near() {
  const km = +$("km").value, on = C.filter(c => c.km <= km);
  $("km").style.setProperty("--p", (km - .2) / 4.8 * 100 + "%");
  $("kmOut").textContent = km.toFixed(1) + " km";
  const r = $("reach"); r.style.width = r.style.height = reach(km) * 2 + "%";
  document.querySelectorAll(".pin").forEach(p => { p.classList.toggle("on", C[p.dataset.n].km <= km); p.classList.toggle("last", C[p.dataset.n] === on.at(-1)); });
  $("found").textContent = !on.length ? "Nothing yet. Keep going." : on.length === 1 ? "One class, and it's Bharatanatyam." : on.length === C.length ? `All ${on.length} of them. And you said there was nothing to do here.` : `${on.length} classes. The newest find is ${on.at(-1).n}.`;
}
$("km").oninput = near;

/* ---------- 3. Learner phone ---------- */
const app = $("app"), blank = () => ({ type: "All", off: "All", cat: "All", km: 5, sort: "Nearest first" });
let S = { view: "home", q: "", f: blank(), draft: blank(), pane: "Class type", c: C[0], batch: "Morning Beginners", sent: 0 };
const STEPS = [["home", "See what's nearby", "home", "Nearby"], ["browse", "Browse everything", "list", "Browse"], ["filter", "Narrow it down", "tune", "Filter"], ["class", "Pick a batch", "cal", "Pick"], ["chat", "Say hi on WhatsApp", "chat", "Say hi"]];
const PANES = { "Class type": ["type", ["All", "Regular", "Workshop", "Course"]], Discount: ["off", ["All", "Early Bird", "Free Trial"]], Category: ["cat", ["All", "Performing Arts", "Brain Boost", "Art & Craft", "Sports Lab"]], Distance: ["km"], "Sort by": ["sort", ["Nearest first", "Price, low to high"]] };
const dirty = (f, k) => f[k] !== blank()[k];
const hits = f => C.filter(c => (f.type === "All" || c.type === f.type) && (f.off === "All" || c.off === f.off) && (f.cat === "All" || c.cat === f.cat) && c.km <= f.km && c.n.toLowerCase().includes(S.q.toLowerCase())).sort((a, b) => f.sort[0] === "N" ? a.km - b.km : a.p - b.p);
const top = `<div class="top"><span class="logo">${smallLogo()}<span>Learn <b>Next Door</b></span></span><span class="loc">${i("pin")}Pitampura</span></div>`;
const tabs = v => `<div class="tabs"><button data-go="home" class="${v === "home" ? "on" : ""}">${i("home")}Home</button><button data-go="browse" class="${v === "browse" ? "on" : ""}">${i("list")}Browse</button></div>`;
const card = c => `<button class="card" data-class="${C.indexOf(c)}">${thumb(c)}<h3>${c.n}</h3><span class="ts">${tag(c.off) || `<span class="t">${c.cat}</span>`}</span><span class="meta">${i("cal")}${c.when}</span>${cost(c)}</button>`;
const row = (t, type) => `<div class="rowh">${t}<button data-type="${type}">See all ${i("right")}</button></div><div class="cards">${C.filter(c => c.type === type).map(card).join("")}</div>`;
const items = () => hits(S.f).map(c => `<button class="item" data-class="${C.indexOf(c)}">${thumb(c)}<span><h3>${c.n}</h3><span class="ts">${tag(c.off)}</span><span class="meta">${i("cal")}${c.when}</span><span class="meta">${i("pin")}${c.km} km from you</span>${cost(c)}</span><span class="go">${i("chev")}</span></button>`).join("")
  || `<div class="empty"><p>No classes found. Try a wider radius, or clear the filters.</p><button class="pbtn" style="padding:0 18px" data-clear>Clear filters</button></div>`;
const showN = n => `Show ${n} ${n === 1 ? "class" : "classes"}`;
const VIEWS = {
  home: () => `${top}<div class="scroll"><button class="hero" data-class="0"><div><h3>Classical Bharatanatyam</h3><span class="ts">${tag("Free Trial")}<span class="t">Regular</span></span><span>Mon, Wed, Fri &nbsp; ₹2,000/m</span></div></button>
    <div class="band">Your next skill is just around the corner<ul><li>${i("pin")}Hyperlocal</li><li>${i("shield")}Verified teachers</li><li>${i("search")}Free to browse</li></ul></div>
    ${row("Regular classes near you", "Regular")}${row("Courses near you", "Course")}${row("Workshops near you", "Workshop")}</div>${tabs("home")}`,
  browse: () => { const n = Object.keys(blank()).filter(k => dirty(S.f, k)).length; return `${top}<div class="scroll"><div class="find"><label>${i("search")}<input id="q" placeholder="Search" aria-label="Search classes" value="${esc(S.q)}" autocomplete="off"></label><button data-go="filter" aria-label="Filters">${i("tune")}${n ? `<em>${n}</em>` : ""}</button></div>
    <div class="seg">${["All", "Regular", "Course", "Workshop"].map(t => `<button data-type="${t}" class="${S.f.type === t ? "on" : ""}">${t}</button>`).join("")}</div><div id="items">${items()}</div></div>${tabs("browse")}`; },
  filter: () => { const [k, opts] = PANES[S.pane], f = S.draft, n = hits(f).length; return `<div class="top"><button class="back" data-go="browse">${i("left")}Filter</button></div><div class="filter"><div>${Object.keys(PANES).map(p => `<button data-pane="${p}" class="${p === S.pane ? "on" : ""} ${dirty(f, PANES[p][0]) ? "has" : ""}">${p}</button>`).join("")}</div>
    <div>${opts ? opts.map(o => `<button data-set="${esc(o)}" class="${f[k] === o ? "on" : ""}"><span class="radio"></span>${esc(o)}</button>`).join("") : `<label style="padding:8px"><b id="fkm">${f.km} km</b><input type="range" id="fr" min="0.5" max="5" step="0.1" value="${f.km}" aria-label="Distance" style="--p:${(f.km - .5) / 4.5 * 100}%"></label>`}</div></div>
    <div class="foot"><button class="pbtn" data-apply><span id="fn">${showN(n)}</span></button><button class="pbtn alt" data-reset>Clear all</button></div>`; },
  class: () => { const c = S.c, reg = c.type === "Regular", trial = c.off === "Free Trial"; return `<div class="top"><button class="back" data-go="browse">${i("left")}Back</button></div><div class="scroll dt">${picture(c.k, `<span class="t">${c.type}</span>${c.off === "Early Bird" ? `<span class="t bird">Early Bird</span>` : ""}`, "shot")}
    <h3>${c.n}</h3><span class="ts"><span class="t">${c.cat}</span></span><p>Small groups, a patient teacher, and nobody judging your first day.</p>
    ${trial ? `<button class="pill" data-sheet>${i("wand")}Free trial available for 1 batch</button>` : ""}<div class="meta">${i("pin")}Community hall, ${c.km} km from you</div>
    ${reg ? `<div class="rowh" style="font-size:14px">Select a class that suits you</div>` + ["Morning Beginners", "Evening Advanced", "Weekend Kids"].map((b, n) => `<div class="batch ${trial && !n ? "trial" : ""}"><h4>${b}${trial && !n ? tag("Free Trial") : ""}</h4><span class="meta">${i("cal")}${["Mon, Wed, Fri", "Tue, Thu", "Sat, Sun"][n]} &nbsp;${i("clock")}${["7:00 to 8:30 am", "6:00 to 7:30 pm", "10:00 to 11:00 am"][n]}</span><span class="meta"><span class="ok">${i("shield")}</span>Meera Sharma</span><footer><span class="price">${rs(c.p)}/m</span><button class="pbtn" data-chat="${b}">I'm Interested</button></footer></div>`).join("")
      : `<div class="batch ${c.off ? "trial" : ""}"><span class="meta">${i("cal")}${c.when}</span><span class="meta">${i("clock")}7:00 to 8:30 am</span><span class="meta"><span class="ok">${i("shield")}</span>Meera Sharma</span><footer>${cost(c)}<button class="pbtn" data-chat="">I'm Interested</button></footer></div>`}</div>`; },
  chat: () => { const m = `Hi! I found your class on LearnNextDoor and I'm interested in <b>${S.c.n}${S.batch ? `, ${S.batch}` : ""}</b>. Could you please share more details?`; return `<div class="wahead"><button data-go="class" aria-label="Back">${i("left")}</button><span>Meera Sharma<small>${S.c.n}</small></span></div>
    <div class="wa">${S.sent ? `<div class="msg">${m}</div><button class="pbtn send" style="flex:none" data-restart>Sent. Find another?</button>` : `<div class="draft">${m}</div><button class="pbtn send" style="flex:none" data-send>${i("chat")}Send</button>`}</div>`; }
};
const SHEET = `<div class="sheet" data-close><div><h3>Free trial, the small print<button data-close aria-label="Close">${i("x")}</button></h3><ul><li>One free class per learner, per teacher</li><li>Only on the batches the teacher picks</li><li>No payment for the trial class</li><li>Confirm your slot on WhatsApp</li></ul></div></div>`;
const bar = `<div class="bar"><b>9:41</b><i class="island"></i><svg viewBox="0 0 66 14" width="62" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8.500" width="3" height="4.500" rx="1"/><rect x="4.700" y="6" width="3" height="7" rx="1"/><rect x="9.400" y="3.500" width="3" height="9.500" rx="1"/><rect x="14.100" y="1" width="3" height="12" rx="1"/><path d="M29.500 13l2.300-2.800a3.600 3.600 0 0 0-4.600 0z"/><rect x="42.500" y="3" width="15" height="8" rx="2.200"/><rect x="63" y="5" width="1.800" height="4" rx=".9" opacity=".5"/></g><path d="M22 5.200a11 11 0 0 1 15 0M24.700 8a7 7 0 0 1 9.600 0" fill="none" stroke="currentColor" stroke-width="1.900"/><rect x="40.500" y="1" width="21" height="12" rx="3.800" fill="none" stroke="currentColor" opacity=".5"/></svg></div>`;
app.innerHTML = `${bar}<div class="views" id="views"></div><i class="homebar"></i>`;
const views = $("views"), screen = () => views.querySelector(".view:not(.old)");

/* Screens move like iOS: push for a deeper screen, pop to come back, a rising sheet for filters, a soft fade between tabs. */
const DEPTH = { home: 0, browse: 0, filter: 1, class: 1, chat: 2 };
let shown = null;
function slide(el, from, to, front) {
  el.style.zIndex = front ? 2 : 1;
  return el.animate([from, to], { duration: 560, easing: "cubic-bezier(.32,.72,0,1)", fill: "both" });
}
function render(move) {
  const now = screen();
  if (now && !move) {
    const y = now.querySelector(".scroll")?.scrollTop;
    now.innerHTML = VIEWS[S.view]();
    if (y) now.querySelector(".scroll").scrollTop = y;
  } else {
    views.querySelectorAll(".old").forEach(o => o.remove());
    const el = document.createElement("div");
    el.className = "view"; el.innerHTML = VIEWS[S.view]();
    views.append(el);
    if (now) {
      now.classList.add("old"); now.inert = true;
      if (calm) now.remove();
      else {
        const up = DEPTH[S.view] - DEPTH[shown], rise = S.view === "filter" || (shown === "filter" && up < 0);
        const off = { transform: rise ? "translateY(100%)" : "translateX(100%)" }, rest = { transform: "none", filter: "none" };
        const back = rise ? { transform: "scale(.94)", filter: "brightness(.7)" } : { transform: "translateX(-28%)", filter: "brightness(.8)" };
        let done;
        if (!up) { slide(now, { opacity: 1 }, { opacity: 0 }); done = slide(el, { opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }, true); }
        else if (up > 0) { slide(now, rest, back); done = slide(el, off, rest, true); }
        else { slide(el, back, rest); done = slide(now, rest, off, true); }
        done.onfinish = () => { now.remove(); el.getAnimations().forEach(a => a.cancel()); };
      }
    }
    shown = S.view;
  }
  app.classList.toggle("green", S.view === "chat");
  const n = STEPS.findIndex(s => s[0] === S.view);
  [...$("steps").children].forEach((li, k) => { li.classList.toggle("on", k === n); li.classList.toggle("did", k < n); li.firstChild.toggleAttribute("aria-current", k === n); });
}
$("steps").innerHTML = STEPS.map(([v, t, icon, short]) => `<li><button data-step="${v}"><span>${i(icon)}</span><b>${t}</b><em>${short}</em></button></li>`).join("");
function show(v) { if (v === S.view && shown) return; if (v === "filter") S.draft = { ...S.f }; if (v === "chat") S.sent = 0; S.view = v; render(true); }
function closeSheet() {
  const s = screen().querySelector(".sheet"); if (!s || s.classList.contains("bye")) return;
  s.classList.add("bye"); setTimeout(() => s.remove(), calm ? 0 : 300);
}
function tap(t) {
  const b = t.closest("button,[data-close]"); if (!b || !screen().contains(b)) return;
  const d = b.dataset;
  if (d.go) show(d.go);
  else if (d.class) { S.c = C[d.class]; show("class"); }
  else if (d.type) { S.f.type = d.type; S.view === "browse" ? render() : show("browse"); }
  else if (d.pane) { S.pane = d.pane; render(); }
  else if (d.set) { S.draft[PANES[S.pane][0]] = d.set; render(); }
  else if ("apply" in d) { S.f = { ...S.draft }; show("browse"); }
  else if ("reset" in d) { S.draft = blank(); render(); }
  else if ("clear" in d) { S.f = blank(); S.q = ""; render(); }
  else if ("sheet" in d) screen().insertAdjacentHTML("beforeend", SHEET);
  else if ("close" in d) { if (b === t || b.matches("button")) closeSheet(); }
  else if ("chat" in d) { S.batch = d.chat; show("chat"); }
  else if ("send" in d) { S.sent = 1; render(); }
  else if ("restart" in d) show("home");
}
app.addEventListener("click", e => { if (e.isTrusted) halt(); tap(e.target); });
app.addEventListener("input", e => {
  if (e.isTrusted) halt();
  const at = s => screen().querySelector(s);
  if (e.target.id === "q") { S.q = e.target.value; at("#items").innerHTML = items(); }
  if (e.target.id === "fr") { S.draft.km = +e.target.value; at("#fkm").textContent = S.draft.km + " km"; e.target.style.setProperty("--p", (S.draft.km - .5) / 4.5 * 100 + "%"); at("#fn").textContent = showN(hits(S.draft).length); }
});
$("steps").onclick = e => { const v = e.target.closest("button")?.dataset.step; if (v) { halt(); show(v); } };

/* Autoplay presses the same buttons a visitor would. */
let run = 0;
const finger = $("finger"), rest = ms => new Promise(r => setTimeout(r, ms));
const label = on => { $("watch").innerHTML = on ? `${i("stop")}Stop` : `${i("play")}Show me`; };
function halt() { run++; finger.classList.remove("show", "tap"); label(false); }
const SCRIPT = ['.tabs [data-go=browse]', '.find [data-go=filter]', '[data-pane=Discount]', '[data-set="Free Trial"]', '[data-pane=Category]', '[data-set="Performing Arts"]', '[data-apply]', '.item', '.pill', '.sheet h3 button', '.batch .pbtn', '[data-send]'];
function glide(el, by) { // eased scroll, the same in every browser
  if (calm) { el.scrollTop += by; return rest(0); }
  const y = el.scrollTop, t0 = performance.now(), ms = 700;
  return new Promise(done => { const f = t => { const p = Math.min(1, (t - t0) / ms); el.scrollTop = y + by * (1 - (1 - p) ** 3); p < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); setTimeout(done, ms + 200); });
}
async function play() {
  halt(); const me = run; label(true);
  Object.assign(S, { q: "", f: blank(), pane: "Class type" });
  if (S.view === "home") render(); else show("home");
  finger.style.transition = "none"; finger.style.transform = "translate(165px,430px)"; finger.offsetWidth; finger.style.transition = "";
  await rest(700);
  for (const sel of SCRIPT) {
    if (me !== run) return;
    const el = screen().querySelector(sel); if (!el) break;
    const sc = el.closest(".scroll"), k = finger.parentElement;
    const zoom = k.getBoundingClientRect().width / k.offsetWidth;
    if (sc) { const over = (el.getBoundingClientRect().bottom - sc.getBoundingClientRect().bottom) / zoom; if (over > -6) { await glide(sc, over + 40); if (me !== run) return; } }
    const p = k.getBoundingClientRect(), r = el.getBoundingClientRect();
    finger.classList.add("show"); finger.style.transform = `translate(${(r.left + r.width / 2 - p.left) / zoom}px,${(r.top + r.height / 2 - p.top) / zoom}px)`;
    await rest(850); if (me !== run) return;
    finger.classList.add("tap"); el.classList.add("press"); await rest(190); el.classList.remove("press"); if (me !== run) return;
    finger.classList.remove("tap"); tap(el); await rest(sel === ".pill" ? 2000 : 760);
  }
  if (me === run) halt();
}
$("watch").onclick = () => { $("watch").textContent.trim() === "Stop" ? halt() : play(); };
leave["s-learn"] = halt;

/* ---------- 4. Teacher ---------- */
const T = { type: "Regular", n: "Tabla for Beginners", days: [0, 2, 4], p: 1500, deal: false, live: false };
const DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], dealName = () => T.type === "Regular" ? "Free Trial" : "Early Bird";
function drawWizard() {
  $("wizard").innerHTML = `<h3>Create Class</h3>
  <div role="radiogroup" aria-label="Type of class"><p class="lab">Type of class</p><div class="three">${["Regular", "Course", "Workshop"].map(t => `<button type="button" role="radio" data-t="${t}" aria-checked="${T.type === t}"><span class="radio"></span>${t}</button>`).join("")}</div></div>
  <label><span class="lab" style="display:block">Class name</span><input class="field" id="tn" maxlength="28" value="${esc(T.n)}" autocomplete="off"></label>
  <div><p class="lab">Class days</p><div class="days">${DAY.map((d, n) => `<button type="button" data-d="${n}" aria-label="${d}" aria-pressed="${T.days.includes(n)}">${d[0]}</button>`).join("")}</div></div>
  <div class="split"><label><span class="lab" style="display:block">Fee in ₹</span><input class="field" id="tp" inputmode="numeric" maxlength="6" value="${T.p}" autocomplete="off"></label>
  <button type="button" class="sw" role="switch" data-deal aria-checked="${T.deal}">${dealName()}<i></i></button></div>
  <button class="pbtn" id="tgo">${T.live ? "Take it down" : "Publish"}</button>`;
  drawLive();
}
function drawLive() {
  const ok = T.n.trim().length > 2 && T.days.length && +T.p >= 100, days = T.days.length === 7 ? "Every day" : T.days.map(d => DAY[d]).join(", ");
  $("tgo").disabled = !ok && !T.live;
  $("live").innerHTML = `<div class="listing ${T.live ? "up" : ""}">${picture("tabla", `<span class="t">${T.type}</span>`)}${T.live ? '<span class="badge">Live</span>' : ""}<h3>${esc(T.n.trim()) || "Name your class"}</h3>
  <span class="ts">${T.deal ? tag(dealName()) : ""}<span class="t">Performing Arts</span></span><span class="meta">${i("cal")}${days || "Pick a day"}</span><span class="price ${T.deal ? "deal" : ""}">${rs(+T.p || 0)}${T.type === "Regular" ? "/m" : ""}</span></div>`;
  $("liveCap").innerHTML = `${T.live ? "It's up. Your neighbours can see it." : ok ? "Learners see this" : +T.p < 100 ? "Charge at least ₹100. You're worth it." : !T.days.length ? "Pick at least one day." : "It needs a name first."}`;
}
$("wizard").onsubmit = e => { e.preventDefault(); T.live = !T.live; $("tgo").textContent = T.live ? "Take it down" : "Publish"; drawLive(); };
$("wizard").onclick = e => {
  const b = e.target.closest("button"); if (!b || b.id === "tgo") return;
  const d = b.dataset; let sel;
  if (d.t) { T.type = d.t; sel = `[data-t=${d.t}]`; } else if (d.d) { const n = +d.d; T.days = T.days.includes(n) ? T.days.filter(x => x !== n) : [...T.days, n].sort(); sel = `[data-d="${n}"]`; } else { T.deal = !T.deal; sel = "[data-deal]"; }
  if (d.t) { drawWizard(); $("wizard").querySelector(sel).focus({ preventScroll: true }); } // the switch label depends on the type
  else { b.setAttribute(d.d ? "aria-pressed" : "aria-checked", d.d ? T.days.includes(+d.d) : T.deal); drawLive(); }
};
$("wizard").oninput = e => { if (e.target.id === "tp") e.target.value = T.p = e.target.value.replace(/\D/g, ""); else T.n = e.target.value; drawLive(); };

/* ---------- 5. Admin ---------- */
const WHY = [["Photo is blurry", "Your ID photo is blurry. Please upload a clearer scan."], ["Name doesn't match", "The name on your ID doesn't match your account name."], ["Document has expired", "This document has expired. Please upload a valid one."]];
let K = { st: "wait", why: null, asking: false };
$("capAdmin").innerHTML = `${i("shield")}<b>You</b> Admin on a laptop`;
$("capTeacher").innerHTML = `${i("user")}<b>Aryan</b> Provider on a phone`;
$("side").innerHTML = [["home", "Dashboard"], ["id", "ID checks", 1], ["list", "Listings"], ["users", "Teachers"], ["help", "Concerns"]].map(([k, t, on]) => `<li class="${on ? "on" : ""}">${i(k)}${t}</li>`).join("");
$("teacherPhone").innerHTML = `${bar}<div class="mini" id="mini" aria-live="polite"></div><i class="homebar"></i>`;
function drawReview() {
  const el = $("review"), st = { wait: "Pending", ok: "Approved", no: "Rejected" }[K.st];
  el.classList.toggle("slim", K.asking || K.st === "no");
  el.innerHTML = `<div class="who"><span class="av">A</span><span><h3>Aryan Dutta</h3><span class="meta">Teaches chess</span></span><span class="st ${K.st}">${st}</span></div>
  <div class="idcard"><span class="face"><svg viewBox="0 0 60 70" aria-hidden="true"><circle cx="30" cy="26" r="15" fill="#3f3590"/><path d="M4 70c0-18 11-26 26-26s26 8 26 26z" fill="#3f3590"/></svg></span><p class="${K.fixed ? "" : "blur"}"><span style="width:80%"></span><span style="width:55%"></span><span style="width:68%"></span></p><small>Sample ID</small></div>
  ${K.st !== "wait" ? `<p>${K.st === "ok" ? "Aryan can publish classes now. A verified badge goes on every one." : "Aryan has your reason and can fix it. No support call needed."}</p><button class="pbtn alt2" data-a="wait">Move to pending</button>`
    : K.asking ? `<div><p class="lab">Tell Aryan why</p><div class="reasons" role="radiogroup" aria-label="Reason">${WHY.map((w, n) => `<button role="radio" data-w="${n}" aria-checked="${K.why === n}"><span class="radio"></span>${w[0]}</button>`).join("")}</div></div><button class="pbtn" data-a="no" ${K.why === null ? "disabled" : ""}>Reject and tell Aryan</button>`
    : `<div class="two"><button class="act yes" data-a="ok">${i("check")}Approve</button><button class="act not" data-a="ask">${i("x")}Reject</button></div>`}`;
}
function drawMini() {
  const ok = K.st === "ok", lock = ok ? "" : "lock";
  $("mini").innerHTML = `<div class="top"><span class="logo">${smallLogo()}<span>Learn <b>Next Door</b></span></span></div>
  ${K.st === "wait" ? `<div class="note wait"><b>Status Pending</b>Your account is under review by our admin</div>` : ok ? `<div class="note ok"><b>You're verified</b>Go ahead, list your first class</div>` : `<div class="note no"><b>KYC Rejected</b>Reason from admin<q>${WHY[K.why][1]}</q><button data-a="fix">Upload again</button></div>`}
  <div class="tiles"><div class="${lock}">${i("plus")}Create Class<small>${ok ? "Ready when you are" : "Unlocks after review"}</small></div><div class="${lock}">${i("list")}My Listings<small>None yet</small></div><div>${i("users")}Instructors<small>Add your team</small></div><div>${i("help")}Support<small>Raise a ticket</small></div></div>`;
}
/* The side you touch changes first, then the news travels to the other one. */
let wireT;
function send(kind, back) {
  const w = $("wire"); clearTimeout(wireT);
  w.className = "wire"; w.offsetWidth; w.className = `wire sent ${kind} ${back ? "reply" : ""}`;
  (back ? drawMini : drawReview)();
  wireT = setTimeout(back ? drawReview : drawMini, calm ? 0 : 620);
}
$("s-admin").addEventListener("click", e => {
  const b = e.target.closest("[data-a],[data-w]"); if (!b) return;
  const { a, w } = b.dataset;
  if (w) { K.why = +w; drawReview(); $("review").querySelector(`[data-w="${w}"]`).focus({ preventScroll: true }); }
  else if (a === "ask") { K.asking = true; drawReview(); }
  else if (a === "fix") { K = { st: "wait", why: null, asking: false, fixed: true }; send("wait", true); }
  else { K = { ...K, st: a, asking: false, why: a === "no" ? K.why : null }; send(a); }
});

/* ---------- 6. Loop ---------- */
const LANES = ["Provider", "Admin", "Learner"], role = n => `<small class="role r${n}">${LANES[n]}</small>`;
const FLOW = [
  [0, "Sign up", "user", "Just a phone number or an email."],
  [0, "Send ID", "id", "One document, tracked on the dashboard."],
  [1, "Review", "shield", "Approved, or sent back with a reason."],
  [0, "List a class", "plus", "Days, fee, photos. Publish and it's live."],
  [2, "Browse", "search", "No account needed to look around."],
  [2, "Open class", "list", "Log in and land right back on it."],
  [2, "I'm Interested", "chat", "WhatsApp opens, message already written."],
  [0, "New student", "users", "Someone nearby wants to learn."]
];
let at = 0, loopT;
const loopH = () => $("loop").clientHeight || 540;
function spot(n) { const l = FLOW[n][0]; return tight("loop") ? [28 + l * 54, 40 + n * (loopH() - 80) / 7] : [170 + n * 116, [92, 222, 384][l]]; }
let curves = [];
function drawLoop() {
  const tall = tight("loop"), pts = FLOW.map((_, n) => spot(n));
  curves = pts.slice(1).map((p, n) => { const q = pts[n], mx = (q[0] + p[0]) / 2, my = (q[1] + p[1]) / 2; return `M${q}C${tall ? `${q[0]} ${my} ${p[0]} ${my}` : `${mx} ${q[1]} ${mx} ${p[1]}`} ${p}`; });
  $("loop").innerHTML = LANES.map((l, n) => `<div class="lane" style="${tall ? `left:${2 + n * 54}px;width:52px;top:0;bottom:0` : `top:${n * 162}px;height:146px;left:0;right:0`}">${role(n)}</div>`).join("")
    + `<svg aria-hidden="true">${curves.map(d => `<path d="${d}"/>`).join("")}${curves.map(d => `<path class="ink" pathLength="1" d="${d}"/>`).join("")}</svg><i class="spark" id="spark"></i>`
    + FLOW.map((f, n) => `<button class="stop" style="left:${pts[n][0]}px;top:${pts[n][1]}px" aria-label="${LANES[f[0]]}, ${f[1]}"><span>${i(f[2])}</span></button><p class="name ${f[0] ? "" : "over"}" style="left:${tall ? 178 : pts[n][0]}px;top:${pts[n][1]}px">${f[1]}${tall ? role(f[0]) : ""}</p>`).join("")
    + `<div class="say" id="say" aria-live="polite"></div>`;
  document.querySelectorAll(".stop").forEach((b, n) => { b.onclick = () => { step(n); loopStop(); }; });
  $("loop").classList.add("still"); step(at, true); $("loop").offsetWidth; $("loop").classList.remove("still");
}
/* One note glides from icon to icon while the line draws ahead of it. */
function step(n, still) {
  const next = n === at + 1;
  at = n;
  const [lane, name, , text] = FLOW[n], [x, y] = spot(n), tall = tight("loop"), say = $("say");
  document.querySelectorAll(".stop").forEach((b, k) => { b.classList.toggle("on", k === n); b.classList.toggle("did", k < n); });
  document.querySelectorAll(".name").forEach((b, k) => { b.classList.toggle("on", k === n); b.classList.toggle("hid", tall && k === n); });
  document.querySelectorAll("#loop .ink").forEach((p, k) => p.classList.toggle("did", k < n));
  document.querySelectorAll(".lane").forEach((l, k) => l.classList.toggle("on", k === lane));
  if (next && !still && !calm) {
    const s = $("spark"); s.style.offsetPath = `path("${curves[n - 1]}")`; s.getAnimations().forEach(a => a.cancel());
    s.animate([{ offsetDistance: "0%", opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { offsetDistance: "100%", opacity: 0 }], { duration: 900, easing: "cubic-bezier(.6,0,.25,1)" });
  }
  const note = document.createElement("div");
  note.innerHTML = `<p><b>${name}</b>${role(lane)}</p><span>${text}</span>`;
  say.querySelectorAll(".out").forEach(o => o.remove());
  const old = say.firstChild;
  if (old && !still && !calm) { old.className = "out"; setTimeout(() => old.remove(), 260); } else old?.remove();
  say.append(note);
  // Beside the icon on phones; under, over or beside it on wider screens. The last two numbers place the arrow.
  const w = 226, h = 92, left = n < 2 ? 104 : n === 3 ? 452 : Math.min(1040 - w, x - w / 2);
  const [tx, ty, ax, ay] = tall ? [166, y - 33, 1, 33] : lane === 1 ? [x + 54, y - h / 2, 1, h / 2] : lane ? [left, y - 52 - h, x - left, h - 1] : [left, y + 52, x - left, 1];
  say.style.cssText = `transform:translate(${tx}px,${ty}px);--ax:${ax}px;--ay:${ay}px`;
}
function loopStop() { clearInterval(loopT); loopT = 0; $("loopPlay").innerHTML = `${i("play")}${at === 7 ? "Play again" : "Play"}`; }
function loopGo() { clearInterval(loopT); if (at === 7) step(0); $("loopPlay").innerHTML = `${i("stop")}Pause`; loopT = setInterval(() => { if (at < 7) step(at + 1); if (at === 7) loopStop(); }, 3000); }
$("loopPlay").onclick = () => loopT ? loopStop() : loopGo();
enter["s-loop"] = () => { if (!calm) { step(0); loopGo(); } };
leave["s-loop"] = loopStop;

/* ---------- 7. End ---------- */
const PICKS = [["tabla", "Tabla. Your neighbours will know."], ["chess", "Chess. Lose to a nine-year-old by Sunday."], ["racket", "Badminton. Your knees have been notified."], ["palette", "Painting. Fridge space permitting."], ["guitar", "Guitar. Please, not Wonderwall."], ["yoga", "Yoga. Mostly for the lying down part."], ["abacus", "Abacus. Finally, mental maths."]];
$("pick").innerHTML = PICKS.map(([k, t]) => `<button aria-label="${t.split(".")[0]}" aria-pressed="false">${coin(k, 96)}</button>`).join("");
[...$("pick").children].forEach((b, n, all) => b.onclick = () => { all.forEach(x => x.setAttribute("aria-pressed", x === b)); $("pickSay").textContent = PICKS[n][1]; });
$("again").onclick = () => go(0);

label(false); render(true); drawWizard(); drawReview(); drawMini(); fit(); loopStop(); mark(0, true);
const watchSize = new ResizeObserver(fit); watchSize.observe(track);
}
