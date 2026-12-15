/* 悟空的日常 · 公共脚本：注入头尾 + 读取 data/*.json 渲染
   纯静态，无依赖。本地预览需用 http 服务打开（见 README），
   直接双击 file:// 打开时 fetch 会被浏览器拦。 */

const CLARITY_ID = "zpmo6uoe85";   // Microsoft Clarity「名片站」独立项目

const NAV = [
  { href: "index.html",      key: "index",      label: "首页" },
  { href: "projects.html",   key: "projects",   label: "开源项目" },
  { href: "videos.html",     key: "videos",     label: "视频" },
  { href: "resources.html",  key: "resources",  label: "资源下载" },
];

function esc(s){
  return String(s == null ? "" : s)
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}

async function loadJSON(file){
  try{
    const r = await fetch("data/" + file, { cache:"no-store" });
    if(!r.ok) throw new Error(r.status);
    return await r.json();
  }catch(e){
    console.warn("读取 data/"+file+" 失败：", e.message, "（请用本地 http 服务预览）");
    return null;
  }
}

/* ---------- Header / Footer ---------- */
function renderHeader(active){
  const links = NAV.map(n =>
    `<a href="${n.href}" class="${n.key===active?'active':''}">${esc(n.label)}</a>`
  ).join("");
  const html = `
  <div class="wrap nav-inner">
    <a class="brand" href="index.html">
      <img class="logo" id="brandLogo" src="assets/favicon.png" alt="悟空的日常">
      <span id="brandName">悟空的日常</span>
      <button id="langBtn" class="lang-btn" title="切换繁体 / 简体" aria-label="切换繁体简体">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18"/></svg>
        <span id="langLabel">简</span>
      </button>
    </a>
    <button class="nav-toggle" id="navToggle" aria-label="菜单">☰</button>
    <nav class="nav-links" id="navLinks">${links}
      <a class="nav-cta" href="consulting.html">找我咨询</a>
    </nav>
  </div>`;
  const el = document.getElementById("site-header");
  if(el){ el.innerHTML = html; }
  const tog = document.getElementById("navToggle");
  if(tog) tog.onclick = () => document.getElementById("navLinks").classList.toggle("open");
}

function renderFooter(site){
  const L = (site && site.links) || {};
  const soc = [
    L.youtube  ? { t:"YouTube", u:L.youtube } : null,
    L.bilibili ? { t:"B站", u:L.bilibili } : null,
    L.github   ? { t:"GitHub", u:L.github } : null,
    L.blog     ? { t:"博客", u:L.blog } : null,
    L.store    ? { t:"微店", u:L.store } : null,
    L.sponsor  ? { t:"赞助", u:L.sponsor } : null,
  ].filter(Boolean).map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join("");
  const inner = NAV.map(n=>`<a href="${n.href}">${esc(n.label)}</a>`).join("");
  const el = document.getElementById("site-footer");
  if(!el) return;
  el.innerHTML = `
  <div class="wrap foot-inner">
    <div>
      <div class="brand" style="margin-bottom:8px"><img class="logo" src="assets/favicon.png" alt=""> ${esc(site?site.brand:'悟空的日常')}</div>
      <nav class="fl">${inner}</nav>
    </div>
    <div style="text-align:right">
      <nav class="fl">${soc}</nav>
      <div class="cr">© ${new Date().getFullYear()} ${esc(site?site.brand:'悟空的日常')}</div>
    </div>
  </div>`;
}

/* ---------- Renderers ---------- */
function renderBadges(site){
  const el = document.getElementById("heroBadges");
  if(!el || !site || !site.badges) return;
  el.innerHTML = site.badges.map(b=>`<span class="badge">${esc(b.label)} <b>${esc(b.value)}</b></span>`).join("");
}

const IC_STAR = '<svg class="mi" width="16" height="16" style="width:16px;height:16px" viewBox="0 0 24 24" fill="#f6a821" aria-hidden="true"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
const IC_FORK = '<svg class="mi" width="16" height="16" style="width:16px;height:16px" viewBox="0 0 16 16" fill="#2f80ed" aria-hidden="true"><path d="M5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm0 2.122a2.25 2.25 0 1 0-1.5 0v.878A2.25 2.25 0 0 0 5.75 8.5h1.5v2.128a2.251 2.251 0 1 0 1.5 0V8.5h1.5a2.25 2.25 0 0 0 2.25-2.25v-.878a2.25 2.25 0 1 0-1.5 0v.878a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 5 6.25v-.878zm3.75 7.378a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm3-8.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5z"/></svg>';
const IC_DOCKER = '<span class="mi" style="width:16px;height:16px;font-size:15px;line-height:1;display:inline-flex;align-items:center">🐳</span>';
const fmt = n => (n==null||isNaN(n)) ? "" : Number(n).toLocaleString("en-US");

function projectCard(p){
  const href = (p.links && (p.links.github || Object.values(p.links)[0])) || "#";
  const tags = (p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  let metrics = "";
  const MS = 'display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:.86rem;font-weight:700;color:#5b4a37';
  if(p.stars!=null) metrics += `<span class="metric" style="${MS}" title="Star">${IC_STAR}${fmt(p.stars)}</span>`;
  if(p.forks!=null) metrics += `<span class="metric" style="${MS}" title="Fork">${IC_FORK}${fmt(p.forks)}</span>`;
  if(p.pulls!=null) metrics += `<span class="metric" style="${MS}" title="Docker 拉取">${IC_DOCKER}${fmt(p.pulls)}</span>`;
  return `<a class="card pcard" href="${esc(href)}" target="_blank" rel="noopener">
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.desc)}</p>
    ${tags?`<div class="tags">${tags}</div>`:""}
    <div class="pcard-foot">
      <span class="phint">源码 ↗</span>
      <div class="metrics" style="display:inline-flex;gap:16px;align-items:center;margin-left:auto">${metrics}</div>
    </div>
  </a>`;
}
function renderProjects(elId, limit){
  const el = document.getElementById(elId); if(!el) return;
  loadJSON("projects.json").then(d=>{
    if(!d){ el.innerHTML = `<div class="empty">数据未加载（请用本地 http 服务预览，或检查 data/projects.json）</div>`; return; }
    let list = d.projects||[];
    if(limit) list = list.slice(0,limit);
    el.innerHTML = list.map(projectCard).join("");
  });
}

function videoRow(v){
  const cover = v.cover ? `<div class="ic" style="width:auto;height:auto;padding:0;overflow:hidden;flex:0 0 150px"><img src="${esc(v.cover)}" alt="" style="aspect-ratio:16/9;object-fit:cover"></div>` : `<div class="ic">▶</div>`;
  const res = (v.resources||[]).map(r=>`<a class="btn primary" href="${esc(r.url)}" target="_blank" rel="noopener" style="padding:7px 13px;font-size:.85rem">${esc(r.label)} ↓</a>`).join("");
  return `<div class="row" style="flex-wrap:wrap">
    ${cover}
    <div class="body">
      <b>${esc(v.title)}</b>
      <span>${esc(v.desc||"")}</span>
      ${v.bvid?`<span class="mono" style="color:var(--muted);font-size:.78rem">${esc(v.bvid)}</span>`:""}
    </div>
    <div class="side" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      ${res}
      ${v.url?`<a class="btn" href="${esc(v.url)}" target="_blank" rel="noopener">去 B站 ▶</a>`:""}
    </div>
  </div>`;
}
function renderVideos(elId, limit){
  const el = document.getElementById(elId); if(!el) return;
  loadJSON("videos.json").then(d=>{
    if(!d){ el.innerHTML = `<div class="empty">数据未加载</div>`; return; }
    let list = d.videos||[]; if(limit) list = list.slice(0,limit);
    el.className = "grid"; el.style.gap = "14px"; el.style.gridTemplateColumns = "1fr";
    el.innerHTML = list.map(videoRow).join("");
  });
}

function videoCard(v){
  const cover = v.cover
    ? `<div class="thumb"><img src="${esc(v.cover)}" alt="" loading="lazy"></div>`
    : `<div class="thumb"><div class="thumb-ph">▶</div></div>`;
  const res = (v.resources||[]).map(r=>`<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)} ↓</a>`).join("");
  return `<article class="card vcard" data-href="${esc(v.url||"#")}">
    ${cover}
    <h3>${esc(v.title)}</h3>
    <div class="links"><a href="${esc(v.url)}" target="_blank" rel="noopener">▶ 观看</a>${res}</div>
  </article>`;
}
function renderVideoGrid(elId, limit){
  const el = document.getElementById(elId); if(!el) return;
  loadJSON("videos.json").then(d=>{
    if(!d){ el.innerHTML = `<div class="empty">数据未加载</div>`; return; }
    let list = d.videos||[]; if(limit) list = list.slice(0,limit);
    el.innerHTML = list.map(videoCard).join("");
    // 整卡可点跳视频；点内部链接(观看/资源)时不重复触发
    el.addEventListener("click", e=>{
      if(e.target.closest("a")) return;
      const card = e.target.closest(".vcard");
      const href = card && card.dataset.href;
      if(href && href !== "#") window.open(href, "_blank", "noopener");
    });
  });
}

function resourceRow(r){
  return `<div class="row">
    <div class="ic">${r.icon && /\.(png|jpe?g|webp|svg)$/i.test(r.icon) ? `<img src="${esc(r.icon)}" alt="" loading="lazy">` : esc(r.icon||"📦")}</div>
    <div class="body">
      <b>${esc(r.name)}</b>
      <span>${esc(r.note||"")}</span>
    </div>
    <div class="side" style="display:flex;gap:10px;align-items:center">
      ${r.tag?`<span class="tag">${esc(r.tag)}</span>`:""}
      ${r.updated?`<span class="mono muted" style="font-size:.76rem">${esc(r.updated)}</span>`:""}
      ${r.url?`<a class="btn primary" href="${esc(r.url)}" target="_blank" rel="noopener">${r.url.includes("bilibili.com")?"教程 ▶":(r.url.endsWith(".apk")?"APK 下载":"下载 ↓")}</a>`:""}
    </div>
  </div>`;
}
function resourceCard(r){
  const icon = r.icon && /\.(png|jpe?g|webp|svg)$/i.test(r.icon)
    ? `<img src="${esc(r.icon)}" alt="" loading="lazy">`
    : `<span class="emoji">${esc(r.icon||"📦")}</span>`;
  const label = !r.url ? "待补链接" : (r.url.includes("bilibili.com") ? "教程 ▶" : (r.url.endsWith(".apk") ? "APK 下载" : "下载 ↓"));
  const btn = r.url
    ? `<a class="btn primary rbtn" href="${esc(r.url)}" target="_blank" rel="noopener">${label}</a>`
    : `<span class="btn rbtn rbtn-off">${label}</span>`;
  return `<article class="card rcard">
    <div class="ric">${icon}</div>
    <b>${esc(r.name)}</b>
    <div class="rd">${r.noteHtml || esc(r.note||"")}</div>
    ${btn}
  </article>`;
}
function renderResourcesGrid(elId){
  const el = document.getElementById(elId); if(!el) return;
  loadJSON("resources.json").then(d=>{
    if(!d){ el.innerHTML = `<div class="empty">数据未加载</div>`; return; }
    el.innerHTML = (d.resources||[]).map(resourceCard).join("");
  });
}

function renderResources(elId){
  const el = document.getElementById(elId); if(!el) return;
  loadJSON("resources.json").then(d=>{
    if(!d){ el.innerHTML = `<div class="empty">数据未加载</div>`; return; }
    el.className = "grid"; el.style.gap = "12px"; el.style.gridTemplateColumns = "1fr";
    el.innerHTML = (d.resources||[]).map(resourceRow).join("");
  });
}

/* ---------- 简体 / 繁体切换 ---------- */
let LANG = "cn";
try{
  const saved=localStorage.getItem("wk-lang");
  if(saved==="tw"||saved==="cn"){ LANG=saved; }          // 用户手动选过，优先记住
  else{                                                    // 否则按系统/浏览器语言自动判定
    const langs=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||navigator.userLanguage||""]);
    LANG = langs.some(l=>/^(zh-(tw|hk|mo)|zh-hant)/i.test(l||"")) ? "tw" : "cn";
  }
}catch(e){}
const _origMap = new WeakMap();
let _wordRE = null;
function _buildWordRE(){
  const w = (window.S2T_WORDS)||{};
  const keys = Object.keys(w).sort((a,b)=>b.length-a.length);
  _wordRE = keys.length ? new RegExp(keys.join("|"),"g") : null;
}
function convertTW(s){
  if(_wordRE) s = s.replace(_wordRE, m=>S2T_WORDS[m]);
  const ch = (window.S2T_CHAR)||{};
  let r=""; for(const c of s){ r += (ch[c]||c); }
  return r;
}
function applyLang(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
  let n;
  while((n=walker.nextNode())){
    const p=n.parentElement;
    if(!p || p.closest("script,style,#langBtn")) continue;
    if(!_origMap.has(n)) _origMap.set(n,n.nodeValue);
    const orig=_origMap.get(n);
    n.nodeValue = LANG==="tw" ? convertTW(orig) : orig;
  }
}
function updateLangBtn(){
  const lab=document.getElementById("langLabel");
  if(lab) lab.textContent = LANG==="tw" ? "繁" : "简";
  const btn=document.getElementById("langBtn");
  if(btn) btn.classList.toggle("on", LANG==="tw");
}
function toggleLang(){
  LANG = LANG==="tw" ? "cn" : "tw";
  try{ localStorage.setItem("wk-lang",LANG); }catch(e){}
  applyLang(); updateLangBtn();
}
function initLang(){
  _buildWordRE(); applyLang(); updateLangBtn();
  const btn=document.getElementById("langBtn");
  if(btn) btn.addEventListener("click", toggleLang);
  const mo=new MutationObserver(()=>applyLang());
  mo.observe(document.body,{childList:true,subtree:true});
}

/* ---------- Clarity 访问量统计 ---------- */
function initClarity(){
  if(!CLARITY_ID) return;
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r); t.async=1; t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", CLARITY_ID);
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", async ()=>{
  const page = document.body.dataset.page || "index";
  initClarity();
  const site = await loadJSON("site.json");
  renderHeader(page);
  renderFooter(site);
  if(site){
    document.title = document.title || (site.brand);
    renderBadges(site);
    const h1 = document.getElementById("heroTitle");
    if(h1 && site.hero){ h1.innerHTML = `${esc(site.hero.title1)}<span class="hl">${esc(site.hero.title2)}</span>`; }
    const lead = document.getElementById("heroLead");
    if(lead && site.hero){ lead.textContent = site.hero.lead; }
  }
  // page-specific mounts
  if(document.getElementById("homeProjects")) renderProjects("homeProjects", 6);
  if(document.getElementById("allProjects")) renderProjects("allProjects");
  if(document.getElementById("homeVideos")) renderVideoGrid("homeVideos", 6);
  if(document.getElementById("allVideos")) renderVideoGrid("allVideos");
  if(document.getElementById("allResources")) renderResourcesGrid("allResources");
  initLang();
});
