"use strict";
const FALLBACK = [
  {
    "title": "How We Built the Fastest Swimmer in History",
    "creator": "matthewismith",
    "discipline": "swimming",
    "format": "YouTube Video",
    "url": "https://www.youtube.com/watch?v=oCNx8Xa-oug",
    "embedUrl": "https://www.youtube.com/embed/oCNx8Xa-oug",
    "thumbnail": "https://i.ytimg.com/vi/oCNx8Xa-oug/hqdefault.jpg",
    "transcript": "transcripts/swimming-fastest-swimmer-in-history.txt"
  },
  {
    "title": "POG1 | The Making of a Legend | Full Documentary by Colnago Cultura",
    "creator": "ColnagoWorld",
    "discipline": "cycling",
    "format": "YouTube Documentary",
    "url": "https://www.youtube.com/watch?v=EoU_Aez3-vM",
    "embedUrl": "https://www.youtube.com/embed/EoU_Aez3-vM",
    "thumbnail": "https://i.ytimg.com/vi/EoU_Aez3-vM/hqdefault.jpg",
    "transcript": "transcripts/cycling-pog1-making-of-a-legend.txt"
  },
  {
    "title": "Training Essentials for Ultrarunning with Coach Jason Koop (repost!)",
    "creator": "Spotify Podcast",
    "discipline": "running",
    "format": "Podcast Episode",
    "url": "https://open.spotify.com/episode/3pvLXeAR64D4sswlndNGRQ",
    "embedUrl": "https://open.spotify.com/embed/episode/3pvLXeAR64D4sswlndNGRQ?utm_source=oembed",
    "thumbnail": "https://image-cdn-ak.spotifycdn.com/image/ab67656300005f1f99c119e7ca1268b1f93ce761"
  },
  {
    "title": "Why Your Running Isn't Improving (And What Top Runners Do Instead)",
    "creator": "Floris Gierman",
    "discipline": "running",
    "format": "YouTube Video",
    "url": "https://www.youtube.com/watch?v=NG2Yh9sJ-88",
    "embedUrl": "https://www.youtube.com/embed/NG2Yh9sJ-88",
    "thumbnail": "https://i.ytimg.com/vi/NG2Yh9sJ-88/hqdefault.jpg",
    "sharedBy": "Max Hahn",
    "transcript": "transcripts/running-why-your-running-isnt-improving.txt"
  }
];
const state = { items: FALLBACK, filter: "all", q: "" };
const LABEL = { swimming: "Swimming", cycling: "Cycling", running: "Running" };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function isSpotify(it) { return /spotify\.com/.test(it.url); }
function card(it, i) {
  const sp = isSpotify(it);
  return '<article class="res">' +
    '<div class="thumb' + (sp ? " square" : "") + '" id="t' + i + '"><img loading="lazy" src="' + esc(it.thumbnail) + '" alt="' + esc(it.title) + '"></div>' +
    '<div class="resbody"><div class="tags"><span class="tag d-' + esc(it.discipline) + '">' + esc(LABEL[it.discipline] || it.discipline) + '</span><span class="tag">' + esc(it.format) + '</span></div>' +
    '<h3>' + esc(it.title) + '</h3><p class="creator">' + esc(it.creator) + (it.sharedBy ? ' · <span class="shared">shared by ' + esc(it.sharedBy) + '</span>' : '') + '</p>' +
    '<div class="actions"><a class="cta ' + (sp ? "dark" : "blue") + '" href="' + esc(it.url) + '" target="_blank" rel="noopener">' + (sp ? "LISTEN ON SPOTIFY" : "WATCH ON YOUTUBE") + ' <span>↗</span></a>' +
    (it.embedUrl ? '<button class="preview" data-i="' + i + '">Preview here</button>' : "") + '</div>' +
    (it.transcript ? '<div class="tx-actions"><button class="tx-toggle" data-i="' + i + '" aria-expanded="false">Read transcript</button><a class="tx-dl" href="' + esc(it.transcript) + '" download="' + esc(it.transcript.split("/").pop()) + '" data-i="' + i + '">Download .txt ↓</a></div>' +
      '<div class="tx-panel" id="tx' + i + '" hidden><div class="tx-bar"><input class="tx-find" type="search" placeholder="Find in transcript" data-i="' + i + '"><button class="tx-copy" data-i="' + i + '">Copy</button></div><div class="tx-text" tabindex="0">Loading transcript…</div></div>' : "") +
    '</div></article>';
}
function render() {
  const q = state.q.toLowerCase();
  const list = state.items.map((it, i) => [it, i]).filter(([it]) =>
    (state.filter === "all" || it.discipline === state.filter) &&
    (!q || (it.title + " " + it.creator + " " + it.format + " " + it.discipline).toLowerCase().includes(q)));
  $("#results").innerHTML = list.map(([it, i]) => card(it, i)).join("");
  $("#empty").hidden = list.length > 0;
  $$(".pill[data-filter]").forEach(b => b.classList.toggle("active", b.dataset.filter === state.filter));
}
function counts() {
  const c = { swimming: 0, cycling: 0, running: 0 };
  state.items.forEach(it => { if (it.discipline in c) c[it.discipline]++; });
  c.total = state.items.length;
  $$("[data-count]").forEach(el => { const n = c[el.dataset.count]; el.textContent = n + (n === 1 ? " resource" : " resources"); });
  $$("[data-count-n]").forEach(el => { el.textContent = c[el.dataset.countN]; });
}
function setFilter(f, scroll) { state.filter = f; render(); if (scroll) $("#library").scrollIntoView({ behavior: "smooth" }); }
const TX = {};
function loadTx(i) {
  const it = state.items[i];
  if (!TX[i]) TX[i] = fetch(it.transcript + "?v=3").then(r => r.ok ? r.text() : Promise.reject(r.status));
  return TX[i];
}
function showTx(i, q) {
  const box = $("#tx" + i + " .tx-text");
  loadTx(i).then(t => {
    const body = t.split("--- TRANSCRIPT ---").pop().trim();
    let html = body.split(/\n\n+/).map(p => "<p>" + esc(p).replace(/^\[(\d[\d:]*)\]/, '<b class="ts">$1</b>') + "</p>").join("");
    if (q && q.length > 1) { const re = new RegExp("(" + q.replace(/[.*+?^$\{}()|[\]\\]/g, "\\$&") + ")", "gi"); html = html.replace(/>([^<]+)</g, (m, s) => ">" + s.replace(re, "<mark>$1</mark>") + "<"); }
    box.innerHTML = html;
    const mk = box.querySelector("mark"); if (mk) box.scrollTop = mk.offsetTop - 40;
  }).catch(() => { box.textContent = "Couldn't load the transcript. Try Download .txt instead."; });
}
document.addEventListener("input", e => {
  const f = e.target.closest(".tx-find"); if (f) showTx(+f.dataset.i, f.value.trim());
});
document.addEventListener("click", e => {
  const tg = e.target.closest(".tx-toggle");
  if (tg) { const i = +tg.dataset.i, p = $("#tx" + i), open = p.hidden; p.hidden = !open; tg.setAttribute("aria-expanded", open); tg.textContent = open ? "Hide transcript" : "Read transcript"; if (open) showTx(i); return; }
  const cp = e.target.closest(".tx-copy");
  if (cp) { loadTx(+cp.dataset.i).then(t => navigator.clipboard.writeText(t)).then(() => { cp.textContent = "Copied ✓"; setTimeout(() => cp.textContent = "Copy", 1800); }).catch(() => { cp.textContent = "Copy failed"; }); return; }
  const dl = e.target.closest(".tx-dl");
  if (dl && window.Blob && window.URL && URL.createObjectURL) { e.preventDefault(); const name = dl.getAttribute("download");
    loadTx(+dl.dataset.i).then(t => { const u = URL.createObjectURL(new Blob([t], { type: "text/plain;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }).catch(() => { location.href = dl.href; }); return; }
  const f = e.target.closest("[data-filter]");
  if (f) { setFilter(f.dataset.filter, !f.closest(".library")); return; }
  const p = e.target.closest(".preview");
  if (p) {
    const i = +p.dataset.i, it = state.items[i], t = $("#t" + i);
    if (t.querySelector("iframe")) { t.innerHTML = '<img src="' + esc(it.thumbnail) + '" alt="' + esc(it.title) + '">'; t.classList.toggle("square", isSpotify(it)); p.textContent = "Preview here"; }
    else { t.classList.remove("square"); t.innerHTML = '<iframe src="' + esc(it.embedUrl) + '" title="' + esc(it.title) + '" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>'; p.textContent = "Close preview"; }
  }
});
$("#search").addEventListener("input", e => { state.q = e.target.value; render(); });
$("#yr").textContent = new Date().getFullYear();
render(); counts();
fetch("resources.json?v=3", { cache: "no-cache" }).then(r => r.ok ? r.json() : Promise.reject()).then(d => {
  if (Array.isArray(d) && d.length) { state.items = d; render(); counts(); }
}).catch(() => {});
