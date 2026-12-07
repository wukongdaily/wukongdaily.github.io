/* 悟空的日常 · 公共脚本：注入头尾 + 读取 data/*.json 渲染
   纯静态，无依赖。本地预览需用 http 服务打开（见 README），
   直接双击 file:// 打开时 fetch 会被浏览器拦。 */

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
      <small id="brandTag">开源 · 视频</small>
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

const IC_STAR = '<svg class="mi" width="16" height="16" style="width:16px;height:16px" viewBox="0 0 16 16" fill="#f6a821" aria-hidden="true"><path d="M8 .25a.25.25 0 0 1 .233.165l1.81 5.54 5.83.08a.25.25 0 0 1 .14.427l-4.32 3.84 1.34 5.63a.25.25 0 0 1-.37.27L8 16.45l-4.94 2.82a.25.25 0 0 1-.37-.27l1.34-5.63L-.01 6.46a.25.25 0 0 1 .14-.427l5.83-.08L7.77.415A.25.25 0 0 1 8 .25z"/></svg>';
const IC_FORK = '<svg class="mi" width="16" height="16" style="width:16px;height:16px" viewBox="0 0 16 16" fill="#2f80ed" aria-hidden="true"><path d="M5 4.5a1.5 1.5 0 1 0-1.5-1.5.75.75 0 0 1-1.5 0A3 3 0 0 1 5 4.49V6.5a2.5 2.5 0 0 0 2.5 2.5h1v1.51a3 3 0 1 1-1.5 0V9A2.5 2.5 0 0 1 5.5 6.5V4.49A3 3 0 0 1 5 4.5zm6 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM12.5 6a3 3 0 0 1-1.5 5.59V9A2.5 2.5 0 0 0 8.5 6.5H7.5V4.49A3 3 0 1 1 9 4.5a1.5 1.5 0 1 0 1.5-1.5.75.75 0 0 1 1.5 0A3 3 0 0 1 12.5 6z"/></svg>';
const IC_DOCKER = '<svg class="mi" width="17" height="17" style="width:17px;height:17px" viewBox="0 0 24 24" fill="#2496ed" aria-hidden="true"><path d="M13.98 12.01c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm-2.6-1.85c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm-2.6 0c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm-2.6 0c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm0-1.85c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm2.6 0c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm2.6 0c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm0-1.85c.18 0 .34-.08.45-.22a.54.54 0 0 0 .1-.46.54.54 0 0 0-.55-.37c-.18 0-.34.08-.45.22a.54.54 0 0 0-.1.46c.06.19.25.37.55.37zm8.7 6.12c-.32-.25-1.06-.35-1.63-.28-.08-.25-.2-.57-.37-.87l-.14-.24-.25.2c-.3.24-.5.57-.58.9.23-.04.57-.07.84.12.26.18.37.48.44.71l.02.1c.13 1.03-.2 2.31-1.13 3.31-.87.94-2.06 1.44-3.53 1.44-2.9 0-4.62-1.78-5.24-3.53-.26-.72-.3-1.36-.28-1.78h1.6l.03-.13c.08-.42.08-.85 0-1.27l-.03-.14H3.3v-.62h1.2l.03-.13c.08-.42.08-.85 0-1.27l-.03-.14H3.3v-.62h1.2l.03-.13c.16-.84.63-1.6 1.4-2.25l.22-.18-.19-.21c-.5-.55-1.53-.8-2.37-.57l-.22.06-.06.22c-.16.64-.1 1.36.18 1.92l.07.13-.07.14c-.5 1.03-.32 2.13.13 2.88l.1.16-.02.19c-.1 1.36.27 2.7 1.05 3.78.94 1.29 2.4 2.05 4.1 2.13.13.01.25.01.38.01 1.5 0 2.86-.5 4.04-1.49.63-.53 1.16-1.2 1.58-1.98.13-.26.24-.52.34-.78.14.01.3.02.46.02.44 0 .9-.06 1.25-.23l.32-.16-.16-.32c-.12-.24-.35-.43-.63-.53z"/></svg>';
const fmt = n => (n==null||isNaN(n)) ? "" : Number(n).toLocaleString("en-US");

function projectCard(p){
  const links = Object.entries(p.links||{}).map(([k,u])=>{
    const name = {github:"源码", demo:"在线/详情", docs:"文档", site:"官网", lanzo:"下载"}[k] || k;
    return u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${name} ↗</a>` : "";
  }).filter(Boolean).join("");
  const tags = (p.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join("");
  let metrics = "";
  const MS = 'display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:.86rem;font-weight:700;color:#5b4a37';
  if(p.stars!=null) metrics += `<span class="metric" style="${MS}" title="Star">${IC_STAR}${fmt(p.stars)}</span>`;
  if(p.forks!=null) metrics += `<span class="metric" style="${MS}" title="Fork">${IC_FORK}${fmt(p.forks)}</span>`;
  if(p.pulls!=null) metrics += `<span class="metric" style="${MS}" title="Docker 拉取">${IC_DOCKER}${fmt(p.pulls)}</span>`;
  return `<article class="card">
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.desc)}</p>
    ${tags?`<div class="tags">${tags}</div>`:""}
    <div class="pcard-foot">
      ${links?`<div class="links">${links}</div>`:`<div class="links"><a class="muted">链接待补</a></div>`}
      <div class="metrics" style="display:inline-flex;gap:16px;align-items:center;margin-left:auto">${metrics}</div>
    </div>
  </article>`;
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
  return `<article class="card vcard">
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
    <div class="rd">${esc(r.note||"")}</div>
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

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", async ()=>{
  const page = document.body.dataset.page || "index";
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
});
