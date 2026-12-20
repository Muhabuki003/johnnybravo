/* BravoEntertainmentGroup — dot-matrix logo hero.
   Technique ported from the alchemy/GECOMO particle logo:
   sample the brand logo into thousands of coloured particles and let them
   swarm in from off-canvas, then spring back after a pointer swipe.

   Crisp-at-rest layer: the particles are made of dots (great for motion, but
   a dot grid never matches the clean wordmark at rest — thin strokes like
   ENTERTAINMENT/GROUP break up and read as blurry/speckled, especially at
   small sizes). So once the swarm settles we cross-fade to the actual brand
   PNG, sized and placed on the exact same geometry as the particles, and
   pause the WebGL loop. A pointer swipe inside the stage wakes the dots,
   scatters them, and they settle back to the crisp logo. Reduced-motion and
   no-WebGL users get the crisp logo straight away. */
(function () {
  if (window.__logoDotsLoaded) return;
  window.__logoDotsLoaded = true;

  var R = 55, DRAG = 0.22, PUSH = 2.2, SPRING = 0.018, DAMP = 0.9, MAXV = 60;
  var WOBBLE = 0.22, SETTLE = 0.42, FADE_MS = 240;

  function makeCrisp(canvas, src, alt) {
    var parent = canvas.parentNode;
    var img = parent.querySelector('.hero__logo-crisp');
    if (img) return img;
    img = document.createElement('img');
    img.className = 'hero__logo-crisp';
    img.src = src;
    img.alt = alt || 'BravoEntertainmentGroup';
    img.draggable = false;
    img.style.cssText =
      'position:absolute;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none;' +
      'user-select:none;-webkit-user-select:none;z-index:1;will-change:opacity;' +
      'transition:opacity ' + FADE_MS + 'ms ease;';
    parent.insertBefore(img, canvas.nextSibling);
    return img;
  }

  function showFallback(canvas, src, alt) {
    if (!canvas || !canvas.parentNode) return;
    canvas.style.display = 'none';
    var img = makeCrisp(canvas, src, alt);
    img.className = 'hero__logo-fallback';
    img.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;' +
      'padding:7% 9%;box-sizing:border-box;z-index:1;opacity:1;pointer-events:none;';
  }

  function mount(canvas, opts) {
    opts = opts || {};
    var src = opts.src || 'assets/img/bravo-entertainment-group-rev.png';
    var alt = opts.alt || 'BravoEntertainmentGroup';
    if (!window.THREE) { showFallback(canvas, src, alt); return null; }

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var img = new Image();
    img.onerror = function () { showFallback(canvas, src, alt); };
    img.onload = function () {
      try { init(); } catch (e) { showFallback(canvas, src, alt); }
    };
    img.src = src;

    function init() {
      var isPhone = Math.min(window.innerWidth, window.innerHeight) < 600;

      /* ---- sample the logo into particles (transparent PNG -> alpha mask) ----
         Sample at the PNG's native resolution so the small "ENTERTAINMENT" and
         "GROUP" lines keep every stroke; a 760px downscale dropped letters. */
      var SAMPLE_W = Math.min(1200, img.naturalWidth || img.width || 1026);
      var aspect = img.height / img.width;
      var sh = Math.max(1, Math.round(SAMPLE_W * aspect));

      var crisp = makeCrisp(canvas, src, alt);

      function placeCrisp(W, Hh) {
        var sc = Math.min((W * 0.93) / SAMPLE_W, (Hh * 0.86) / sh);
        var w = SAMPLE_W * sc, h = sh * sc;
        crisp.style.width = w + 'px';
        crisp.style.height = h + 'px';
        crisp.style.left = ((W - w) / 2) + 'px';
        /* Scene y is +up: the particle home centre sits at +Hh*0.03, i.e. Hh*0.03
           ABOVE the canvas middle. Screen top therefore subtracts it so the crisp
           layer lands on the exact same pixels as the dot logo (no jump on wake). */
        crisp.style.top = ((Hh - h) / 2 - Hh * 0.03) + 'px';
      }

      if (reduce) {
        var par = canvas.parentNode;
        var W0 = canvas.clientWidth || par.clientWidth || 1;
        var H0 = canvas.clientHeight || par.clientHeight || 1;
        canvas.style.display = 'none';
        crisp.style.opacity = '1';
        placeCrisp(W0, H0);
        window.addEventListener('resize', function () {
          placeCrisp(par.clientWidth || W0, par.clientHeight || H0);
        });
        return;
      }

      var step = isPhone ? 2.6 : 2.0;
      var off = document.createElement('canvas');
      off.width = SAMPLE_W; off.height = sh;
      var och = off.getContext('2d', { willReadFrequently: true });
      och.drawImage(img, 0, 0, SAMPLE_W, sh);
      var data = och.getImageData(0, 0, SAMPLE_W, sh).data;

      var hx = [], hy = [], cr = [];
      for (var y = 0; y < sh; y += step) {
        for (var x = 0; x < SAMPLE_W; x += step) {
          var i = ((y | 0) * SAMPLE_W + (x | 0)) * 4;
          var a = data[i + 3];
          if (a > 72) {
            hx.push((x - SAMPLE_W / 2) + (Math.random() - 0.5) * step * 0.25);
            hy.push((sh / 2 - y) + (Math.random() - 0.5) * step * 0.25);
            cr.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
          }
        }
      }
      var n = hx.length;
      if (!n) { showFallback(canvas, src, alt); return; }

      /* ---- renderer ---- */
      var ren = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      ren.setPixelRatio(dpr);
      ren.setClearColor(0x000000, 0);
      var scene = new THREE.Scene();
      var cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);

      /* round soft dot sprite — square points read as pixel blocks on edges */
      var dotTex = (function () {
        var s = 64, c = document.createElement('canvas');
        c.width = c.height = s;
        var g = c.getContext('2d');
        var gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
        gr.addColorStop(0, 'rgba(255,255,255,1)');
        gr.addColorStop(0.66, 'rgba(255,255,255,1)');
        gr.addColorStop(0.86, 'rgba(255,255,255,0.75)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.beginPath(); g.arc(s / 2, s / 2, s / 2, 0, 6.28318); g.fill();
        var t = new THREE.CanvasTexture(c);
        t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter;
        return t;
      })();

      var P = new Float32Array(n * 3), C = new Float32Array(cr), V = new Float32Array(n * 2), H = new Float32Array(n * 2);
      var geo = new THREE.BufferGeometry();
      var pa = new THREE.BufferAttribute(P, 3); pa.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('position', pa);
      geo.setAttribute('color', new THREE.BufferAttribute(C, 3));
      var mat = new THREE.PointsMaterial({
        size: 2, sizeAttenuation: false, vertexColors: true, toneMapped: false,
        map: dotTex, transparent: true, alphaTest: 0.05, depthWrite: false, depthTest: false
      });
      scene.add(new THREE.Points(geo, mat));

      canvas.style.transition = 'opacity ' + FADE_MS + 'ms ease';

      var W = 1, Hh = 1, Rr = R;
      function size() {
        W = canvas.clientWidth || 1;
        Hh = canvas.clientHeight || 1;
        ren.setSize(W, Hh, false);
        cam.left = -W / 2; cam.right = W / 2; cam.top = Hh / 2; cam.bottom = -Hh / 2;
        cam.updateProjectionMatrix();
        var sc = Math.min((W * 0.93) / SAMPLE_W, (Hh * 0.86) / sh);
        var cy = Hh * 0.03;
        for (var i = 0; i < n; i++) {
          H[i * 2] = hx[i] * sc;
          H[i * 2 + 1] = cy + hy[i] * sc;
        }
        mat.size = Math.max(0.85, step * sc * 1.3) * dpr;
        Rr = R * Math.min(1.25, Math.max(0.7, W / 520));
        placeCrisp(W, Hh);
      }
      window.addEventListener('resize', size);
      size();

      /* ---- start state: scattered outside the canvas ---- */
      for (var k = 0; k < n; k++) {
        var ang = Math.random() * 6.28318, d2 = (0.6 + Math.random() * 0.9) * Math.max(W, Hh) * 1.15;
        P[k * 3] = Math.cos(ang) * d2;
        P[k * 3 + 1] = Math.sin(ang) * d2;
      }
      /* gentle per-particle stagger + slow idle wobble */
      var delay = new Float32Array(n), phase = new Float32Array(n);
      for (var q = 0; q < n; q++) { delay[q] = Math.random() * 0.35; phase[q] = Math.random() * 6.28318; }
      var t0 = performance.now();

      /* ---- crisp-at-rest cross-fade + wake/sleep ---- */
      var mode = 'dots', running = true, rafId = 0, lastLive = -1e9;

      function schedule() {
        if (!rafId && running) rafId = requestAnimationFrame(loop);
      }
      function toDots() {
        if (mode === 'dots') return;
        mode = 'dots';
        canvas.style.opacity = '1';
        crisp.style.opacity = '0';
        schedule();
      }
      function toCrisp() {
        if (mode === 'crisp') return;
        mode = 'crisp';
        crisp.style.opacity = '1';
        canvas.style.opacity = '0';
      }

      /* ---- pointer scatter (scene coords relative to canvas centre) ---- */
      var mx = -1e5, my = -1e5, dx = 0, dy = 0, lx = null, ly = null, live = false;
      function toScene(e) {
        var r = canvas.getBoundingClientRect();
        return { x: e.clientX - (r.left + r.width / 2), y: (r.top + r.height / 2) - e.clientY };
      }
      function inCanvas(e) {
        var r = canvas.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      }
      function resetPointer() {
        live = false; lx = ly = null; mx = my = -1e5; lastLive = performance.now();
      }
      function move(e) {
        if (!inCanvas(e)) { if (lx !== null) resetPointer(); return; }
        var p = toScene(e);
        if (lx !== null) {
          dx = p.x - lx; dy = p.y - ly;
          var l = Math.sqrt(dx * dx + dy * dy);
          if (l > MAXV) { dx *= MAXV / l; dy *= MAXV / l; }
          if (l > 0.6) { toDots(); lastLive = performance.now(); }
        }
        lx = mx = p.x; ly = my = p.y; live = true;
      }
      function down(e) {
        if (!inCanvas(e)) return;
        toDots(); lastLive = performance.now();
        move(e);
      }
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('pointerdown', down, { passive: true });
      window.addEventListener('pointerleave', resetPointer);
      window.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') resetPointer(); });
      window.addEventListener('pointercancel', resetPointer);

      /* ---- main loop ---- */
      document.addEventListener('visibilitychange', function () {
        running = !document.hidden;
        if (running) schedule();
      });

      function loop(now) {
        rafId = 0;
        if (!running) return;
        var R2 = Rr * Rr, sp = SPRING, nowMs = now || performance.now(), t = nowMs - t0, tm = t * 0.00065;
        var sum = 0;
        for (var i = 0; i < n; i++) {
          var j = i * 3, h = i * 2;
          var px = P[j], py = P[j + 1], vx = V[h], vy = V[h + 1];
          if (live) {
            var ex = px - mx, ey = py - my, d3 = ex * ex + ey * ey;
            if (d3 < R2) {
              var d = Math.sqrt(d3) || 1, f = 1 - d / Rr;
              vx += dx * DRAG * f + ex / d * f * PUSH;
              vy += dy * DRAG * f + ey / d * f * PUSH;
            }
          }
          if (t * 0.001 >= delay[i]) {
            var tx = H[h] + Math.sin(tm + phase[i]) * WOBBLE;
            var ty = H[h + 1] + Math.cos(tm * 0.9 + phase[i]) * WOBBLE;
            vx += (tx - px) * sp; vy += (ty - py) * sp;
          }
          vx *= DAMP; vy *= DAMP;
          P[j] = px + vx; P[j + 1] = py + vy; V[h] = vx; V[h + 1] = vy;
          var ax = P[j] - H[h], ay = P[j + 1] - H[h + 1];
          sum += Math.sqrt(ax * ax + ay * ay);
        }
        dx *= 0.85; dy *= 0.85;
        pa.needsUpdate = true;
        ren.render(scene, cam);
        if (mode === 'dots' && !live && t > 900 && (sum / n) < SETTLE && (nowMs - lastLive) > 350) {
          toCrisp();
          return;
        }
        if (mode === 'dots') schedule();
      }
      schedule();
      window.__dotsDiag = function () {
        var s = 0;
        for (var i = 0; i < n; i++) {
          var ax = P[i * 3] - H[i * 2], ay = P[i * 3 + 1] - H[i * 2 + 1];
          s += Math.sqrt(ax * ax + ay * ay);
        }
        return { n: n, meanDisp: +(s / n).toFixed(3), w: W, h: Hh, dpr: dpr, step: step, mode: mode };
      };
    }
  }

  window.JBELogoDots = { mount: mount };
})();
