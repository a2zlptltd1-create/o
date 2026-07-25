// ============================
// RANKCART — DATA
// ============================

const strategies = [
  {
    id:1, emoji:"🔑", cat:"keyword", catLabel:"Keyword Research",
    title:"Long-Tail Keyword Strategy for Product Pages",
    desc:"Target 3–5 word buyer-intent keywords like 'best waterproof hiking boots women size 8'. Low competition, high conversion. Use Ahrefs or SEMrush to find keywords with 100–1,000 searches/month.",
    traffic:"+180%", difficulty:"Easy", timeframe:"2–3 months",
    badge:"sb-blue", badgeLabel:"🔑 Keywords",
    bg:"linear-gradient(135deg,#060C22 0%,#0B0E1A 100%)",
    sort_impact:92, sort_diff:1, sort_id:1
  },
  {
    id:2, emoji:"📝", cat:"onpage", catLabel:"On-Page SEO",
    title:"Product Page Title Tag Formula",
    desc:"Formula: [Primary Keyword] — [Benefit] | [Brand Name]. Example: 'Waterproof Hiking Boots — Lightweight & Durable | TrailKing'. Under 60 characters. Increases CTR by 20%.",
    traffic:"+120%", difficulty:"Easy", timeframe:"Immediate",
    badge:"sb-cyan", badgeLabel:"📝 On-Page",
    bg:"linear-gradient(135deg,#001818 0%,#0B0E1A 100%)",
    sort_impact:88, sort_diff:1, sort_id:2
  },
  {
    id:3, emoji:"⚙️", cat:"technical", catLabel:"Technical SEO",
    title:"Fix Crawl Budget on Large Stores",
    desc:"Large e-commerce sites waste crawl budget on faceted navigation URLs. Block filtered URLs in robots.txt, use canonical tags, and consolidate paginated pages to help Google index faster.",
    traffic:"+200%", difficulty:"Hard", timeframe:"1–2 months",
    badge:"sb-blue", badgeLabel:"⚙️ Technical",
    bg:"linear-gradient(135deg,#060C22 0%,#0B0E1A 100%)",
    sort_impact:95, sort_diff:3, sort_id:3
  },
  {
    id:4, emoji:"✍️", cat:"content", catLabel:"Content SEO",
    title:"Build a Buying Guide Blog Strategy",
    desc:"Write 'Best [Product Category] for [Use Case]' buying guides targeting commercial intent. Internally link to your product pages. These posts rank fast and send pre-sold traffic directly to your products.",
    traffic:"+260%", difficulty:"Medium", timeframe:"3–6 months",
    badge:"sb-green", badgeLabel:"✍️ Content",
    bg:"linear-gradient(135deg,#001408 0%,#0B0E1A 100%)",
    sort_impact:97, sort_diff:2, sort_id:4
  },
  {
    id:5, emoji:"🔗", cat:"linkbuilding", catLabel:"Link Building",
    title:"Broken Link Building for E-Commerce",
    desc:"Find resource pages in your niche with broken links using Ahrefs. Reach out and suggest your content as a replacement. Response rate is 5–10%, but the links earned are high-authority.",
    traffic:"+90%", difficulty:"Medium", timeframe:"Ongoing",
    badge:"sb-blue", badgeLabel:"🔗 Links",
    bg:"linear-gradient(135deg,#060C22 0%,#0B0E1A 100%)",
    sort_impact:82, sort_diff:2, sort_id:5
  },
  {
    id:6, emoji:"⭐", cat:"onpage", catLabel:"On-Page SEO",
    title:"Product Schema & Rich Results",
    desc:"Implement Product schema with price, availability, brand, and aggregate rating. Rich snippets show star ratings in SERPs — increases CTR by 20–30% without changing ranking position at all.",
    traffic:"+30%", difficulty:"Medium", timeframe:"2–4 weeks",
    badge:"sb-cyan", badgeLabel:"⭐ Schema",
    bg:"linear-gradient(135deg,#001818 0%,#0B0E1A 100%)",
    sort_impact:85, sort_diff:2, sort_id:6
  },
  {
    id:7, emoji:"🖼️", cat:"technical", catLabel:"Technical SEO",
    title:"Image SEO for Product Photos",
    desc:"Convert all images to WebP (60–80% smaller). Lazy load below-fold images. Add descriptive alt text with target keyword. Submit image sitemap. Image search drives 22% of all Google searches.",
    traffic:"+45%", difficulty:"Easy", timeframe:"1–2 weeks",
    badge:"sb-blue", badgeLabel:"🖼️ Images",
    bg:"linear-gradient(135deg,#060C22 0%,#0B0E1A 100%)",
    sort_impact:78, sort_diff:1, sort_id:7
  },
  {
    id:8, emoji:"📂", cat:"onpage", catLabel:"On-Page SEO",
    title:"Category Page SEO Optimization",
    desc:"Add 200–300 words of keyword-rich introductory text above the product grid. Add H1 with primary keyword, breadcrumb schema, FAQ section, and optimized meta description. Most stores ignore this.",
    traffic:"+150%", difficulty:"Easy", timeframe:"1–3 months",
    badge:"sb-cyan", badgeLabel:"📂 Category",
    bg:"linear-gradient(135deg,#001818 0%,#0B0E1A 100%)",
    sort_impact:90, sort_diff:1, sort_id:8
  },
  {
    id:9, emoji:"📰", cat:"linkbuilding", catLabel:"Link Building",
    title:"Digital PR for Product Launches",
    desc:"Create data-driven studies or surveys related to your niche. Pitch to journalists and bloggers. A single piece of digital PR can earn 50+ high-DA backlinks and generate significant brand awareness.",
    traffic:"+110%", difficulty:"Hard", timeframe:"2–4 months",
    badge:"sb-green", badgeLabel:"📰 Digital PR",
    bg:"linear-gradient(135deg,#001408 0%,#0B0E1A 100%)",
    sort_impact:88, sort_diff:3, sort_id:9
  },
];

const checklistData = [
  {
    title: "🔑 Keyword Research", icon: "🔑",
    items: [
      "Target keyword has buyer intent (best, buy, review, cheap)",
      "Primary keyword in page title (under 60 chars)",
      "Secondary keywords in H2/H3 headings",
      "Long-tail variations in product description",
      "Keyword in URL slug (hyphens, no underscores)"
    ]
  },
  {
    title: "📝 On-Page Elements", icon: "📝",
    items: [
      "Unique meta description (150–160 chars) with CTA",
      "H1 tag contains primary keyword (only one H1)",
      "Product images have descriptive alt text",
      "Internal links to related products/categories",
      "Breadcrumb navigation enabled and structured"
    ]
  },
  {
    title: "⚙️ Technical SEO", icon: "⚙️",
    items: [
      "Page loads under 3 seconds on mobile",
      "Core Web Vitals pass (LCP, FID, CLS)",
      "No broken links on the page",
      "Canonical tag points to correct URL",
      "Schema markup implemented (Product/BreadcrumbList)"
    ]
  },
  {
    title: "🖼️ Images & Media", icon: "🖼️",
    items: [
      "All images compressed and in WebP format",
      "Images lazy-loaded below the fold",
      "Image sitemap submitted to Google Search Console",
      "No images larger than 100KB",
      "Alt text on every image (descriptive, not keyword stuffed)"
    ]
  },
  {
    title: "✍️ Content Quality", icon: "✍️",
    items: [
      "Product description is 300+ words (unique, not copied)",
      "FAQ section answers common buyer questions",
      "Customer reviews displayed and indexed",
      "Size guide or specification table included",
      "Video demo or 360° product view added"
    ]
  },
  {
    title: "🔗 Link Building", icon: "🔗",
    items: [
      "At least 3 internal links from blog posts to this page",
      "Category page links to this product page",
      "Featured in a buying guide on your blog",
      "Listed on relevant external resource pages",
      "Social sharing enabled and open graph tags set"
    ]
  },
];

let activeCat = "all";
let activeSort = "impact";
let checkedItems = {};

// ============================
// RENDER STRATEGIES
// ============================
function renderStrategies() {
  const grid = document.getElementById("stratGrid");
  let list = activeCat === "all" ? [...strategies] : strategies.filter(s => s.cat === activeCat);
  if (activeSort === "difficulty") list.sort((a,b) => a.sort_diff - b.sort_diff);
  else if (activeSort === "newest") list.sort((a,b) => b.sort_id - a.sort_id);
  else list.sort((a,b) => b.sort_impact - a.sort_impact);

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:#525A72;">No strategies in this category yet.</div>`;
    return;
  }

  grid.innerHTML = list.map(s => `
    <div class="s-card">
      <div class="s-img" style="background:${s.bg}">
        <span>${s.emoji}</span>
        <span class="s-badge ${s.badge}">${s.badgeLabel}</span>
      </div>
      <div class="s-body">
        <span class="s-cat">${s.catLabel}</span>
        <h3 class="s-title">${s.title}</h3>
        <p class="s-desc">${s.desc}</p>
        <div class="s-meta">
          <div class="sm"><div class="sm-v blue">${s.traffic}</div><div class="sm-l">Traffic</div></div>
          <div class="sm"><div class="sm-v cyan">${s.difficulty}</div><div class="sm-l">Difficulty</div></div>
          <div class="sm"><div class="sm-v green">${s.timeframe}</div><div class="sm-l">Timeframe</div></div>
        </div>
      </div>
      <div class="s-foot">
        <button class="s-btn" onclick="handleStrat('${s.title}')">Read Full Strategy →</button>
      </div>
    </div>
  `).join("");

  revealCards(".s-card");
}

// ============================
// RENDER CHECKLIST
// ============================
function renderChecklist() {
  const grid = document.getElementById("checklistGrid");
  grid.innerHTML = checklistData.map((group, gi) => `
    <div class="cl-group">
      <div class="cl-group-title">${group.title}</div>
      ${group.items.map((item, ii) => {
        const key = `${gi}-${ii}`;
        const checked = checkedItems[key] || false;
        return `
          <div class="cl-item ${checked ? 'checked' : ''}" onclick="toggleCheck('${key}', this)">
            <div class="cl-box"></div>
            <div class="cl-text">${item}</div>
          </div>`;
      }).join("")}
    </div>
  `).join("");
}

function toggleCheck(key, el) {
  checkedItems[key] = !checkedItems[key];
  el.classList.toggle("checked");
}

// ============================
// SCROLL REVEAL
// ============================
function revealCards(sel) {
  const cards = document.querySelectorAll(sel);
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });
  cards.forEach((c, i) => {
    c.style.opacity = "0";
    c.style.transitionDelay = `${i * 55}ms`;
    io.observe(c);
  });
}

// ============================
// STRATEGY CLICK
// ============================
function handleStrat(title) {
  alert(`🔍 Strategy: ${title}\n\nIn a real blog this opens the full guide.\n\n✅ Step-by-step implementation\n✅ Real examples and screenshots\n✅ Free tools mentioned\n\n💡 Subscribe below to get the full E-Commerce SEO Kit!`);
}

// ============================
// 3D TILT ON TOOL CARDS
// ============================
function init3DTilt() {
  document.querySelectorAll(".tool-card[data-tilt]").forEach(card => {
    card.style.transformStyle = "preserve-3d";
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) rotateX(0) rotateY(0)";
      card.style.transition = "transform 0.5s ease";
    });
    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.1s ease, box-shadow 0.24s ease, border-color 0.24s ease";
    });
  });
}

// ============================
// FILTER
// ============================
function initFilters() {
  document.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeCat = pill.dataset.cat;
      renderStrategies();
      document.getElementById("strategies").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ============================
// SORT
// ============================
function initSort() {
  document.getElementById("sortEl").addEventListener("change", e => {
    activeSort = e.target.value;
    renderStrategies();
  });
}

// ============================
// MOBILE MENU
// ============================
function initMobileMenu() {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

// ============================
// NEWSLETTER
// ============================
function initNewsletter() {
  document.getElementById("nlBtn").addEventListener("click", () => {
    const name = document.getElementById("nlName").value.trim();
    const email = document.getElementById("nlEmail").value.trim();
    if (!name) { alert("Please enter your first name."); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address."); return;
    }
    const btn = document.getElementById("nlBtn");
    btn.textContent = "Sending...";
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById("nlSuccess").style.display = "block";
      btn.style.display = "none";
      document.getElementById("nlName").value = "";
      document.getElementById("nlEmail").value = "";
    }, 1200);
  });
}

// ============================
// NAVBAR GLOW
// ============================
function initNavScroll() {
  window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    nav.style.boxShadow = window.scrollY > 8 ? "0 2px 30px rgba(37,99,235,0.15)" : "none";
    nav.style.borderBottom = window.scrollY > 8 ? "1px solid rgba(37,99,235,0.18)" : "1px solid #1A1E2E";
  });
}

// ============================
// INIT ALL
// ============================
document.addEventListener("DOMContentLoaded", () => {
  renderStrategies();
  renderChecklist();
  initFilters();
  initSort();
  initMobileMenu();
  initNewsletter();
  initNavScroll();
  setTimeout(init3DTilt, 400);
  setTimeout(() => {
    revealCards(".cl-group");
    revealCards(".tip3d");
    revealCards(".tool-card");
  }, 200);
});
