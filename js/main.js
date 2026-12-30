(function () {
  "use strict";

  var DATA = window.CV_DATA;
  if (!DATA) return;

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function levenshtein(a, b) {
    var m = a.length;
    var n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = [];
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      var curr = [i];
      for (var k = 1; k <= n; k++) {
        var cost = a[i - 1] === b[k - 1] ? 0 : 1;
        curr[k] = Math.min(prev[k] + 1, curr[k - 1] + 1, prev[k - 1] + cost);
      }
      prev = curr;
    }
    return prev[n];
  }

  function renderCoverInner(project) {
    if (project.cover) {
      return '<img src="' + esc(project.cover) + '" alt="' + esc(project.keyword + " \u2014 " + project.title) + '" loading="lazy" />';
    }
    var bg = project.sleeveBg || "#2F5BFF";
    var fg = project.sleeveFg || "#14161C";
    var topStack = (project.stack || []).slice(0, 2).join(" \u00b7 ");
    return (
      '<div class="sleeve" style="--sleeve-bg:' + esc(bg) + ";--sleeve-fg:" + esc(fg) + '">' +
        '<div class="sleeve-top"><span>' + esc(project.sleeveIcon || "\u25a3") + '</span><span class="mono">' + esc(project.year) + '</span></div>' +
        '<div class="sleeve-kw">' + esc(project.keyword) + '</div>' +
        '<div class="sleeve-stack">' + esc(topStack) + '</div>' +
      '</div>'
    );
  }

  /* =========================================================
     1. RENDER STATIC DATA SECTIONS
     ========================================================= */
  function renderStats() {
    var el = $("#stats-grid");
    if (!el) return;
    el.innerHTML = DATA.stats.map(function (s) {
      return (
        '<div class="stat-card" data-accent="' + esc(s.accent) + '">' +
          '<div class="stat-val">' + esc(s.value) + '</div>' +
          '<div class="stat-label">' + esc(s.label) + '</div>' +
        '</div>'
      );
    }).join("");
  }

  function renderSkills() {
    var el = $("#skills-grid");
    if (!el) return;
    el.innerHTML = DATA.skills.map(function (rack) {
      return (
        '<article class="skill-rack" data-color="' + esc(rack.color) + '">' +
          '<div class="skill-rack-head">' +
            '<h3>' + esc(rack.group) + '</h3>' +
            '<span class="skill-count">' + rack.items.length + '</span>' +
          '</div>' +
          '<div class="skill-rack-body">' +
            rack.items.map(function (item) {
              return '<span class="chip">' + esc(item) + '</span>';
            }).join("") +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderJourney() {
    var el = $("#journey-grid");
    if (!el) return;
    var j = DATA.journey;

    var awardsHtml =
      '<article class="journey-block" data-kind="awards">' +
        '<div class="journey-block-title"><span class="journey-tag">HONORS</span><span>Awards</span></div>' +
        '<div class="timeline">' +
          j.awards.map(function (a) {
            return (
              '<div class="tl-item">' +
                '<span class="tl-date">' + esc(a.date) + '</span>' +
                '<div class="tl-title">' + esc(a.title) + '</div>' +
                '<div class="tl-meta">' + esc(a.meta) + '</div>' +
                '<div class="tl-detail">' + esc(a.detail) + '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</article>';

    var leadershipHtml =
      '<article class="journey-block" data-kind="leadership">' +
        '<div class="journey-block-title"><span class="journey-tag">ROLES</span><span>Leadership &amp; Experience</span></div>' +
        '<div class="timeline">' +
          j.leadership.map(function (item) {
            return (
              '<div class="tl-item">' +
                '<span class="tl-date">' + esc(item.date) + '</span>' +
                '<div class="tl-title">' + esc(item.title) + '</div>' +
                '<div class="tl-detail">' + esc(item.detail) + '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</article>';

    var eduHtml =
      '<article class="journey-block" data-kind="education">' +
        '<div class="journey-block-title"><span class="journey-tag">ACADEMIC</span><span>Education</span></div>' +
        '<div class="timeline">' +
          j.education.map(function (e) {
            return (
              '<div class="tl-item">' +
                '<span class="tl-date">' + esc(e.date) + '</span>' +
                '<div class="tl-title">' + esc(e.school) + '</div>' +
                '<div class="tl-meta">' + esc(e.degree) + '</div>' +
                (e.detail ? '<div class="tl-detail">' + esc(e.detail) + '</div>' : "") +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</article>';

    var langHtml =
      '<article class="journey-block" data-kind="languages">' +
        '<div class="journey-block-title"><span class="journey-tag">SPEAK</span><span>Languages &amp; Proficiency</span></div>' +
        '<div class="lang-list">' +
          j.languages.map(function (l) {
            return (
              '<div class="lang-row">' +
                '<div class="lang-row-top">' +
                  '<strong>' + esc(l.name) + '</strong>' +
                  '<span class="lang-level">' + esc(l.level) + '</span>' +
                '</div>' +
                (l.detail ? '<div class="tl-detail">' + esc(l.detail) + '</div>' : "") +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</article>';

    el.innerHTML = awardsHtml + leadershipHtml + eduHtml + langHtml;
  }

  /* =========================================================
     2. WORK TAPES + FILTER + EXPAND/COLLAPSE
     ========================================================= */
  var activeCategory = "all";

  function renderFilters() {
    var el = $("#work-filters");
    if (!el) return;
    el.innerHTML = DATA.categories.map(function (c) {
      return (
        '<button type="button" class="filter-btn" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === activeCategory ? "true" : "false") + '">' +
          esc(c.label) +
        '</button>'
      );
    }).join("");

    el.addEventListener("click", function (ev) {
      var btn = ev.target.closest(".filter-btn");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-cat") || "all";
      $$(".filter-btn", el).forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      applyFilter();
    });
  }

  function renderWorkTapes() {
    var list = $("#work-list");
    if (!list) return;

    list.innerHTML = DATA.projects.map(function (p) {
      var panelId = "panel-" + p.id;
      var hasMedia = Boolean(p.cover);
      var actions = [];
      if (p.liveUrl) {
        actions.push('<a class="btn btn-primary btn-sm" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">Live Site &nearr;</a>');
      }

      return (
        '<li id="tape-' + esc(p.id) + '" class="tape' + (reducedMotion ? "" : " pre") + '" data-id="' + esc(p.id) + '" data-cat="' + esc(p.cat) + '">' +
          '<div class="tape-card">' +
            '<button type="button" class="tape-head" aria-expanded="false" aria-controls="' + esc(panelId) + '">' +
              '<span class="tape-tab">' + esc(p.year) + '</span>' +
              '<span class="tape-kw">' + esc(p.keyword) + '</span>' +
              '<span class="tape-title">' + esc(p.title) + '</span>' +
              (p.featured ? '<span class="tape-badge">FEATURED</span>' : "") +
              '<span class="tape-toggle" aria-hidden="true">+</span>' +
            '</button>' +
            '<div id="' + esc(panelId) + '" class="tape-panel" hidden>' +
              '<div class="tape-panel-grid' + (hasMedia ? " has-media" : "") + '">' +
                '<div>' +
                  '<div class="tape-meta">' +
                    '<span><strong>Role:</strong> ' + esc(p.role) + '</span>' +
                    '<span><strong>Period:</strong> ' + esc(p.dates) + '</span>' +
                  '</div>' +
                  '<div class="chip-row">' +
                    p.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join("") +
                  '</div>' +
                  '<ul class="tape-bullets">' +
                    p.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join("") +
                  '</ul>' +
                  (actions.length ? '<div class="tape-actions">' + actions.join("") + '</div>' : "") +
                '</div>' +
                (hasMedia
                  ? '<div class="tape-preview"><img src="' + esc(p.cover) + '" alt="' + esc(p.title) + ' preview" loading="lazy" /></div>'
                  : "") +
              '</div>' +
            '</div>' +
          '</div>' +
        '</li>'
      );
    }).join("");

    list.addEventListener("click", function (ev) {
      var head = ev.target.closest(".tape-head");
      if (!head) return;
      var li = head.closest(".tape");
      toggleTape(li);
    });

    if (!reducedMotion && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("pre");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
      $$(".tape", list).forEach(function (li) { io.observe(li); });
    } else {
      $$(".tape", list).forEach(function (li) { li.classList.remove("pre"); });
    }
  }

  function setTapeOpen(li, open) {
    if (!li) return;
    var head = $(".tape-head", li);
    var panel = $(".tape-panel", li);
    if (!head || !panel) return;
    li.classList.toggle("is-open", open);
    head.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = !open;
  }

  function toggleTape(li) {
    if (!li) return;
    var isOpen = li.classList.contains("is-open");
    setTapeOpen(li, !isOpen);
  }

  function applyFilter() {
    $$("#work-list .tape").forEach(function (li) {
      var show = activeCategory === "all" || li.getAttribute("data-cat") === activeCategory;
      li.hidden = !show;
      if (show) li.classList.remove("pre");
    });
  }

  function openAndScrollToProject(projectId) {
    var li = $("#tape-" + projectId);
    if (!li) return;
    if (li.hidden) {
      activeCategory = "all";
      $$("#work-filters .filter-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-cat") === "all" ? "true" : "false");
      });
      applyFilter();
    }
    li.classList.remove("pre");
    setTapeOpen(li, true);
    li.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    var head = $(".tape-head", li);
    if (head) head.focus({ preventScroll: true });
  }

  /* =========================================================
     3. HERO TERMINAL QUICK-FIND
     ========================================================= */
  function setupQuickFind() {
    var form = $("#qf-form");
    var input = $("#qf-input");
    var tray = $("#qf-tray");
    var sug = $("#qf-sug");
    if (!form || !input || !tray || !sug) return;

    var debounceTimer = null;

    function findExact(queryNorm) {
      return DATA.projects.filter(function (p) {
        return norm(p.keyword) === queryNorm || norm(p.id) === queryNorm;
      });
    }

    function findMatches(queryNorm) {
      var scored = [];
      DATA.projects.forEach(function (p) {
        var kw = norm(p.keyword);
        var aliases = (p.aliases || []).map(norm);
        var titleN = norm(p.title);
        var rank = 99;
        if (kw === queryNorm) rank = 0;
        else if (kw.indexOf(queryNorm) === 0) rank = 1;
        else if (aliases.some(function (a) { return a.indexOf(queryNorm) === 0; })) rank = 2;
        else if (titleN.indexOf(queryNorm) > -1) rank = 3;
        if (rank < 99) scored.push({ project: p, rank: rank });
      });
      scored.sort(function (a, b) { return a.rank - b.rank; });
      return scored.map(function (x) { return x.project; });
    }

    function renderSuggestions(queryNorm) {
      sug.innerHTML = "";
      if (!queryNorm) return;
      if (findExact(queryNorm).length) return;
      var matches = findMatches(queryNorm).slice(0, 4);
      matches.forEach(function (p) {
        var li = document.createElement("li");
        li.innerHTML =
          '<button type="button" class="qf-sug-item" data-open-id="' + esc(p.id) + '">' +
            '<span class="qf-sug-kw">' + esc(p.keyword) + '</span>' +
            '<span class="qf-sug-title">' + esc(p.title) + '</span>' +
          '</button>';
        sug.appendChild(li);
      });
    }

    function renderAnswer() {
      var raw = input.value.trim();
      var q = norm(raw);
      if (!q) {
        tray.innerHTML = "";
        return;
      }

      var exact = findExact(q);
      if (exact.length === 1) {
        var p = exact[0];
        var buttons = [];
        if (p.liveUrl) {
          buttons.push('<a class="btn btn-primary btn-sm" href="' + esc(p.liveUrl) + '" target="_blank" rel="noopener">Live &nearr;</a>');
        }
        buttons.push('<button type="button" class="btn btn-outline btn-sm" data-jump-id="' + esc(p.id) + '">Details &darr;</button>');

        tray.innerHTML =
          '<div class="qf-result">' +
            '<div class="qf-cover">' + renderCoverInner(p) + '</div>' +
            '<div class="qf-info">' +
              '<h3>' + esc(p.keyword) + '</h3>' +
              '<p>' + esc(p.title) + ' &middot; ' + esc(p.year) + '</p>' +
              '<div class="qf-actions">' + buttons.join("") + '</div>' +
            '</div>' +
          '</div>';
        return;
      }

      var matches = findMatches(q);
      if (matches.length) {
        tray.innerHTML = "";
        return;
      }

      // Fuzzy Levenshtein <= 2 suggestion
      var bestKw = null;
      var bestDist = 9;
      DATA.projects.forEach(function (p) {
        var candidates = [p.keyword].concat(p.aliases || []);
        candidates.forEach(function (cand) {
          var d = levenshtein(q, norm(cand));
          if (d < bestDist) {
            bestDist = d;
            bestKw = p.keyword;
          }
        });
      });

      var suggestionHtml =
        bestKw && bestDist <= 2 && bestDist < Math.max(2, q.length)
          ? 'Did you mean <button type="button" class="qf-suggest-btn" data-fill="' + esc(bestKw) + '">' + esc(bestKw) + '</button>?'
          : "Try SKORGE, DRAGIT, PHOTOBOOTH, STEGO, or browse the machine below.";

      tray.innerHTML =
        '<div class="qf-miss">' +
          'No project named <strong>' + esc(raw.toUpperCase().slice(0, 18)) + '</strong>. ' + suggestionHtml +
        '</div>';
    }

    input.addEventListener("input", function () {
      var q = norm(input.value);
      renderSuggestions(q);
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(renderAnswer, 180);
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      clearTimeout(debounceTimer);
      renderAnswer();
      var q = norm(input.value);
      if (!q) return;
      var exact = findExact(q);
      if (exact.length === 1) {
        openAndScrollToProject(exact[0].id);
        return;
      }
      var matches = findMatches(q);
      if (matches.length === 1) {
        input.value = matches[0].keyword;
        renderSuggestions(norm(input.value));
        renderAnswer();
        openAndScrollToProject(matches[0].id);
      }
    });

    tray.addEventListener("click", function (ev) {
      var fillBtn = ev.target.closest("[data-fill]");
      if (fillBtn) {
        input.value = fillBtn.getAttribute("data-fill") || "";
        renderSuggestions(norm(input.value));
        renderAnswer();
        input.focus();
        return;
      }
      var jumpBtn = ev.target.closest("[data-jump-id]");
      if (jumpBtn) {
        openAndScrollToProject(jumpBtn.getAttribute("data-jump-id"));
      }
    });

    sug.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-open-id]");
      if (!btn) return;
      var id = btn.getAttribute("data-open-id");
      var proj = DATA.projects.find(function (p) { return p.id === id; });
      if (proj) {
        input.value = proj.keyword;
        sug.innerHTML = "";
        renderAnswer();
        openAndScrollToProject(proj.id);
      }
    });

    var chips = $("#qf-chips");
    if (chips) {
      chips.addEventListener("click", function (ev) {
        var chip = ev.target.closest("[data-quick]");
        if (!chip) return;
        input.value = chip.getAttribute("data-quick") || "";
        sug.innerHTML = "";
        renderAnswer();
      });
    }
  }

  function gearPath(cx, cy, teeth, rOuter, rRoot) {
    var pts = [];
    var step = (Math.PI * 2) / teeth;
    for (var i = 0; i < teeth; i++) {
      var a = i * step;
      var a0 = a - step * 0.5 + step * 0.06;
      var a1 = a - step * 0.22;
      var a2 = a + step * 0.22;
      var a3 = a + step * 0.5 - step * 0.06;
      pts.push([a0, rRoot], [a1, rOuter], [a2, rOuter], [a3, rRoot]);
    }
    return pts.map(function (p, i) {
      return (i ? "L" : "M") +
        (cx + p[1] * Math.cos(p[0])).toFixed(2) + " " +
        (cy + p[1] * Math.sin(p[0])).toFixed(2);
    }).join(" ") + " Z";
  }

  function renderGears() {
    var d = gearPath(100, 100, 12, 95, 78);
    $$(".gear-teeth").forEach(function (p) {
      p.setAttribute("d", d);
    });
  }

  /* =========================================================
     4. THE BELT MACHINE (STADIUM LOOP + GEARS + RUNNER)
     ========================================================= */
  var beltState = {
    beltEl: null,
    svgEl: null,
    loopPath: null,
    sheenPath: null,
    gearLeft: null,
    gearRight: null,
    runnerEl: null,
    cards: [],
    nearViewport: true,
    vertical: false,
    w: 0,
    h: 0,
    r: 132,
    topPad: 22,
    padX: 56,
    cy1: 108,
    cy2: 364,
    L: 400,
    P: 1600,
    visibleCards: [],
    swing: 0
  };

  function setupBelt() {
    var beltEl = $("#belt");
    var cardsEl = $("#belt-cards");
    if (!beltEl || !cardsEl) return;

    var beltProjects = DATA.projects.filter(function (p) { return p.onBelt; });

    cardsEl.innerHTML = beltProjects.map(function (p) {
      var href = p.liveUrl ? p.liveUrl : "#tape-" + p.id;
      var extra = p.liveUrl
        ? ' target="_blank" rel="noopener"'
        : ' data-open-tape="' + esc(p.id) + '"';
      return (
        '<a class="belt-card" href="' + esc(href) + '"' + extra + ' title="' + esc(p.keyword + " \u2014 " + p.title) + '">' +
          '<div class="belt-card-inner">' +
            '<div class="belt-thumb">' + renderCoverInner(p) + '</div>' +
            '<div class="belt-card-label">' + esc(p.keyword) + '</div>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    cardsEl.addEventListener("click", function (ev) {
      var link = ev.target.closest("[data-open-tape]");
      if (!link) return;
      ev.preventDefault();
      openAndScrollToProject(link.getAttribute("data-open-tape"));
    });

    if (reducedMotion) return;

    beltState.beltEl = beltEl;
    beltState.svgEl = $("#belt-svg");
    beltState.loopPath = $("#belt-loop-path");
    beltState.sheenPath = $("#belt-sheen-path");
    beltState.gearLeft = $("#gear-left");
    beltState.gearRight = $("#gear-right");
    beltState.runnerEl = $("#gear-runner");
    beltState.cards = $$(".belt-card", cardsEl);

    if ("IntersectionObserver" in window) {
      var bio = new IntersectionObserver(function (entries) {
        beltState.nearViewport = entries[0].isIntersecting;
      }, { rootMargin: "240px 0px 240px 0px" });
      bio.observe(beltEl);
    }

    measureBelt();
    updateBelt(window.scrollY, 0);
  }

  function measureBelt() {
    var st = beltState;
    if (!st.beltEl) return;
    var cs = getComputedStyle(st.beltEl);
    var r = parseFloat(cs.getPropertyValue("--r")) || 132;
    var topPad = parseFloat(cs.getPropertyValue("--top")) || 20;
    var padX = parseFloat(cs.getPropertyValue("--pad-x")) || 0;
    var w = st.beltEl.clientWidth;
    var h = st.beltEl.clientHeight;
    var isVertical = window.innerWidth < 760;

    st.vertical = isVertical;
    st.r = r;
    st.topPad = topPad;
    st.padX = padX;
    st.h = h;

    var d;
    if (isVertical) {
      st.w = w;
      var cx = w / 2;
      st.cy1 = topPad + r;
      st.cy2 = Math.max(st.cy1 + 60, h - 92 - r);
      st.L = st.cy2 - st.cy1;
      st.P = 2 * st.L + 2 * Math.PI * r;
      d = [
        "M", cx - r, st.cy1,
        "A", r, r, 0, 0, 1, cx + r, st.cy1,
        "L", cx + r, st.cy2,
        "A", r, r, 0, 0, 1, cx - r, st.cy2,
        "L", cx - r, st.cy1,
        "Z"
      ].join(" ");
    } else {
      st.w = Math.max(w, r * 2 + padX * 2 + 20);
      st.L = Math.max(20, st.w - padX * 2 - r * 2);
      st.P = 2 * st.L + 2 * Math.PI * r;
      var cx1 = padX + r;
      var cx2 = st.w - padX - r;
      var cy = topPad + r;
      d = [
        "M", cx1, cy - r,
        "L", cx2, cy - r,
        "A", r, r, 0, 0, 1, cx2, cy + r,
        "L", cx1, cy + r,
        "A", r, r, 0, 0, 1, cx1, cy - r,
        "Z"
      ].join(" ");
    }

    // Keep generous card spacing on mobile portrait loop while showing all 10 cards on wider viewports
    var maxCards = isVertical ? 6 : st.w < 740 ? 8 : st.cards.length;
    st.visibleCards = [];
    for (var i = 0; i < st.cards.length; i++) {
      var show = i < maxCards;
      st.cards[i].hidden = !show;
      if (show) st.visibleCards.push(st.cards[i]);
    }

    if (st.svgEl) {
      st.svgEl.setAttribute("viewBox", "0 0 " + st.w + " " + h);
    }
    if (st.loopPath) st.loopPath.setAttribute("d", d);
    if (st.sheenPath) st.sheenPath.setAttribute("d", d);
  }

  function stadiumPoint(s) {
    var st = beltState;
    var r = st.r;
    var L = st.L;
    var P = st.P;
    var halfArc = Math.PI * r;
    var pos = ((s % P) + P) % P;

    if (st.vertical) {
      var cx = st.w / 2;
      if (pos < L) {
        return { x: cx + r, y: st.cy1 + pos, bottom: false };
      }
      pos -= L;
      if (pos < halfArc) {
        var b1 = pos / r;
        return { x: cx + r * Math.cos(b1), y: st.cy2 + r * Math.sin(b1), bottom: true };
      }
      pos -= halfArc;
      if (pos < L) {
        return { x: cx - r, y: st.cy2 - pos, bottom: true };
      }
      pos -= L;
      var b2 = Math.PI + pos / r;
      return { x: cx + r * Math.cos(b2), y: st.cy1 + r * Math.sin(b2), bottom: false };
    }

    var cx1 = st.padX + r;
    var cx2 = st.w - st.padX - r;
    var cy = st.topPad + r;

    if (pos < L) {
      return { x: cx1 + pos, y: cy - r, bottom: false };
    }
    pos -= L;
    if (pos < halfArc) {
      var a1 = -Math.PI / 2 + pos / r;
      return { x: cx2 + r * Math.cos(a1), y: cy + r * Math.sin(a1), bottom: a1 > 0 };
    }
    pos -= halfArc;
    if (pos < L) {
      return { x: cx2 - pos, y: cy + r, bottom: true };
    }
    pos -= L;
    var a2 = Math.PI / 2 + pos / r;
    return { x: cx1 + r * Math.cos(a2), y: cy + r * Math.sin(a2), bottom: a2 < Math.PI };
  }

  function updateBelt(scrollY, velocity) {
    var st = beltState;
    if (!st.beltEl || !st.visibleCards.length) return;

    var offset = scrollY * 0.6;
    var targetSwing = clamp(velocity * 0.55, -14, 14);
    st.swing += (targetSwing - st.swing) * 0.22;

    var deg = (offset / st.r) * (180 / Math.PI);
    var rotStr = "rotate(" + deg.toFixed(2) + "deg)";
    if (st.gearLeft) st.gearLeft.style.transform = rotStr;
    if (st.gearRight) st.gearRight.style.transform = rotStr;
    if (st.sheenPath) st.sheenPath.style.strokeDashoffset = (-offset).toFixed(1);

    if (st.runnerEl) {
      var moving = Math.abs(velocity) > 0.6;
      st.runnerEl.classList.toggle("running", moving);
      if (velocity < -0.6) st.runnerEl.classList.add("reverse");
      else if (velocity > 0.6) st.runnerEl.classList.remove("reverse");
    }

    var n = st.visibleCards.length;
    var step = st.P / n;
    for (var i = 0; i < n; i++) {
      var pt = stadiumPoint(offset + i * step);
      var cardSwing = pt.bottom ? st.swing : -st.swing;
      st.visibleCards[i].style.transform =
        "translate3d(" + pt.x.toFixed(1) + "px," + pt.y.toFixed(1) + "px,0) rotate(" + cardSwing.toFixed(2) + "deg)";
    }
  }

  /* =========================================================
     5. THE CABLE RIDER + LANYARD SWAY + SECTION TAG + SOCKET
     ========================================================= */
  var rigState = {
    rig: null,
    track: null,
    cable: null,
    rider: null,
    swayEl: null,
    tagEl: null,
    socketEl: null,
    ethStatus: null,
    badgeEl: null,
    sections: [],
    riderSway: 0,
    badgeSway: 0,
    dragging: false,
    idleTimer: null,
    waveTimer: null,
    lastScrollY: window.scrollY || 0,
    rafId: 0
  };

  function setupRigAndScroll() {
    rigState.rig = $("#rig");
    rigState.track = $("#rig-track");
    rigState.cable = $("#cable");
    rigState.rider = $("#rider");
    rigState.swayEl = $("#rider-sway");
    rigState.tagEl = $("#rig-tag");
    rigState.socketEl = $("#eth-socket");
    rigState.ethStatus = $("#eth-status");
    rigState.badgeEl = $("#lanyard-badge");

    rigState.sections = [
      { id: "start", dock: "start", el: $("#start"), label: "START" },
      { id: "stats", dock: "start", el: $("#stats"), label: "STATS" },
      { id: "machine", dock: "machine", el: $("#machine"), label: "MACHINE" },
      { id: "work", dock: "work", el: $("#work"), label: "WORK" },
      { id: "skills", dock: "skills", el: $("#skills"), label: "SKILLS" },
      { id: "journey", dock: "skills", el: $("#journey"), label: "JOURNEY" },
      { id: "contact", dock: "contact", el: $("#contact"), label: "CONTACT" }
    ].filter(function (s) { return Boolean(s.el); });

    var dockItems = $$("#mobile-dock .dock-item");

    if (reducedMotion || !rigState.rig) return;

    function scrollToClientY(clientY) {
      var margin = 20;
      var rigH = rigState.rig ? rigState.rig.clientHeight || window.innerHeight : window.innerHeight;
      var riderH = rigState.rider ? rigState.rider.offsetHeight || 96 : 96;
      var usable = Math.max(1, rigH - riderH - margin * 2);
      var ratio = clamp((clientY - margin - riderH * 0.4) / usable, 0, 1);
      var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, ratio * maxScroll);
    }

    // Dragging the rider directly acts as a scrollbar
    if (rigState.rider) {
      rigState.rider.addEventListener("pointerdown", function (ev) {
        ev.preventDefault();
        rigState.dragging = true;
        rigState.rig.classList.add("dragging");
        if (rigState.rider.setPointerCapture) {
          rigState.rider.setPointerCapture(ev.pointerId);
        }
        scrollToClientY(ev.clientY);
      });

      rigState.rider.addEventListener("pointermove", function (ev) {
        if (!rigState.dragging) return;
        scrollToClientY(ev.clientY);
      });

      function endDrag(ev) {
        if (!rigState.dragging) return;
        rigState.dragging = false;
        rigState.rig.classList.remove("dragging");
        if (rigState.rider.releasePointerCapture && ev.pointerId != null) {
          try { rigState.rider.releasePointerCapture(ev.pointerId); } catch (_) {}
        }
      }

      rigState.rider.addEventListener("pointerup", endDrag);
      rigState.rider.addEventListener("pointercancel", endDrag);
    }

    // Clicking anywhere on the cable rail jumps there
    if (rigState.track) {
      rigState.track.addEventListener("click", function (ev) {
        var margin = 20;
        var riderH = rigState.rider ? rigState.rider.offsetHeight || 96 : 96;
        var usable = Math.max(1, window.innerHeight - riderH - margin * 2);
        var ratio = clamp((ev.clientY - margin - riderH * 0.4) / usable, 0, 1);
        var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: ratio * maxScroll, behavior: "smooth" });
      });
    }

    function setRiderState(mode) {
      var r = rigState.rider;
      if (!r) return;
      r.classList.remove("down", "up", "idle", "waving");
      r.classList.add(mode);
    }

    function scheduleIdle() {
      clearTimeout(rigState.idleTimer);
      clearTimeout(rigState.waveTimer);
      rigState.idleTimer = setTimeout(function () {
        if (!rigState.rider) return;
        if (!rigState.rider.classList.contains("landed")) {
          setRiderState("idle");
          rigState.rider.classList.add("waving");
          rigState.waveTimer = setTimeout(function () {
            if (rigState.rider) rigState.rider.classList.remove("waving");
          }, 1400);
        }
        if (beltState.runnerEl) beltState.runnerEl.classList.remove("running");
      }, 900);
    }

    function currentSection() {
      var triggerY = window.innerHeight * 0.4;
      var active = rigState.sections[0] || { label: "START", dock: "start" };
      for (var i = 0; i < rigState.sections.length; i++) {
        var rect = rigState.sections[i].el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          active = rigState.sections[i];
        }
      }
      return active;
    }

    function frame() {
      rigState.rafId = 0;
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var velocity = scrollY - rigState.lastScrollY;
      rigState.lastScrollY = scrollY;

      var docH = document.documentElement.scrollHeight;
      var winH = window.innerHeight;
      var rigH = rigState.rig ? rigState.rig.clientHeight || winH : winH;
      var maxScroll = Math.max(1, docH - winH);
      var p = clamp(scrollY / maxScroll, 0, 1);

      var riderH = rigState.rider ? rigState.rider.offsetHeight || 96 : 96;
      var topMargin = 14;
      var bottomMargin = window.innerWidth < 760 ? 34 : 54;
      var travel = Math.max(20, rigH - riderH - topMargin - bottomMargin);
      var riderY = topMargin + p * travel;

      var landed = p > 0.985;

      // Position rider & Ethernet cable height
      if (rigState.rider) {
        rigState.rider.style.transform = "translate3d(0," + riderY.toFixed(1) + "px,0)";
        rigState.rider.classList.toggle("landed", landed);
      }
      if (rigState.cable) {
        var cableH = landed ? riderY + riderH + 10 : riderY + riderH * 0.2;
        rigState.cable.style.height = Math.max(16, cableH).toFixed(1) + "px";
      }
      rigState.rig.classList.toggle("landed", landed);

      // Footer socket visual status
      if (rigState.socketEl) {
        rigState.socketEl.classList.toggle("connected", landed);
      }
      if (rigState.ethStatus) {
        rigState.ethStatus.textContent = landed ? "connected \u2713" : "waiting\u2026";
      }

      // Section tag label + mobile bottom dock active state
      var cur = currentSection();
      if (rigState.tagEl) {
        rigState.tagEl.textContent = landed ? "CONNECTED \u2713" : cur.label;
      }
      if (dockItems.length) {
        var activeDock = landed ? "contact" : cur.dock;
        dockItems.forEach(function (item) {
          item.classList.toggle("is-active", item.getAttribute("data-sec") === activeDock);
        });
      }

      // Direction states
      if (!landed) {
        if (velocity > 0.8) {
          setRiderState("down");
          scheduleIdle();
        } else if (velocity < -0.8) {
          setRiderState("up");
          scheduleIdle();
        }
      }

      // Velocity sway on rider + hero lanyard badge
      var targetRiderSway = landed ? 0 : clamp(-velocity * 0.45, -13, 13);
      rigState.riderSway += (targetRiderSway - rigState.riderSway) * 0.24;
      if (rigState.swayEl) {
        rigState.swayEl.style.transform = "rotate(" + rigState.riderSway.toFixed(2) + "deg)";
      }

      if (rigState.badgeEl && scrollY < winH * 1.4) {
        var targetBadgeSway = clamp(-velocity * 0.25, -8, 8);
        rigState.badgeSway += (targetBadgeSway - rigState.badgeSway) * 0.16;
        rigState.badgeEl.style.transform = "rotate(" + rigState.badgeSway.toFixed(2) + "deg)";
      }

      // Update belt machine when near viewport
      if (beltState.nearViewport) {
        updateBelt(scrollY, velocity);
      }

      // Keep settling sway smoothly back to zero after scroll stops
      var needSettle =
        Math.abs(rigState.riderSway) > 0.08 ||
        Math.abs(rigState.badgeSway) > 0.08 ||
        (beltState.nearViewport && Math.abs(beltState.swing) > 0.08);
      if (needSettle) {
        rigState.rafId = requestAnimationFrame(frame);
      }
    }

    function requestFrame() {
      if (!rigState.rafId) {
        rigState.rafId = requestAnimationFrame(frame);
      }
    }

    window.addEventListener("scroll", requestFrame, { passive: true });
    window.addEventListener("resize", function () {
      measureBelt();
      requestFrame();
    });

    // Initial render
    frame();
  }

  /* =========================================================
     BOOT
     ========================================================= */
  renderStats();
  renderFilters();
  renderWorkTapes();
  renderSkills();
  renderJourney();
  renderGears();
  setupQuickFind();
  setupBelt();
  setupRigAndScroll();
})();
