AOS.init({

    duration:1000,

    once:true

});

// Sticky Navbar

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".custom-navbar");

if(window.scrollY>80){

navbar.style.padding="12px 0";
navbar.style.background="#050816";

}else{

navbar.style.padding="18px 0";
navbar.style.background="rgba(5,8,22,.85)";

}

});
/* ─────────────────────────────────────────
   clients.js — Clients / Logo Slider Section
   ───────────────────────────────────────── */

(function () {

  const track = document.querySelector('.logo-track');

  if (!track) return;

  /* ── Pause on hover ── */
  track.addEventListener('mouseenter', () => {
    track.classList.add('paused');
  });

  track.addEventListener('mouseleave', () => {
    track.classList.remove('paused');
  });

  /* ── Pause when tab is hidden, resume when visible ── */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      track.classList.add('paused');
    } else {
      track.classList.remove('paused');
    }
  });

  /* ── Stat counter animation ── */
  function animateCounter(el) {
    const raw = el.textContent.trim();

    // Extract numeric part and suffix (e.g. "200+" → 200, "+")
    const match = raw.match(/^([\d.]+)(.*)$/);
    if (!match) return;

    const target   = parseFloat(match[1]);
    const suffix   = match[2] || '';
    const isFloat  = match[1].includes('.');
    const duration = 1600;
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const value    = eased * target;

      el.textContent = (isFloat ? value.toFixed(1) : Math.floor(value)) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = (isFloat ? target.toFixed(1) : target) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  /* ── Trigger counters when stats bar enters viewport ── */
  const statNums = document.querySelectorAll('.cs-stat-num');

  // Store original text before any animation
  const originalValues = Array.from(statNums).map(el => el.textContent.trim());

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNums.forEach((el, i) => {
          el.textContent = originalValues[i];
          animateCounter(el);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const statsBar = document.querySelector('.cs-stats');
  if (statsBar) observer.observe(statsBar);

})();

 //Business Challenges

// Reveal elements as they enter the viewport
document.addEventListener('DOMContentLoaded', function () {
  var reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    reveals.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(function (el) { observer.observe(el); });
});

//Integration Platforms
document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.getElementById('orbitWrap');
  var nodesContainer = document.getElementById('orbitNodes');
  var nodes = nodesContainer ? nodesContainer.querySelectorAll('.node') : [];
  var svg = document.getElementById('orbitLines');

  function layout() {
    if (!wrap || !nodes.length) return;

    var size = wrap.clientWidth;
    if (!size) return;

    var center = 50; // percentage-based center
    var radius = 42; // percentage radius for node placement
    var count = nodes.length;

    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');

    var linesHtml = '';

    nodes.forEach(function (node, i) {
      var angle = (i / count) * Math.PI * 2 - Math.PI / 2;
      var x = center + radius * Math.cos(angle);
      var y = center + radius * Math.sin(angle);

      node.style.left = x + '%';
      node.style.top = y + '%';
      node.style.animationDelay = (i * 0.07) + 's';

      linesHtml += '<line x1="' + center + '" y1="' + center + '" x2="' + x + '" y2="' + y +
        '" style="animation-delay:' + (i * 0.18) + 's"></line>';
    });

    svg.innerHTML = linesHtml;
  }

  layout();
  window.addEventListener('resize', layout);

  // Reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
});

const tabs=document.querySelectorAll(".tab-btn");

const contents=document.querySelectorAll(".tech-content");

tabs.forEach(tab=>{

tab.addEventListener("click",()=>{

tabs.forEach(btn=>btn.classList.remove("active"));

tab.classList.add("active");

const target=tab.dataset.tab;

contents.forEach(content=>{

content.classList.remove("active");

});

document.getElementById(target).classList.add("active");

});

});

/* ─────────────────────────────────────────
   process.js — Our Process Timeline Section
   ───────────────────────────────────────── */

(function () {

  /* ── Step Data ── */
  const steps = [
    {
      name: "Discovery",
      tag: "Phase 01",
      phase: "Phase 01 — Discovery",
      title: "Deep-dive requirements gathering",
      desc: "We map your current ecosystem, identify pain points, and align on integration goals with all stakeholders. Every assumption is documented and verified before moving forward.",
      items: ["Stakeholder interviews", "Current system audit", "Goal alignment workshop", "Risk identification"],
      icons: ["ti-users", "ti-topology-star", "ti-target", "ti-alert-triangle"],
      duration: "1–2 weeks",
      deliverable: "Requirements brief",
      progress: 12
    },
    {
      name: "Architecture",
      tag: "Phase 02",
      phase: "Phase 02 — Architecture",
      title: "Blueprint your integration layer",
      desc: "Our architects design the integration topology — data flows, middleware selection, and failover strategies — built to scale with your business.",
      items: ["Data flow diagrams", "Middleware selection", "Failover strategy", "Scalability blueprint"],
      icons: ["ti-schema", "ti-adjustments", "ti-refresh", "ti-trending-up"],
      duration: "1–2 weeks",
      deliverable: "Architecture document",
      progress: 25
    },
    {
      name: "API Mapping",
      tag: "Phase 03",
      phase: "Phase 03 — API Mapping",
      title: "Connecting every endpoint",
      desc: "We catalogue all APIs, identify transformation rules, and define authentication protocols. Every field mapping is documented before a single line of code is written.",
      items: ["Endpoint catalogue", "Field mapping matrix", "Auth protocol design", "Error code taxonomy"],
      icons: ["ti-plug", "ti-table", "ti-lock", "ti-bug"],
      duration: "1 week",
      deliverable: "API mapping spec",
      progress: 37
    },
    {
      name: "Development",
      tag: "Phase 04",
      phase: "Phase 04 — Development",
      title: "Engineering the integration",
      desc: "Our engineers build connectors, transformation logic, and orchestration layers using industry best practices — with code reviews and daily standups throughout.",
      items: ["Connector development", "Transformation logic", "Orchestration layer", "Code review process"],
      icons: ["ti-code", "ti-arrows-exchange", "ti-sitemap", "ti-git-merge"],
      duration: "3–6 weeks",
      deliverable: "Integration build",
      progress: 50
    },
    {
      name: "Testing",
      tag: "Phase 05",
      phase: "Phase 05 — Testing",
      title: "Rigorous multi-layer QA",
      desc: "Unit tests, integration tests, load tests, and edge-case scenarios — every path is verified. We test failure modes as thoroughly as success paths.",
      items: ["Unit & integration tests", "Load & stress testing", "Edge case coverage", "Regression suite"],
      icons: ["ti-test-pipe", "ti-activity", "ti-shield-check", "ti-rotate-clockwise"],
      duration: "1–2 weeks",
      deliverable: "QA report",
      progress: 62
    },
    {
      name: "Security Validation",
      tag: "Phase 06",
      phase: "Phase 06 — Security Validation",
      title: "Hardening before go-live",
      desc: "Penetration testing, data encryption audits, RBAC review, and compliance checks ensure your integration meets enterprise and regulatory security standards.",
      items: ["Penetration testing", "Encryption audit", "RBAC & access review", "Compliance check"],
      icons: ["ti-shield", "ti-lock", "ti-user-check", "ti-certificate"],
      duration: "1 week",
      deliverable: "Security audit report",
      progress: 75
    },
    {
      name: "Deployment",
      tag: "Phase 07",
      phase: "Phase 07 — Deployment",
      title: "Zero-downtime launch",
      desc: "Blue-green deployments, staged rollouts, and automated rollback plans ensure a smooth go-live with no disruption to your existing operations.",
      items: ["Blue-green deployment", "Staged rollout plan", "Rollback automation", "Go-live checklist"],
      icons: ["ti-rocket", "ti-layers", "ti-arrow-back", "ti-checklist"],
      duration: "1–3 days",
      deliverable: "Live integration",
      progress: 88
    },
    {
      name: "Monitoring",
      tag: "Phase 08",
      phase: "Phase 08 — Monitoring",
      title: "Continuous health & performance",
      desc: "Real-time dashboards, alert thresholds, and proactive SLA monitoring keep your integration running at peak performance — 24/7, with a dedicated support team.",
      items: ["Real-time dashboards", "Alert & escalation rules", "SLA performance tracking", "Quarterly health reviews"],
      icons: ["ti-dashboard", "ti-bell", "ti-chart-bar", "ti-calendar-check"],
      duration: "Ongoing",
      deliverable: "Monthly reports",
      progress: 100
    }
  ];

  let activeIndex = 0;
  const listEl   = document.getElementById('steps-list');
  const innerEl  = document.getElementById('detail-inner');

  /* ── Render detail panel for a given step index ── */
  function renderDetail(idx) {
    const s = steps[idx];

    /* Fade out */
    innerEl.classList.remove('visible');

    setTimeout(() => {
      innerEl.innerHTML = `
        <p class="pt-detail-phase">${s.phase}</p>
        <h3 class="pt-detail-title">${s.title}</h3>

        <div class="pt-progress">
          <div class="pt-progress-bar">
            <div class="pt-progress-fill" style="width: ${s.progress}%"></div>
          </div>
          <span class="pt-progress-label">Phase ${idx + 1} of ${steps.length}</span>
        </div>

        <p class="pt-detail-desc">${s.desc}</p>

        <div class="pt-detail-items">
          ${s.items.map((item, i) => `
            <div class="pt-detail-item">
              <i class="ti ${s.icons[i]}" aria-hidden="true"></i>
              <span>${item}</span>
            </div>
          `).join('')}
        </div>

        <div class="pt-detail-meta">
          <div class="pt-meta-item">
            <i class="ti ti-clock" aria-hidden="true"></i>
            ${s.duration}
          </div>
          <div class="pt-meta-item">
            <i class="ti ti-file-check" aria-hidden="true"></i>
            ${s.deliverable}
          </div>
        </div>
      `;

      /* Fade in */
      innerEl.classList.add('visible');
    }, 150);

    /* Update active state on step buttons */
    document.querySelectorAll('.pt-step').forEach((el, i) => {
      el.classList.toggle('active', i === idx);
      el.setAttribute('aria-current', i === idx ? 'true' : 'false');
    });

    activeIndex = idx;
  }

  /* ── Build step list ── */
  steps.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.className = 'pt-step' + (i === 0 ? ' active' : '');
    btn.setAttribute('type', 'button');
    btn.setAttribute('aria-label', `Step ${i + 1}: ${s.name}`);
    btn.setAttribute('aria-current', i === 0 ? 'true' : 'false');

    btn.innerHTML = `
      <div class="pt-step-left">
        <div class="pt-step-num">${String(i + 1).padStart(2, '0')}</div>
        <div class="pt-step-line" aria-hidden="true"></div>
      </div>
      <div class="pt-step-info">
        <p class="pt-step-name">${s.name}</p>
        <p class="pt-step-tag">${s.tag}</p>
      </div>
    `;

    btn.addEventListener('click', () => renderDetail(i));

    listEl.appendChild(btn);
  });

  /* ── Keyboard navigation: arrow keys cycle through steps ── */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      renderDetail((activeIndex + 1) % steps.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      renderDetail((activeIndex - 1 + steps.length) % steps.length);
    }
  });

  /* ── Auto-advance: every 6 seconds cycle to next step ── */
  let autoTimer = setInterval(() => {
    renderDetail((activeIndex + 1) % steps.length);
  }, 6000);

  /* Stop auto-advance when user interacts manually */
  listEl.addEventListener('click', () => {
    clearInterval(autoTimer);
  });

  /* ── Init first panel ── */
  renderDetail(0);

})();
/* ─────────────────────────────────────────
   benefits.js — Benefits Section
   Stat bar animation + list item entrance
   ───────────────────────────────────────── */

(function () {

  /* ── Animate stat bars on scroll into view ── */
  const fills   = document.querySelectorAll('.bx-stat-fill');
  const statWrap = document.querySelector('.bx-stats');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fills.forEach(fill => {
          const target = fill.getAttribute('data-w');
          fill.style.width = target + '%';
        });
        barObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });

  if (statWrap) barObserver.observe(statWrap);

  /* ── Stagger list items on scroll into view ── */
  const items = document.querySelectorAll('.bx-item');

  items.forEach(item => {
    item.style.opacity    = '0';
    item.style.transform  = 'translateY(14px)';
    item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
  });

  const listObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const idx  = Array.from(items).indexOf(item);

        setTimeout(() => {
          item.style.opacity   = '1';
          item.style.transform = 'translateY(0)';
        }, idx * 55);

        listObserver.unobserve(item);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(item => listObserver.observe(item));

  /* ── CTA arrow nudge on hover (progressive enhancement) ── */
  const cta = document.querySelector('.bx-cta');
  if (cta) {
    cta.addEventListener('mouseenter', () => {
      const icon = cta.querySelector('i');
      if (icon) icon.style.transform = 'translateX(4px)';
    });
    cta.addEventListener('mouseleave', () => {
      const icon = cta.querySelector('i');
      if (icon) icon.style.transform = 'translateX(0)';
    });
  }

})();
/* ─────────────────────────────────────────
   architecture.js
   Layer selection + detail panel rendering
   ───────────────────────────────────────── */

(function () {

  const layerData = [
    {
      label: 'Layer details',
      items: [
        { icon: 'ti-plug',          text: 'REST & SOAP connectors' },
        { icon: 'ti-settings',      text: 'Pre-built adapters' },
        { icon: 'ti-refresh',       text: 'Real-time sync' },
        { icon: 'ti-lock',          text: 'OAuth 2.0 auth' }
      ],
      status: '12 apps connected'
    },
    {
      label: 'Middleware stack',
      items: [
        { icon: 'ti-arrows-exchange', text: 'Apache Kafka queue' },
        { icon: 'ti-sitemap',         text: 'ESB routing engine' },
        { icon: 'ti-bell',            text: 'Event-driven triggers' },
        { icon: 'ti-shield',          text: 'Message encryption' }
      ],
      status: '99.9% uptime'
    },
    {
      label: 'Gateway config',
      items: [
        { icon: 'ti-key',        text: 'JWT token validation' },
        { icon: 'ti-speedboat',  text: 'Rate limiting active' },
        { icon: 'ti-route',      text: 'Smart load balancing' },
        { icon: 'ti-eye',        text: 'Request logging' }
      ],
      status: '<2ms latency'
    },
    {
      label: 'Logic engine',
      items: [
        { icon: 'ti-list-check',      text: 'BPMN 2.0 workflows' },
        { icon: 'ti-code',            text: 'Custom rule scripts' },
        { icon: 'ti-clock',           text: 'Scheduled triggers' },
        { icon: 'ti-alert-triangle',  text: 'Exception handling' }
      ],
      status: '340 rules active'
    },
    {
      label: 'Data layer',
      items: [
        { icon: 'ti-database',      text: 'PostgreSQL primary' },
        { icon: 'ti-server',        text: 'MongoDB for docs' },
        { icon: 'ti-bolt',          text: 'Redis cache layer' },
        { icon: 'ti-shield-check',  text: 'Encrypted at rest' }
      ],
      status: '5ms avg query'
    },
    {
      label: 'Cloud infra',
      items: [
        { icon: 'ti-cloud',         text: 'AWS primary region' },
        { icon: 'ti-copy',          text: 'Multi-AZ failover' },
        { icon: 'ti-box',           text: 'Docker containers' },
        { icon: 'ti-trending-up',   text: 'Auto-scaling enabled' }
      ],
      status: '3 regions active'
    },
    {
      label: 'Analytics',
      items: [
        { icon: 'ti-chart-bar',         text: 'Real-time dashboards' },
        { icon: 'ti-report-analytics',  text: 'Custom BI reports' },
        { icon: 'ti-clock',             text: 'Historical trends' },
        { icon: 'ti-mail',              text: 'Scheduled exports' }
      ],
      status: 'Live data feeds'
    }
  ];

  let activeIdx = 0;
  const detailCol  = document.getElementById('detail-col');
  const layerBtns  = document.querySelectorAll('.arch-section .layer');
  const flowNodes  = document.querySelectorAll('.arch-section .flow-node');
  const arrowDots  = document.querySelectorAll('.arch-section .arrow-dot');

  /* ── Render detail panel ── */
  function renderDetail(idx) {
    const d = layerData[idx];
    const flowNote = idx === 0
      ? `<div class="detail-item"><i class="ti ti-player-play" aria-hidden="true"></i>Entry point</div>`
      : `<div class="detail-item"><i class="ti ti-arrow-down" aria-hidden="true"></i>Receives from layer ${String(idx).padStart(2,'0')}</div>`;
    const nextNote = idx === 6
      ? `<div class="detail-item"><i class="ti ti-flag" aria-hidden="true"></i>Terminal layer</div>`
      : `<div class="detail-item"><i class="ti ti-arrow-down" aria-hidden="true"></i>Passes to layer ${String(idx + 2).padStart(2,'0')}</div>`;

    detailCol.innerHTML = `
      <div class="detail-box">
        <p class="detail-label">${d.label}</p>
        <div class="detail-items">
          ${d.items.map(item => `
            <div class="detail-item">
              <i class="ti ${item.icon}" aria-hidden="true"></i>
              ${item.text}
            </div>`).join('')}
        </div>
        <div class="status-row">
          <div class="status-dot"></div>
          <span class="status-text">${d.status}</span>
        </div>
      </div>
      <div class="detail-box">
        <p class="detail-label">Data flow</p>
        <div class="detail-items">
          ${flowNote}
          ${nextNote}
          <div class="detail-item"><i class="ti ti-shield-check" aria-hidden="true"></i>TLS 1.3 encrypted</div>
        </div>
      </div>
    `;
  }

  /* ── Update active states ── */
  function select(idx) {
    activeIdx = idx;

    layerBtns.forEach((el, i) => el.classList.toggle('active', i === idx));
    flowNodes.forEach((el, i) => el.classList.toggle('active', i === idx));
    arrowDots.forEach((el, i) => el.classList.toggle('active', i === idx));

    renderDetail(idx);
  }

  /* ── Bind layer buttons ── */
  layerBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => select(i));
  });

  /* ── Bind flow nodes ── */
  flowNodes.forEach((node, i) => {
    node.addEventListener('click', () => select(i));
  });

  /* ── Keyboard: arrow keys cycle layers ── */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); select((activeIdx + 1) % 7); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); select((activeIdx - 1 + 7) % 7); }
  });

  /* ── Init ── */
  select(0);

})();

//case study
document.addEventListener('DOMContentLoaded', function () {

  // ── Scroll reveal ──────────────────────────────────────
  var reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ── Animated result numbers on card entry ──────────────
  var cards = document.querySelectorAll('.cs-card');

  if ('IntersectionObserver' in window) {
    var cardObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateResults(entry.target);
          cardObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    cards.forEach(function (card) { cardObs.observe(card); });
  }

  function animateResults(card) {
    var nums = card.querySelectorAll('.result-num');
    nums.forEach(function (el) {
      var full = el.textContent.trim();
      // extract leading number (may be "AED 2", "78", "3", "99.9", etc.)
      var match = full.match(/([\d.]+)/);
      if (!match) return;

      var target = parseFloat(match[1]);
      var prefix = full.slice(0, full.indexOf(match[0]));
      // unit is inside the .result-unit child — preserve it
      var unitEl = el.querySelector('.result-unit');
      var unitText = unitEl ? unitEl.outerHTML : '';
      var decimals = (match[1].indexOf('.') !== -1) ? match[1].split('.')[1].length : 0;

      var duration = 1400;
      var startTime = null;

      function step(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        var val = (target * ease).toFixed(decimals);
        el.innerHTML = prefix + val + unitText;
        if (progress < 1) requestAnimationFrame(step);
        else el.innerHTML = prefix + target.toFixed(decimals) + unitText;
      }

      requestAnimationFrame(step);
    });
  }

});

// why us 
document.addEventListener('DOMContentLoaded', function () {

  // ── Fix: td with flex needs an inner wrapper ────────────────────────
  // The feat-cell already has icon + text as direct children in HTML.
  // Wrap them in .feat-cell-inner so display:flex works correctly.
  document.querySelectorAll('.feat-cell').forEach(function (td) {
    var inner = document.createElement('div');
    inner.className = 'feat-cell-inner';
    while (td.firstChild) inner.appendChild(td.firstChild);
    td.appendChild(inner);
  });

  // ── Apply header sisgain class ───────────────────────────────────────
  var sisgainTh = document.querySelector('thead .col-sisgain');
  if (sisgainTh) sisgainTh.classList.add('header-sisgain');

  // ── Build mobile cards from table rows ──────────────────────────────
  buildMobileCards();

  // ── Scroll reveal ────────────────────────────────────────────────────
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ── Row hover highlight ───────────────────────────────────────────────
  document.querySelectorAll('.row-item').forEach(function (row) {
    row.addEventListener('mouseenter', function () {
      row.style.background = 'rgba(255,255,255,.022)';
    });
    row.addEventListener('mouseleave', function () {
      row.style.background = '';
    });
  });

  // ── Build mobile card list ───────────────────────────────────────────
  function buildMobileCards() {
    var mobileWrap = document.querySelector('.mobile-cards');
    if (!mobileWrap) return;

    var rows = document.querySelectorAll('.row-item');
    var html = '';

    rows.forEach(function (row) {
      var iconEl    = row.querySelector('.feat-icon');
      var textEl    = row.querySelector('.feat-text');
      var pillYes   = row.querySelector('.sisgain-cell .pill');
      var pillNo    = row.querySelector('.vendor-cell .pill');

      var iconHtml  = iconEl  ? iconEl.outerHTML  : '';
      var strong    = textEl  ? textEl.querySelector('strong').textContent : '';
      var sub       = textEl  ? textEl.querySelector('span').textContent   : '';
      var yesHtml   = pillYes ? pillYes.outerHTML : '';
      var noHtml    = pillNo  ? pillNo.outerHTML  : '';

      html += '<div class="mc-item">';
      html += '  <div class="mc-header">' + iconHtml + '<div><strong>' + strong + '</strong><span>' + sub + '</span></div></div>';
      html += '  <div class="mc-body">';
      html += '    <div class="mc-col"><div class="mc-col-label">SISGAIN</div>' + yesHtml + '</div>';
      html += '    <div class="mc-col"><div class="mc-col-label">Typical Vendor</div>' + noHtml + '</div>';
      html += '  </div>';
      html += '</div>';
    });

    mobileWrap.innerHTML = html;
  }

});

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

item.querySelector(".faq-question").addEventListener("click",()=>{

faqItems.forEach(faq=>{

if(faq!==item){

faq.classList.remove("active");

}

});

item.classList.toggle("active");

});

});

document.addEventListener('DOMContentLoaded', function () {

  // ── Scroll reveal ──────────────────────────────────────────────────
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ── Counter animation for trust numbers ───────────────────────────
  var countersAnimated = false;
  var trustItems = document.querySelectorAll('.trust-num');

  function animateCounters() {
    if (countersAnimated) return;
    var sectionTop = document.querySelector('.trust-row');
    if (!sectionTop) return;
    var rect = sectionTop.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      countersAnimated = true;
      trustItems.forEach(function (el) {
        var supEl = el.querySelector('.trust-sup');
        var supHtml = supEl ? supEl.outerHTML : '';
        var rawText = el.textContent.trim();
        // e.g. "500+", "99%", "AED 10M+", "8+"
        var numMatch = rawText.match(/([\d.]+)/);
        if (!numMatch) return;
        var target = parseFloat(numMatch[1]);
        var prefix = rawText.slice(0, rawText.indexOf(numMatch[0]));
        var decimals = numMatch[1].includes('.') ? numMatch[1].split('.')[1].length : 0;
        var duration = 1400, start = null;

        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var ease = 1 - Math.pow(1 - p, 3);
          var val = (target * ease).toFixed(decimals);
          el.innerHTML = prefix + val + supHtml;
          if (p < 1) requestAnimationFrame(step);
          else el.innerHTML = prefix + target.toFixed(decimals) + supHtml;
        }
        requestAnimationFrame(step);
      });
    }
  }

  window.addEventListener('scroll', animateCounters, { passive: true });
  animateCounters();

  // ── Video play button interaction (featured) ───────────────────────
  var featVideo = document.getElementById('featVideo');
  if (featVideo) {
    function playFeatured() {
      // In production: replace with actual YouTube/Vimeo embed or native video
      // For now, show a visual feedback state
      featVideo.style.opacity = '0.7';
      featVideo.style.pointerEvents = 'none';
      setTimeout(function () {
        alert('Video player would open here.\nReplace with your YouTube or Vimeo embed URL.');
        featVideo.style.opacity = '1';
        featVideo.style.pointerEvents = 'auto';
      }, 150);
    }
    featVideo.addEventListener('click', playFeatured);
    featVideo.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playFeatured(); }
    });
  }

  // ── Card video badges ──────────────────────────────────────────────
  document.querySelectorAll('.card-video-badge').forEach(function (btn) {
    btn.addEventListener('click', function () {
      alert('Video testimonial player — replace with embed URL for this client.');
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
    });
  });

  // ── Mobile slider (swipe between cards) ───────────────────────────
  var grid = document.querySelector('.tst-grid');
  var dots = document.querySelectorAll('.dot');
  var cards = document.querySelectorAll('.tst-card');
  var currentCard = 0;
  var touchStartX = 0;
  var touchEndX = 0;

  function isMobileSlider() { return window.innerWidth <= 767; }

  function updateDots(idx) {
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === idx);
    });
  }

  function showCard(idx) {
    if (!isMobileSlider()) return;
    currentCard = Math.max(0, Math.min(idx, cards.length - 1));
    cards.forEach(function (c, i) {
      c.style.display = i === currentCard ? 'flex' : 'none';
    });
    updateDots(currentCard);
  }

  // Dot clicks
  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      showCard(parseInt(dot.getAttribute('data-index')));
    });
  });

  // Touch swipe
  if (grid) {
    grid.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    grid.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].clientX;
      var diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) showCard(currentCard + 1);
        else showCard(currentCard - 1);
      }
    }, { passive: true });
  }

  // On resize: reset card visibility
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (isMobileSlider()) {
        showCard(currentCard);
      } else {
        cards.forEach(function (c) { c.style.display = ''; });
      }
    }, 120);
  });

});