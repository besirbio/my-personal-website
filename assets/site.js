/* BioBesir — shared behaviour */
(function () {
  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }


  // Dropdown menus in the main navigation
  var drops = document.querySelectorAll('.nav-drop');
  drops.forEach(function (d) {
    var b = d.querySelector('.nav-drop-btn');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !d.classList.contains('open');
      drops.forEach(function (o) { o.classList.remove('open'); o.querySelector('.nav-drop-btn').setAttribute('aria-expanded', 'false'); });
      d.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav-drop')) drops.forEach(function (o) { o.classList.remove('open'); o.querySelector('.nav-drop-btn').setAttribute('aria-expanded', 'false'); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') drops.forEach(function (o) { o.classList.remove('open'); o.querySelector('.nav-drop-btn').setAttribute('aria-expanded', 'false'); }); });

  // Close the mobile menu after choosing a link on the same page
  if (nav && toggle) nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = 'Menu'; }); });

  // Year in footer
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Writing filters
  var filterBar = document.querySelector('[data-filters]');
  if (filterBar) {
    var buttons = filterBar.querySelectorAll('button');
    var items = document.querySelectorAll('.essay-item');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        var f = btn.dataset.filter;
        items.forEach(function (it) { it.hidden = !(f === 'all' || it.dataset.kind === f); });
      });
    });
  }

  // Study search
  var input = document.getElementById('study-search');
  if (input && window.MATERIALS) {
    var out = document.getElementById('results');
    var status = document.getElementById('search-status');
    var base = input.dataset.base || '';
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var href = function (h) { return /^https?:/.test(h) ? h : base + h; };
    var render = function () {
      var q = input.value.trim().toLowerCase();
      if (q.length < 2) { out.innerHTML = ''; status.textContent = ''; return; }
      var words = q.split(/\s+/);
      var hits = window.MATERIALS.filter(function (l) {
        var hay = (l.title + ' ' + l.gradeLabel + ' ' + l.code + ' ' + l.res.map(function (r) { return r.label; }).join(' ')).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      });
      status.textContent = hits.length ? hits.length + (hits.length === 1 ? ' lesson' : ' lessons') + ' found' : 'No lessons match “' + input.value.trim() + '”. Try a shorter word, like “cell” or “blood”.';
      out.innerHTML = hits.length ? '<ul class="lessons">' + hits.map(function (l) {
        return '<li class="lesson"><span class="code">' + esc(l.code || '') + '</span>' +
          '<span class="title">' + esc(l.title) + '<a class="where" href="' + esc(base + 'studying-materials/' + l.page) + '">' + esc(l.gradeLabel) + '</a></span>' +
          '<ul class="res">' + l.res.map(function (r) {
            var ext = /^(https?:|simulations\/)/.test(r.href) || /\.(pdf|pptx)$/i.test(r.href);
            return '<li><a class="t-' + r.type + '" href="' + esc(href(r.href)) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><span class="dot"></span>' + esc(r.label) + '</a></li>';
          }).join('') + '</ul></li>';
      }).join('') + '</ul>' : '';
    };
    input.addEventListener('input', render);
    if (input.value) render();
  }

  // Home: living Elodea leaf cells under the microscope (chloroplasts stream around each cell; view pans slowly)
  var canvas = document.getElementById('scope');
  if (canvas && canvas.getContext) {
    var seed = 11;
    var rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var ctx = canvas.getContext('2d');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var TW = 2400, cells = [], tile = null, dpr = 1, CW = 0, CH = 0, rowsH = 0;

    // build one seamless tissue strip (TW wide) of brick-like cells
    var build = function () {
      seed = 11; cells = [];
      var y = 0, rowH;
      while (y < 420) {
        rowH = 46 + rnd() * 14;
        var ws = [], sum = 0;
        while (sum < TW) { var w = 120 + rnd() * 70; ws.push(w); sum += w; }
        var k = TW / sum, x = rnd() * 60;
        for (var i = 0; i < ws.length; i++) {
          var w2 = ws[i] * k, cell = { x: x, y: y, w: w2, h: rowH, dir: rnd() < 0.5 ? 1 : -1, speed: 9 + rnd() * 9, pl: [] };
          // chloroplasts placed along the inside of the wall
          var n = Math.round((w2 + rowH) * 0.16 + rnd() * 4);
          for (var c = 0; c < n; c++) cell.pl.push({ s: rnd(), d: 0.18 + rnd() * 0.55, r: 3.4 + rnd() * 1.4, a: rnd() * 6.28, tint: rnd() });
          // nucleus in about a third of the cells
          if (rnd() < 0.35) cell.nuc = { u: 0.2 + rnd() * 0.6, v: 0.3 + rnd() * 0.4 };
          cells.push(cell);
          x += w2;
        }
        y += rowH;
      }
      rowsH = y;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      tile = document.createElement('canvas');
      tile.width = Math.round(TW * dpr); tile.height = Math.round(rowsH * dpr);
      var t = tile.getContext('2d');
      t.scale(dpr, dpr);
      t.fillStyle = '#c9dfa8'; t.fillRect(0, 0, TW, rowsH);
      cells.forEach(function (cl) {
        for (var dx = -TW; dx <= TW; dx += TW) {
          var x0 = cl.x + dx;
          if (x0 > TW || x0 + cl.w < 0) continue;
          // cell interior (vacuole) with a soft lighter centre
          var g = t.createLinearGradient(0, cl.y, 0, cl.y + cl.h);
          g.addColorStop(0, '#e2efcd'); g.addColorStop(0.5, '#eef6e0'); g.addColorStop(1, '#dcebc4');
          t.fillStyle = g;
          rr(t, x0 + 2.2, cl.y + 2.2, cl.w - 4.4, cl.h - 4.4, 7); t.fill();
          // cell wall: thin bright line + darker edge
          t.lineWidth = 1.2; t.strokeStyle = 'rgba(96, 132, 58, 0.55)';
          rr(t, x0 + 2.2, cl.y + 2.2, cl.w - 4.4, cl.h - 4.4, 7); t.stroke();
          if (cl.nuc) {
            var nx = x0 + cl.w * cl.nuc.u, ny = cl.y + cl.h * cl.nuc.v;
            t.beginPath(); t.ellipse(nx, ny, 9, 7, 0.3, 0, Math.PI * 2);
            t.fillStyle = 'rgba(170, 176, 150, 0.55)'; t.fill();
            t.lineWidth = 1; t.strokeStyle = 'rgba(110, 120, 90, 0.5)'; t.stroke();
            t.beginPath(); t.arc(nx + 2, ny - 1, 2.2, 0, Math.PI * 2); t.fillStyle = 'rgba(100, 104, 80, 0.55)'; t.fill();
          }
        }
      });
      // middle lamella between cells
      t.strokeStyle = 'rgba(150, 190, 100, 0.9)'; t.lineWidth = 1.4;
      cells.forEach(function (cl) { for (var dx = -TW; dx <= TW; dx += TW) { rr(t, cl.x + dx + 0.7, cl.y + 0.7, cl.w - 1.4, cl.h - 1.4, 8); t.stroke(); } });
    };
    function rr(c, x, y, w, h, r) {
      c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
      c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
    }
    // point on a rounded rectangle path inset from the wall, parameter s in [0,1)
    function along(cl, s, inset) {
      var x = cl.x + inset, y = cl.y + inset, w = cl.w - 2 * inset, h = cl.h - 2 * inset, P = 2 * (w + h), d = ((s % 1) + 1) % 1 * P;
      if (d < w) return [x + d, y, 0];
      d -= w; if (d < h) return [x + w, y + d, Math.PI / 2];
      d -= h; if (d < w) return [x + w - d, y + h, Math.PI];
      d -= w; return [x, y + h - d, -Math.PI / 2];
    }
    var resize = function () {
      CW = canvas.clientWidth; CH = canvas.clientHeight;
      canvas.width = Math.round(CW * dpr); canvas.height = Math.round(CH * dpr);
    };
    build(); resize();
    var pan = 0, time = 0;
    var draw = function () {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var scale = Math.max(1.2, CH / 190);
      var oy = (rowsH * scale - CH) / 2 / scale;
      ctx.save(); ctx.scale(scale, scale); ctx.translate(0, -oy);
      var vw = CW / scale, px = pan % TW;
      for (var rep = -1; rep * TW - px < vw; rep++) {
        var bx = rep * TW - px;
        if (bx + TW < 0) continue;
        ctx.drawImage(tile, 0, 0, tile.width, tile.height, bx, 0, TW, rowsH);
        ctx.save(); ctx.translate(bx, 0);
        for (var i = 0; i < cells.length; i++) {
          var cl = cells[i];
          if (cl.x + bx > vw + 10 || cl.x + cl.w + bx < -10) continue;
          var P = 2 * (cl.w + cl.h);
          for (var k = 0; k < cl.pl.length; k++) {
            var p = cl.pl[k];
            var s = p.s + cl.dir * time * cl.speed / P;
            var inset = 5 + p.d * 7;
            var q = along(cl, s, inset);
            ctx.beginPath(); ctx.ellipse(q[0], q[1], p.r, p.r * 0.72, q[2] + Math.sin(time * 0.8 + p.a) * 0.4, 0, Math.PI * 2);
            ctx.fillStyle = p.tint < 0.5 ? '#3d8a2c' : (p.tint < 0.8 ? '#4f9d33' : '#2f7425'); ctx.fill();
            ctx.beginPath(); ctx.arc(q[0] - p.r * 0.25, q[1] - p.r * 0.2, p.r * 0.35, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(190, 230, 140, 0.55)'; ctx.fill();
          }
        }
        ctx.restore();
      }
      ctx.restore();
    };
    draw();
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { resize(); draw(); }, 120); });
    if (!reduce) {
      var last = 0, visible = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
      }
      var loop = function (ts) {
        if (visible && ts - last > 33) { var dt = last ? Math.min((ts - last) / 1000, 0.1) : 0.033; time += dt; pan += dt * 9; draw(); last = ts; }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }
})();
