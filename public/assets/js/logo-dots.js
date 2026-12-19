/* BravoEntertainmentGroup — dot-matrix logo hero.
   Technique ported from the alchemy/GECOMO particle logo:
   sample the brand logo into thousands of coloured particles and let them
   swarm in from off-canvas, then spring back after a pointer swipe. */
(function () {
  if (window.__logoDotsLoaded) return;
  window.__logoDotsLoaded = true;

  var R = 55, DRAG = 0.22, PUSH = 2.2, SPRING = 0.018, DAMP = 0.9, MAXV = 60;

  function showFallback(canvas, src, alt) {
    if (!canvas || !canvas.parentNode) return;
    canvas.style.display = 'none';
    if (canvas.parentNode.querySelector('.hero__logo-fallback')) return;
    var img = document.createElement('img');
    img.className = 'hero__logo-fallback';
    img.src = src;
    img.alt = alt || 'BravoEntertainmentGroup';
    img.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;padding:7% 9%;box-sizing:border-box;';
    canvas.parentNode.insertBefore(img, canvas.nextSibling);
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
      var off = document.createElement('canvas');
      off.width = SAMPLE_W; off.height = sh;
      var och = off.getContext('2d', { willReadFrequently: true });
      och.drawImage(img, 0, 0, SAMPLE_W, sh);
      var data = och.getImageData(0, 0, SAMPLE_W, sh).data;

      var step = isPhone ? 2.6 : 1.35;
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
      var ren = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, alpha: true });
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      ren.setPixelRatio(dpr);
      ren.setClearColor(0x000000, 0);
      var scene = new THREE.Scene();
      var cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);

      var P = new Float32Array(n * 3), C = new Float32Array(cr), V = new Float32Array(n * 2), H = new Float32Array(n * 2);
      var geo = new THREE.BufferGeometry();
      var pa = new THREE.BufferAttribute(P, 3); pa.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('position', pa);
      geo.setAttribute('color', new THREE.BufferAttribute(C, 3));
      var mat = new THREE.PointsMaterial({ size: 2, sizeAttenuation: false, vertexColors: true, toneMapped: false });
      scene.add(new THREE.Points(geo, mat));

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
        mat.size = Math.max(0.8, step * sc * 1.25) * dpr;
        Rr = R * Math.min(1.25, Math.max(0.7, W / 520));
      }
      window.addEventListener('resize', size);
      size();

      /* ---- start state: scattered outside the canvas (or home if reduced motion) ---- */
      for (var k = 0; k < n; k++) {
        if (reduce) {
          P[k * 3] = H[k * 2]; P[k * 3 + 1] = H[k * 2 + 1];
        } else {
          var ang = Math.random() * 6.28318, d2 = (0.6 + Math.random() * 0.9) * Math.max(W, Hh) * 1.15;
          P[k * 3] = Math.cos(ang) * d2;
          P[k * 3 + 1] = Math.sin(ang) * d2;
        }
      }
      /* gentle per-particle stagger + slow idle wobble */
      var delay = new Float32Array(n), phase = new Float32Array(n);
      for (var q = 0; q < n; q++) { delay[q] = Math.random() * 0.35; phase[q] = Math.random() * 6.28318; }
      var t0 = performance.now();

      /* ---- pointer scatter (scene coords relative to canvas centre) ---- */
      var mx = -1e5, my = -1e5, dx = 0, dy = 0, lx = null, ly = null, live = false;
      function toScene(e) {
        var r = canvas.getBoundingClientRect();
        return { x: e.clientX - (r.left + r.width / 2), y: (r.top + r.height / 2) - e.clientY };
      }
      function move(e) {
        var p = toScene(e);
        if (lx !== null) {
          dx = p.x - lx; dy = p.y - ly;
          var l = Math.sqrt(dx * dx + dy * dy);
          if (l > MAXV) { dx *= MAXV / l; dy *= MAXV / l; }
        }
        lx = mx = p.x; ly = my = p.y; live = true;
      }
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('pointerdown', move, { passive: true });
      window.addEventListener('pointerleave', function () { live = false; lx = ly = null; mx = my = -1e5; });
      window.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') { live = false; lx = ly = null; mx = my = -1e5; } });

      /* ---- main loop ---- */
      var running = true;
      document.addEventListener('visibilitychange', function () {
        running = !document.hidden;
        if (running && !reduce) requestAnimationFrame(loop);
      });

      function loop(now) {
        if (!running) return;
        var R2 = Rr * Rr, sp = SPRING, t = (now || performance.now()) - t0, tm = t * 0.00065;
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
          if (reduce || t * 0.001 >= delay[i]) {
            var tx = H[h] + Math.sin(tm + phase[i]) * 0.45;
            var ty = H[h + 1] + Math.cos(tm * 0.9 + phase[i]) * 0.45;
            vx += (tx - px) * sp; vy += (ty - py) * sp;
          }
          vx *= DAMP; vy *= DAMP;
          P[j] = px + vx; P[j + 1] = py + vy; V[h] = vx; V[h + 1] = vy;
        }
        dx *= 0.85; dy *= 0.85;
        pa.needsUpdate = true;
        ren.render(scene, cam);
        if (!reduce) requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
      window.__dotsDiag = function () {
        var s = 0;
        for (var i = 0; i < n; i++) {
          var ax = P[i * 3] - H[i * 2], ay = P[i * 3 + 1] - H[i * 2 + 1];
          s += Math.sqrt(ax * ax + ay * ay);
        }
        return { n: n, meanDisp: +(s / n).toFixed(3), w: W, h: Hh, dpr: dpr, step: step };
      };
    }
  }

  window.JBELogoDots = { mount: mount };
})();
