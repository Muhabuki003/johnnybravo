/*!
 * liquid-gooey.js — v1.0.0-vanilla
 * Zero-dependency vanilla-JS port of `liquid-gooey`
 *   upstream: https://github.com/Jakubantalik/Libraries  (packages/liquid-gooey/)
 *   demo:     https://gooey.jakubantalik.com
 *
 * What it does
 * ------------
 *   Gooey.morph(container, opts)          → liquid group: touching pieces merge
 *                                           gooily into one silhouette.
 *   Gooey.move(surfaceEl, indicatorEl, o) → the liquid surface trails a moving
 *                                           element (spring lag + droplet tail).
 *   handle.dissolve(true|0..1|options)    → contact melt: the item's imagery
 *                                           warps/mixes where two surfaces meet.
 *
 * Architecture (preserved 1:1 from upstream)
 * ------------------------------------------
 *   * SILHOUETTE layer — one hidden <svg> behind the content holding a plain
 *     blob (<rect>) per item. The goo filter (blur → alpha contrast → atop)
 *     and the shadow chain run HERE, on SVG content, never CSS url() on HTML:
 *     that is the variant WebKit actually renders correctly.
 *   * CONTENT layer — your real DOM, unfiltered and crisp at all times
 *     (focus rings, hit targets, ARIA all intact). Item backgrounds must be
 *     transparent; the liquid below is their surface.
 *   * Measure engine — one rAF loop per group mirrors each item's rendered
 *     rect onto its blob, then SLEEPS COMPLETELY (~0.5s of stillness, zero
 *     idle cost) and is woken by MutationObserver / transition, animation and
 *     pointer events / scroll / ResizeObserver / a 300ms safety tick.
 *   * box-shadow syntax is parsed (shadow parser below) and rebuilt on the
 *     MERGED silhouette: blurred non-spread outer layers become a CSS
 *     drop-shadow() filter on the silhouette <svg> (compositor/GPU), spread
 *     rings and inset layers stay as SVG filter passes (cheap, and not
 *     expressible in CSS).
 *
 * Faithfully ported: Morph (plain merge, plus the `shape` jelly physics:
 * centre/size/radius springs, droplet travel + anticipation, corner timeline,
 * content cross-blur), Move (spring lag, velocity stretch, saturation, the
 * three-circle trailing droplet tail that the goo filter strings into a
 * tongue), the `dissolve` modifier (3 graded turbulence/displacement warp
 * layers sharing one anisotropic noise field, two-liquid erosion by
 * alpha-thresholded noise, the seam blur wash, and the edge hole written onto
 * the original <img> as mask-image), the goo filter chain, the box-shadow
 * parser, the measurement engine + its sleep/wake sources.
 *
 * NOT ported (see the NOT-PORTED notes at the end of this file): upstream's
 * `effect="melt"` (pairwise image-melt layer, imageMelt.tsx) and
 * `effect="bend"` (velocity body bow). Both are opt-in extras beyond the
 * Morph/Move/dissolve surface this port targets; `--lg-bend-*` CSS vars come
 * with bend and are therefore also absent. Approximations are listed there.
 *
 * ---------------------------------------------------------------------------
 * MIT License
 *
 * Copyright (c) 2026 Jakub Antalik
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * ---------------------------------------------------------------------------
 */
;(function (factory) {
  // Plain-script friendly: no imports, no build step, no module system needed.
  // It still hands the object back to CommonJS/ESM-CJS loaders when present.
  var api = factory()
  var g =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof window !== 'undefined'
        ? window
        : typeof self !== 'undefined'
          ? self
          : null
  if (g) g.Gooey = api
  if (typeof module !== 'undefined' && module && module.exports) module.exports = api
})(function () {
  'use strict'

  var SVG_NS = 'http://www.w3.org/2000/svg'
  var MELT_LAYERS = 3
  var counter = 0

  /* ====================================================================== *
   * geometry.ts — blob boxes, border-radius measurement, rounded-rect path
   * ====================================================================== */

  /** Transform-free position of `el` relative to `ancestor` via the offsetParent
   *  chain — the blob mirrors motion separately, so its base box must ignore the
   *  transform currently applied to the wrapper. */
  function offsetTo(el, ancestor) {
    var x = 0
    var y = 0
    var node = el
    while (node && node !== ancestor && ancestor.contains(node)) {
      x += node.offsetLeft
      y += node.offsetTop
      node = node.offsetParent
    }
    return { x: x, y: y }
  }

  function measureRadius(el, w, h) {
    var cs = getComputedStyle(el)
    var parse = function (v) {
      var first = String(v).split(' ')[0]
      if (first.slice(-1) === '%') return ((parseFloat(first) || 0) / 100) * Math.min(w, h)
      return parseFloat(first) || 0
    }
    return [
      parse(cs.borderTopLeftRadius),
      parse(cs.borderTopRightRadius),
      parse(cs.borderBottomRightRadius),
      parse(cs.borderBottomLeftRadius),
    ]
  }

  function normalizeRadius(r) {
    return typeof r === 'number' ? [r, r, r, r] : r
  }

  /** Rounded-rect path with per-corner radii, CSS-style overlap clamping. */
  function roundedRectPath(x, y, w, h, radii) {
    var v = radii.map(function (n) {
      return Math.max(0, n)
    })
    var tl = v[0]
    var tr = v[1]
    var br = v[2]
    var bl = v[3]
    var f = Math.min(
      1,
      w / Math.max(1e-6, tl + tr),
      w / Math.max(1e-6, bl + br),
      h / Math.max(1e-6, tl + bl),
      h / Math.max(1e-6, tr + br),
    )
    tl *= f
    tr *= f
    br *= f
    bl *= f
    return (
      'M ' + (x + tl) + ' ' + y + ' ' +
      'H ' + (x + w - tr) + ' A ' + tr + ' ' + tr + ' 0 0 1 ' + (x + w) + ' ' + (y + tr) + ' ' +
      'V ' + (y + h - br) + ' A ' + br + ' ' + br + ' 0 0 1 ' + (x + w - br) + ' ' + (y + h) + ' ' +
      'H ' + (x + bl) + ' A ' + bl + ' ' + bl + ' 0 0 1 ' + x + ' ' + (y + h - bl) + ' ' +
      'V ' + (y + tl) + ' A ' + tl + ' ' + tl + ' 0 0 1 ' + (x + tl) + ' ' + y + ' Z'
    )
  }

  /* ====================================================================== *
   * shadow.ts — `box-shadow`-syntax parser
   * ====================================================================== */

  function splitTop(s, sep) {
    var parts = []
    var depth = 0
    var cur = ''
    for (var i = 0; i < s.length; i++) {
      var ch = s[i]
      if (ch === '(') depth++
      else if (ch === ')') depth--
      if (depth === 0 && (sep === ',' ? ch === ',' : /\s/.test(ch))) {
        if (cur.trim()) parts.push(cur.trim())
        cur = ''
      } else {
        cur += ch
      }
    }
    if (cur.trim()) parts.push(cur.trim())
    return parts
  }

  var LENGTH = /^[+-]?(\d+\.?\d*|\.\d+)(px)?$/

  function parseShadow(input) {
    if (!input || String(input).trim() === '' || String(input).trim() === 'none') return []
    var out = []
    splitTop(String(input), ',').forEach(function (layer) {
      var tokens = splitTop(layer, ' ')
      if (tokens.length === 0) return
      var inset = tokens.indexOf('inset') >= 0
      var nums = []
      var colorParts = []
      tokens.forEach(function (tok) {
        if (tok === 'inset') return
        if (nums.length < 4 && LENGTH.test(tok)) nums.push(parseFloat(tok))
        else colorParts.push(tok)
      })
      out.push({
        x: nums[0] || 0,
        y: nums[1] || 0,
        blur: nums[2] || 0,
        spread: nums[3] || 0,
        color: colorParts.join(' ') || 'rgba(0, 0, 0, 0.35)',
        inset: inset,
      })
    })
    return out
  }

  /* ====================================================================== *
   * spring.ts — spring → CSS linear() easing, plus a JS evaluator so the
   * DOM and the SVG blob can share one clock.
   * ====================================================================== */

  var presets = {
    snappy: { stiffness: 480, damping: 34, mass: 1 },
    smooth: { stiffness: 190, damping: 26, mass: 1 },
    bouncy: { stiffness: 320, damping: 17, mass: 1 },
  }

  var DT = 1 / 240

  function simulate(c) {
    var x = 0
    var v = 0
    var t = 0
    var settledAt = -1
    var max = 0
    var xs = [0]
    while (t < 10) {
      var a = (-c.stiffness * (x - 1) - c.damping * v) / c.mass
      v += a * DT
      x += v * DT
      t += DT
      xs.push(x)
      if (x > max) max = x
      if (Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.02) {
        if (settledAt < 0) settledAt = t
        if (t - settledAt >= 0.064) break
      } else {
        settledAt = -1
      }
    }
    var duration = settledAt > 0 ? settledAt : t
    var n = Math.round(Math.min(120, Math.max(24, duration * 90)))
    var lastIdx = Math.min(xs.length - 1, duration / DT)
    var values = []
    for (var i = 0; i <= n; i++) {
      var idx = Math.min(xs.length - 1, Math.round((i / n) * lastIdx))
      values.push(Math.round(xs[idx] * 1e4) / 1e4)
    }
    values[values.length - 1] = 1
    return { duration: duration, values: values, overshoots: max > 1.001 }
  }

  var linearOK = null
  function supportsLinear() {
    if (linearOK == null) {
      linearOK =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('transition-timing-function', 'linear(0, 1)')
    }
    return linearOK
  }

  var transitionCache = new Map()

  function resolveTransition(t, reducedMotion) {
    if (reducedMotion) return { duration: 0, easing: 'linear' }
    var cfg = t == null ? 'smooth' : t
    if (typeof cfg === 'object' && 'duration' in cfg) {
      return { duration: cfg.duration, easing: cfg.ease || 'cubic-bezier(0.22, 1, 0.36, 1)' }
    }
    var spring =
      typeof cfg === 'string'
        ? presets[cfg]
        : { stiffness: 300, damping: 24, mass: 1, ...cfg }
    var key = spring.stiffness + '/' + spring.damping + '/' + spring.mass + '/' + supportsLinear()
    var resolved = transitionCache.get(key)
    if (!resolved) {
      var sim = simulate(spring)
      resolved = {
        duration: Math.round(sim.duration * 1000),
        easing: supportsLinear()
          ? 'linear(' + sim.values.join(', ') + ')'
          : sim.overshoots
            ? 'cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
      transitionCache.set(key, resolved)
    }
    return resolved
  }

  var evalCache = new Map()

  /** Evaluate a CSS timing function in JS: `linear(...)` sample lists (what the
   *  spring compiler emits), `cubic-bezier(...)`, and the keyword curves. */
  function easingFunction(spec) {
    var fn = evalCache.get(spec)
    if (fn) return fn
    var lin = /^linear\(([^)]+)\)$/.exec(String(spec).trim())
    var bez = /^cubic-bezier\(([^)]+)\)$/.exec(String(spec).trim())
    if (lin) {
      var values = lin[1].split(',').map(Number)
      fn = function (t) {
        if (t <= 0) return values[0]
        if (t >= 1) return values[values.length - 1]
        var f = t * (values.length - 1)
        var i = Math.floor(f)
        return values[i] + (values[i + 1] - values[i]) * (f - i)
      }
    } else if (bez) {
      var nb = bez[1].split(',').map(Number)
      var x1 = nb[0]
      var y1 = nb[1]
      var x2 = nb[2]
      var y2 = nb[3]
      fn = function (t) {
        if (t <= 0) return 0
        if (t >= 1) return 1
        var lo = 0
        var hi = 1
        for (var i = 0; i < 24; i++) {
          var mid = (lo + hi) / 2
          var xm = 3 * mid * (1 - mid) * (1 - mid) * x1 + 3 * mid * mid * (1 - mid) * x2 + mid * mid * mid
          if (xm < t) lo = mid
          else hi = mid
        }
        var u = (lo + hi) / 2
        return 3 * u * (1 - u) * (1 - u) * y1 + 3 * u * u * (1 - u) * y2 + u * u * u
      }
    } else if (spec === 'ease') {
      fn = easingFunction('cubic-bezier(0.25, 0.1, 0.25, 1)')
    } else if (spec === 'ease-in') {
      fn = easingFunction('cubic-bezier(0.42, 0, 1, 1)')
    } else if (spec === 'ease-out') {
      fn = easingFunction('cubic-bezier(0, 0, 0.58, 1)')
    } else if (spec === 'ease-in-out') {
      fn = easingFunction('cubic-bezier(0.42, 0, 0.58, 1)')
    } else {
      fn = function (t) {
        return Math.min(1, Math.max(0, t))
      }
    }
    evalCache.set(spec, fn)
    return fn
  }

  /* ====================================================================== *
   * filter.tsx — the goo filter + the shadow chain, built imperatively.
   *
   * Alpha-binarize matrix used before spread dilation: the goo alpha has a soft
   * fringe past the opaque edge — dilating it directly pushes a spread ring a
   * pixel out and the fringe reads as a second hairline.
   * ====================================================================== */

  var BINARIZE = '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 60 -29.5'

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag)
    if (attrs) for (var k in attrs) if (attrs[k] != null) el.setAttribute(k, String(attrs[k]))
    return el
  }

  function buildFilterPrimitives(parent, cfg) {
    var blur = cfg.blur
    var contrast = cfg.contrast
    var shadows = cfg.shadows
    var waviness = cfg.waviness || 0
    var wavinessFreq = cfg.wavinessFreq || 0.018
    var wavy = waviness > 0
    // Intercept tracks the slope so the alpha threshold stays near the same
    // crossing as the classic 18/-7 goo pairing.
    var intercept = Math.round((0.5 - contrast * (5 / 12)) * 100) / 100

    parent.appendChild(
      svgEl('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: blur, result: 'blur' }),
    )
    parent.appendChild(
      svgEl('feColorMatrix', {
        in: 'blur',
        type: 'matrix',
        values: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ' + contrast + ' ' + intercept,
        result: 'goo',
      }),
    )
    parent.appendChild(
      svgEl('feComposite', {
        in: 'SourceGraphic',
        in2: 'goo',
        operator: 'atop',
        result: wavy ? 'shape-raw' : 'shape',
      }),
    )
    if (wavy) {
      // The liquid boundary itself undulates: the whole silhouette — edges,
      // neck, shadow source — runs through one gentle displacement field.
      parent.appendChild(
        svgEl('feTurbulence', {
          type: 'fractalNoise',
          baseFrequency: wavinessFreq,
          numOctaves: 2,
          seed: '7',
          result: 'wave-noise',
        }),
      )
      parent.appendChild(
        svgEl('feDisplacementMap', {
          in: 'shape-raw',
          in2: 'wave-noise',
          scale: waviness * 2,
          xChannelSelector: 'R',
          yChannelSelector: 'G',
          result: 'shape',
        }),
      )
    }
    // Binarized silhouette, computed ONCE and shared by every pass that needs
    // it (each inset pass and each spread pass used to run this identically).
    var needsBin = shadows.some(function (s) {
      return s.inset || s.spread !== 0
    })
    if (needsBin) {
      parent.appendChild(
        svgEl('feColorMatrix', { in: 'shape', type: 'matrix', values: BINARIZE, result: 'bin' }),
      )
    }
    shadows.forEach(function (s, i) {
      if (s.inset) {
        // CSS inset emulation on the LIQUID: paint the colour where the
        // silhouette is NOT covered by a shrunk/offset/blurred copy of itself,
        // clipped back to the silhouette.
        var isrc = 'bin'
        // Erode by the SPREAD only — an offset-only inset must leave a strip
        // along one edge and nothing else.
        if (s.spread !== 0) {
          parent.appendChild(
            svgEl('feMorphology', {
              in: isrc,
              operator: s.spread > 0 ? 'erode' : 'dilate',
              radius: Math.abs(s.spread),
              result: 's' + i + '-er',
            }),
          )
          isrc = 's' + i + '-er'
        }
        if (s.x !== 0 || s.y !== 0) {
          parent.appendChild(svgEl('feOffset', { in: isrc, dx: s.x, dy: s.y, result: 's' + i + '-o' }))
          isrc = 's' + i + '-o'
        }
        if (s.blur > 0) {
          parent.appendChild(
            svgEl('feGaussianBlur', { in: isrc, stdDeviation: s.blur / 2, result: 's' + i + '-b' }),
          )
          isrc = 's' + i + '-b'
        }
        parent.appendChild(svgEl('feComposite', { in: 'bin', in2: isrc, operator: 'out', result: 's' + i + '-band' }))
        parent.appendChild(svgEl('feFlood', { floodColor: s.color, result: 's' + i + '-c' }))
        parent.appendChild(
          svgEl('feComposite', { in: 's' + i + '-c', in2: 's' + i + '-band', operator: 'in', result: 's' + i }),
        )
      } else {
        var src = 'shape'
        if (s.spread !== 0) {
          parent.appendChild(
            svgEl('feMorphology', {
              in: 'bin',
              operator: s.spread > 0 ? 'dilate' : 'erode',
              radius: Math.abs(s.spread),
              result: 's' + i + '-sp',
            }),
          )
          src = 's' + i + '-sp'
        }
        if (s.blur > 0) {
          parent.appendChild(
            svgEl('feGaussianBlur', { in: src, stdDeviation: s.blur / 2, result: 's' + i + '-b' }),
          )
          src = 's' + i + '-b'
        }
        if (s.x !== 0 || s.y !== 0) {
          parent.appendChild(svgEl('feOffset', { in: src, dx: s.x, dy: s.y, result: 's' + i + '-o' }))
          src = 's' + i + '-o'
        }
        parent.appendChild(svgEl('feFlood', { floodColor: s.color, result: 's' + i + '-c' }))
        parent.appendChild(
          svgEl('feComposite', { in: 's' + i + '-c', in2: src, operator: 'in', result: 's' + i }),
        )
      }
    })
    if (shadows.length > 0) {
      var merge = svgEl('feMerge', {})
      // CSS paints the first shadow of the list on top: outer passes merge in
      // reverse (among themselves) BELOW the shape; inset passes paint ABOVE
      // it — they live inside the liquid edge.
      shadows
        .map(function (s, i) {
          return !s.inset ? i : -1
        })
        .filter(function (i) {
          return i >= 0
        })
        .reverse()
        .forEach(function (i) {
          merge.appendChild(svgEl('feMergeNode', { in: 's' + i }))
        })
      merge.appendChild(svgEl('feMergeNode', { in: 'shape' }))
      shadows.forEach(function (s, i) {
        if (s.inset) merge.appendChild(svgEl('feMergeNode', { in: 's' + i }))
      })
      parent.appendChild(merge)
    }
  }

  /* ====================================================================== *
   * LiquidItem.tsx — public knobs → raw engine options
   * ====================================================================== */

  function clamp01(v) {
    return Math.min(1, Math.max(0, v))
  }

  /** Damping ratio from a 0..1 bounciness knob. 0.5 lands exactly on the tuned
   *  defaults' ratio (≈0.45); 0 is critically damped; 1 is very springy. */
  function zeta(bounce) {
    return Math.max(0.12, 1 - 1.1 * clamp01(bounce))
  }

  var EVOLVE_DEFAULTS = {
    massStiffness: 320,
    massDamping: 17,
    sizeStiffness: 170,
    sizeDamping: 11.5,
    radiusStiffness: 900,
    radiusDamping: 60,
    contentBlur: 7,
    roundness: 1,
    cornerDuration: 460,
    cornerDelay: 0,
    cornerEase: 'cubic-bezier(0.3, 1.05, 0.4, 1)',
    anticipation: 90,
    travel: 32,
  }

  var MOVE_DEFAULTS = {
    stiffness: 380,
    damping: 18,
    stretch: 0.18,
    // NOTE: upstream's LiquidItem maps its normalized `trail` knob (default
    // 0.575) with `0.8 * k` → 0.46, which is exactly this raw default.
    tail: 0.46,
    force: 0.5,
    bend: 0,
    bendX: 0,
  }

  function mapMorphSprings(t) {
    t = t || {}
    var s = Math.max(0.25, t.speed == null ? 1 : t.speed)
    // Damping scales with ζ(bounce)/ζ(0.5) so (speed 1, bounce 0.5) reproduces
    // EVOLVE_DEFAULTS exactly; stiffness × s² + damping × s keeps the ratio, so
    // `speed` changes tempo without changing character.
    var k = zeta(t.bounce == null ? 0.5 : t.bounce) / zeta(0.5)
    return {
      massStiffness: EVOLVE_DEFAULTS.massStiffness * s * s,
      massDamping: EVOLVE_DEFAULTS.massDamping * s * k,
      sizeStiffness: EVOLVE_DEFAULTS.sizeStiffness * s * s,
      sizeDamping: EVOLVE_DEFAULTS.sizeDamping * s * k,
      // The radius spring stays critically damped at every bounce setting — the
      // roundness envelope supplies the liquid look; a bouncing radius reads as
      // flicker, not jelly.
      radiusStiffness: EVOLVE_DEFAULTS.radiusStiffness * s * s,
      radiusDamping: EVOLVE_DEFAULTS.radiusDamping * s,
      cornerDuration: EVOLVE_DEFAULTS.cornerDuration / s,
      contentBlur: t.contentBlur == null ? EVOLVE_DEFAULTS.contentBlur : t.contentBlur,
    }
  }

  /** `strength` is the engine's own ceiling: it scales warp/blur/gravity/mix AND
   *  the hole that erases the image's edge together, so a weak dissolve reads
   *  as a shallower liquid rather than an erased edge with nothing there. */
  function mapDissolve(d) {
    var k = typeof d === 'number' ? clamp01(d) : 1
    return {
      warp: 26,
      blur: 8,
      pull: 4,
      mix: 0.7,
      gravity: 60,
      taper: 1,
      warpFreq: 1.7,
      flowSpeed: 22,
      detail: 2,
      zone: 18,
      range: 49,
      releaseMs: 110,
      strength: k,
      active: true,
      // seamBlur intentionally absent: unset means "1.6 × blur" (the engine's
      // own default), 0 disables the seam wash layer.
    }
  }

  function normalizeDissolve(d) {
    if (d == null || d === false) return null
    if (typeof d === 'object') return Object.assign(mapDissolve(true), d)
    return mapDissolve(d)
  }

  function mapMove(t) {
    t = t || {}
    var p = clamp01(t.springiness == null ? 0.5 : t.springiness)
    // Exponential feel curve centred on the default: 0 → ~120, 0.5 → 380,
    // 1 → ~1200. Damping rescales with √stiffness and ζ(wobble) so the default
    // knob positions reproduce MOVE_DEFAULTS exactly.
    var stiffness = MOVE_DEFAULTS.stiffness * Math.pow(10, p - 0.5)
    var damping =
      MOVE_DEFAULTS.damping *
      Math.sqrt(stiffness / MOVE_DEFAULTS.stiffness) *
      (zeta(t.wobble == null ? 0.5 : t.wobble) / zeta(0.5))
    return {
      stiffness: stiffness,
      damping: damping,
      stretch: 0.5 * clamp01(t.stretch == null ? 0.36 : t.stretch),
      tail: 0.8 * clamp01(t.trail == null ? 0.575 : t.trail),
      force: t.force == null ? MOVE_DEFAULTS.force : t.force,
      bend: 0,
      bendX: 0,
    }
  }

  /* ====================================================================== *
   * observer.ts — the shared per-group measurement engine (Morph + Move +
   * dissolve). Sleeps entirely when nothing moves.
   * ====================================================================== */

  function smoothstep(t) {
    var c = clamp01(t)
    return c * c * (3 - 2 * c)
  }

  /** Quantize a value so near-identical frames produce IDENTICAL strings and
   *  the dirty-checks can skip the DOM write — WebKit re-rasterizes a filter's
   *  whole region on any primitive-attribute write, identical value or not. */
  function q(v, step) {
    return Math.round(v / step) * step
  }

  /** Semi-implicit Euler spring step; returns [position, velocity]. */
  function springStep(cur, vel, target, k, c, dt) {
    var a = k * (target - cur) - c * vel
    var v = vel + a * dt
    return [cur + v * dt, v]
  }

  /** Spring advance over a WALL-CLOCK dt, substepped at ≤1/60s so the
   *  integration stays stable no matter how long the frame gap was. */
  function springSteps(cur, vel, target, k, c, dt) {
    var n = Math.max(1, Math.ceil(dt * 60))
    var h = dt / n
    var p = cur
    var v = vel
    while (n-- > 0) {
      var step = springStep(p, v, target, k, c, h)
      p = step[0]
      v = step[1]
    }
    return [p, v]
  }

  var cornerEaseCache = new Map()
  /** Evaluate a CSS timing function at progress t — lets the engine's corner
   *  timeline match the element's CSS transition exactly. */
  function easingFn(spec) {
    var fn = cornerEaseCache.get(spec)
    if (fn) return fn
    var m = /cubic-bezier\(([^)]+)\)/.exec(spec)
    if (m) {
      var nb = m[1].split(',').map(Number)
      var x1 = nb[0]
      var y1 = nb[1]
      var x2 = nb[2]
      var y2 = nb[3]
      fn = function (t) {
        if (t <= 0) return 0
        if (t >= 1) return 1
        var lo = 0
        var hi = 1
        for (var i = 0; i < 24; i++) {
          var mid = (lo + hi) / 2
          var x = 3 * mid * (1 - mid) * (1 - mid) * x1 + 3 * mid * mid * (1 - mid) * x2 + mid * mid * mid
          if (x < t) lo = mid
          else hi = mid
        }
        var u = (lo + hi) / 2
        return 3 * u * (1 - u) * (1 - u) * y1 + 3 * u * u * (1 - u) * y2 + u * u * u
      }
    } else if (spec === 'ease-in-out') {
      fn = easingFn('cubic-bezier(0.42, 0, 0.58, 1)')
    } else {
      fn = function (t) {
        return clamp01(t)
      }
    }
    cornerEaseCache.set(spec, fn)
    return fn
  }

  /** Clamp a CSS corner radius for use as an SVG rect `rx`.
   *
   *  SVG clamps `rx` to w/2 and `ry` (defaulted from rx) to h/2 INDEPENDENTLY,
   *  so a large radius on a wide short box — the `border-radius: 999px` pill
   *  idiom — degenerates into an ellipse. */
  function pillRadius(r, w, h) {
    return Math.max(0, Math.min(r, Math.min(w, h) / 2))
  }

  function cornerTotalOf(eo) {
    return Math.max(0, eo.cornerDelay) + Math.max(1, eo.cornerDuration)
  }

  /** Pre-downscaled copy of an <img> for the melt patterns. The pattern draws
   *  its source at display size on EVERY filter-graph execution — megapixel
   *  photos inside a 40px avatar meant layers × entries full-resolution
   *  rescales per animated frame. Returns null when the image is not decodable
   *  yet, is already small, or would taint the canvas (cross-origin). */
  function downscaleHref(el) {
    try {
      if (!el.complete || !el.naturalWidth) return null
      var dw = Math.max(2, Math.min(el.naturalWidth, Math.round((el.offsetWidth || 40) * 3)))
      var dh = Math.max(2, Math.min(el.naturalHeight, Math.round((el.offsetHeight || 40) * 3)))
      if (el.naturalWidth <= dw * 1.5) return null
      var cv = document.createElement('canvas')
      cv.width = dw
      cv.height = dh
      var c2 = cv.getContext('2d')
      if (!c2) return null
      // Mirror `preserveAspectRatio: slice`: cover-crop, centred.
      var scale = Math.max(dw / el.naturalWidth, dh / el.naturalHeight)
      var sw = dw / scale
      var sh = dh / scale
      c2.drawImage(el, (el.naturalWidth - sw) / 2, (el.naturalHeight - sh) / 2, sw, sh, 0, 0, dw, dh)
      return cv.toDataURL()
    } catch (e) {
      return null
    }
  }

  function ObserveEngine(getGroup) {
    this.getGroup = getGroup
    /** Goo blur of the owning group; used to derive the default blend range. */
    this.gooBlur = 6
    this.items = new Set()
    this.awake = false
    this.clean = 0
    this.raf = 0
    this.sourcesReady = false
    this.mo = null
    this.interval = null
    this.removeListeners = []
    this.lastNow = 0
    /** EMA of the raw frame interval (ms) — the melt write pass consults it to
     *  pick its cadence: every frame while the clock is healthy, backed off to
     *  ~28fps when frames are dropping. */
    this.frameEma = 17
    this.loop = this.loop.bind(this)
    this.wake = this.wake.bind(this)
  }

  ObserveEngine.prototype.add = function (t) {
    var self = this
    var item = Object.assign({}, t, {
      baseW: t.target.offsetWidth || 1,
      baseH: t.target.offsetHeight || 1,
      last: null,
      frame: null,
      lastBlend: null,
      melt: null,
      sim: null,
      motionEnv: 0,
      tPrev: null,
      tvx: 0,
      tvy: 0,
      lead01: 0,
      cornerT0: 0,
      lastTargetMoveT: 0,
      lastTargetSize: null,
      morphActive: false,
      round01: 0,
      tailEl: null,
      tailMidA: null,
      tailMidB: null,
      tailPhase: 0,
      // Trailing-droplet state (upstream observer.ts Item fields). Seeding these
      // matters: an undefined tailX/Vx turns every spring step into NaN.
      tailX: 0,
      tailY: 0,
      tailVx: 0,
      tailVy: 0,
      tailR: 0,
      contentBlurred: false,
      lastPaint: null,
      lastTail: null,
      lastBi: t.blobInset == null ? 0 : t.blobInset,
      biSmooth: null,
      meltFade: 0,
      meltRel: null,
      meltOp: 1,
      meltPhase: 0,
      meltPrev: null,
      meltGeom: null,
      meltWroteAt: 0,
      meltAxis: null,
      meltHostLast: null,
      blend: t.blend || null,
    })
    item.radiusPx = this.resolveRadius(item)
    item.ro = new ResizeObserver(function () {
      item.baseW = t.target.offsetWidth || 1
      item.baseH = t.target.offsetHeight || 1
      item.radiusPx = self.resolveRadius(item)
      self.syncMelt(item)
      self.wake()
    })
    item.ro.observe(t.target)
    this.items.add(item)
    this.refreshMelt(item)
    if (item.dynamics && item.dynamics.move) {
      // Painted before (below) the main blob; the goo merge does the rest.
      // Three circles: main satellite plus two tapering mid-droplets, so the
      // merged silhouette is a tongue that thins organically, not one disc.
      var tail = svgEl('circle', { cx: '0', cy: '0', r: '0' })
      var midA = svgEl('circle', { cx: '0', cy: '0', r: '0' })
      var midB = svgEl('circle', { cx: '0', cy: '0', r: '0' })
      t.blob.parentNode.insertBefore(tail, t.blob)
      t.blob.parentNode.insertBefore(midA, t.blob)
      t.blob.parentNode.insertBefore(midB, t.blob)
      item.tailEl = tail
      item.tailMidA = midA
      item.tailMidB = midB
    }
    this.ensureSources()
    this.measureAll()
    this.wake()
    return {
      item: item,
      destroy: function () {
        item.ro.disconnect()
        self.items.delete(item)
        self.clearBlend(item)
        if (item.contentBlurred) item.target.style.removeProperty('filter')
        if (item.tailEl) item.tailEl.remove()
        if (item.tailMidA) item.tailMidA.remove()
        if (item.tailMidB) item.tailMidB.remove()
        item.blob.remove()
        if (item.blend && item.blend.host) item.blend.host.remove()
        // Leave nothing live behind: a stale blend config would let a later
        // handle.dissolve() write into a detached melt host.
        item.blend = null
        item.melt = null
        item.frame = null
      },
    }
  }

  ObserveEngine.prototype.wake = function () {
    this.clean = 0
    if (this.awake || this.items.size === 0) return
    this.awake = true
    this.raf = requestAnimationFrame(this.loop)
  }

  ObserveEngine.prototype.dispose = function () {
    cancelAnimationFrame(this.raf)
    if (this.mo) this.mo.disconnect()
    this.removeListeners.forEach(function (off) {
      off()
    })
    this.removeListeners = []
    if (this.interval) clearInterval(this.interval)
    this.items.forEach(function (i) {
      i.ro.disconnect()
    })
    this.items.clear()
    this.awake = false
    this.sourcesReady = false
  }

  ObserveEngine.prototype.resolveRadius = function (t) {
    if (t.radius != null) return t.radius
    return measureRadius(t.target, t.target.offsetWidth, t.target.offsetHeight)[0]
  }

  /** Resize response. The melt DOM only needs REBUILDING when the set of
   *  images changes; a resize alone just makes the cached corner radii stale. */
  ObserveEngine.prototype.syncMelt = function (item) {
    if (!item.blend) return
    var melt = item.melt
    if (!melt) return
    var t = item.target
    var imgs = t instanceof HTMLImageElement ? [t] : Array.prototype.slice.call(t.querySelectorAll('img'))
    var same =
      melt.entries.length === imgs.length &&
      melt.entries.every(function (e, i) {
        return e.el === imgs[i]
      })
    if (!same) {
      this.refreshMelt(item)
      return
    }
    melt.entries.forEach(function (entry) {
      entry.radiusPx = measureRadius(entry.el, entry.el.offsetWidth, entry.el.offsetHeight)[0]
      entry.lastGeom = null
    })
  }

  /** (Re)build the warped-image SVG structure for a melt item. */
  ObserveEngine.prototype.refreshMelt = function (item) {
    var blend = item.blend
    if (!blend) return
    var host = blend.host
    while (host.firstChild) host.removeChild(host.firstChild)
    var t = item.target
    var imgs = t instanceof HTMLImageElement ? [t] : Array.prototype.slice.call(t.querySelectorAll('img'))
    var uid = 'gooey-melt-' + ++counter
    var seed = String((counter * 7) % 100)
    var zone = blend.zone == null ? this.gooBlur * 2.2 + 4 : blend.zone
    var freqK = Math.max(0.2, blend.warpFreq == null ? 1 : blend.warpFreq)
    var bf = Math.min(0.3, Math.max(0.01, freqK / (zone * 1.1))).toFixed(4)
    var octaves = String(Math.max(1, Math.round(blend.detail == null ? 2 : blend.detail)))
    var noiseType = blend.warpStyle || 'fractalNoise'

    var defs = svgEl('defs', {})
    var gradient = svgEl('radialGradient', { id: uid + '-g' })
    // Long, smooth falloff: the melt reads as a gradient from intact rim to
    // fully mixed core. Core-to-mid FULLY opaque, rim tight.
    gradient.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#fff' }))
    gradient.appendChild(svgEl('stop', { offset: '55%', 'stop-color': '#fff' }))
    gradient.appendChild(svgEl('stop', { offset: '78%', 'stop-color': '#fff', 'stop-opacity': '0.55' }))
    gradient.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#fff', 'stop-opacity': '0' }))
    defs.appendChild(gradient)

    function mkLayer(suffix) {
      // Region in USER SPACE, resized per frame to the melt zone (see the write
      // pass): feTurbulence is generated on the CPU across the ENTIRE region, so
      // a %-of-bbox region made the cost scale with the group.
      var filter = svgEl('filter', {
        id: uid + '-f' + suffix,
        filterUnits: 'userSpaceOnUse',
        x: '0',
        y: '0',
        width: '0',
        height: '0',
        'color-interpolation-filters': 'sRGB',
      })
      var turb = svgEl('feTurbulence', {
        type: noiseType,
        baseFrequency: bf,
        numOctaves: octaves,
        seed: seed,
        result: 'noise0',
      })
      filter.appendChild(turb)
      // Scrolling the noise field (rather than re-seeding, which jumps) makes
      // the liquid churn continuously while the surfaces are held together.
      var noiseOffset = svgEl('feOffset', { in: 'noise0', dx: '0', dy: '0', result: 'noise' })
      var disp = svgEl('feDisplacementMap', {
        in: 'SourceGraphic',
        in2: 'noise',
        scale: '0',
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'disp',
      })
      filter.appendChild(noiseOffset)
      var blurEl = svgEl('feGaussianBlur', { in: 'disp', stdDeviation: '0', result: 'soft' })
      // Melted material reads as concentrated pigment, not fog.
      var sat = svgEl('feColorMatrix', { in: 'soft', type: 'saturate', values: '1.2', result: 'col' })
      // Two-liquid mixing WITHOUT painting anything: threshold the same noise
      // into an alpha map and clip the melted copy with it, so the image breaks
      // into tendrils and the liquid already behind shows through the gaps.
      var erode = svgEl('feColorMatrix', {
        in: 'noise',
        type: 'matrix',
        values: '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1',
        result: 'erode',
      })
      var clip = svgEl('feComposite', { in: 'col', in2: 'erode', operator: 'in' })
      filter.appendChild(disp)
      filter.appendChild(blurEl)
      filter.appendChild(sat)
      filter.appendChild(erode)
      filter.appendChild(clip)
      var mask = svgEl('mask', {
        id: uid + '-m' + suffix,
        maskUnits: 'userSpaceOnUse',
        x: '-10000',
        y: '-10000',
        width: '20000',
        height: '20000',
      })
      var circle = svgEl('circle', { cx: '0', cy: '0', r: '0', fill: 'url(#' + uid + '-g)' })
      mask.appendChild(circle)
      defs.appendChild(filter)
      defs.appendChild(mask)
      // `filter` and `mask` MUST live on separate elements: SVG orders them
      // filter → mask, so masking a filtered layer clips the blur to the zone.
      // With both on ONE <g>, WebKit effectively masks first and then blurs, so
      // the melt's blurred copy bleeds far outside its zone.
      var gl = svgEl('g', {})
      gl.setAttribute('mask', 'url(#' + uid + '-m' + suffix + ')')
      gl.setAttribute('opacity', '0')
      var filtered = svgEl('g', {})
      filtered.setAttribute('filter', 'url(#' + uid + '-f' + suffix + ')')
      var shift = svgEl('g', {})
      filtered.appendChild(shift)
      gl.appendChild(filtered)
      return {
        filter: filter,
        disp: disp,
        blurEl: blurEl,
        erode: erode,
        turb: turb,
        noiseOffset: noiseOffset,
        circle: circle,
        gl: gl,
        shift: shift,
      }
    }

    // Outermost first so inner (stronger) layers paint on top.
    var layers = []
    for (var li = 0; li < MELT_LAYERS; li++) layers.push(mkLayer('l' + li))
    host.appendChild(defs)
    layers.forEach(function (l) {
      host.appendChild(l.gl)
    })

    // Seam-blend layer, UNDER the turbulence layers: the imagery through a
    // plain heavy blur, masked to the contact zone, at half opacity. Both sides
    // of a pair paint one, so the seam shows the two pictures' local colours
    // literally averaged.
    var seam = null
    if ((blend.seamBlur == null ? 1 : blend.seamBlur) > 0) {
      var sfilter = svgEl('filter', {
        id: uid + '-fs',
        filterUnits: 'userSpaceOnUse',
        x: '0',
        y: '0',
        width: '0',
        height: '0',
        'color-interpolation-filters': 'sRGB',
      })
      var sblur = svgEl('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' })
      sfilter.appendChild(sblur)
      var smask = svgEl('mask', {
        id: uid + '-ms',
        maskUnits: 'userSpaceOnUse',
        x: '-10000',
        y: '-10000',
        width: '20000',
        height: '20000',
      })
      var scircle = svgEl('circle', { cx: '0', cy: '0', r: '0', fill: 'url(#' + uid + '-g)' })
      smask.appendChild(scircle)
      defs.appendChild(sfilter)
      defs.appendChild(smask)
      var sgl = svgEl('g', {})
      sgl.setAttribute('mask', 'url(#' + uid + '-ms)')
      sgl.setAttribute('opacity', '0')
      var sfiltered = svgEl('g', {})
      sfiltered.setAttribute('filter', 'url(#' + uid + '-fs)')
      sgl.appendChild(sfiltered)
      host.insertBefore(sgl, defs.nextSibling)
      seam = { gl: sgl, filter: sfilter, blurEl: sblur, circle: scircle }
    }

    var entries = imgs.map(function (el, i) {
      var pattern = svgEl('pattern', {
        id: uid + '-p' + i,
        patternUnits: 'userSpaceOnUse',
        x: '0',
        y: '0',
        width: '1',
        height: '1',
      })
      var image = svgEl('image', { width: '1', height: '1', preserveAspectRatio: 'xMidYMid slice' })
      image.setAttribute('href', el.currentSrc || el.src)
      pattern.appendChild(image)
      defs.appendChild(pattern)
      var rects = layers.map(function (l) {
        var rect = svgEl('rect', { x: '0', y: '0', width: '0', height: '0', fill: 'url(#' + uid + '-p' + i + ')' })
        l.shift.appendChild(rect)
        return rect
      })
      // The seam rect joins entry.rects, so the per-frame geometry writer
      // positions it exactly like the turbulence layers' rects.
      if (seam) {
        var srect = svgEl('rect', { x: '0', y: '0', width: '0', height: '0', fill: 'url(#' + uid + '-p' + i + ')' })
        seam.gl.firstElementChild.appendChild(srect)
        rects.push(srect)
      }
      var radiusPx = measureRadius(el, el.offsetWidth, el.offsetHeight)[0]
      return {
        el: el,
        rects: rects,
        pattern: pattern,
        image: image,
        radiusPx: radiusPx,
        lowRes: false,
        measured: null,
        lastGeom: null,
        lastHole: null,
      }
    })

    host.setAttribute('opacity', '0')
    item.melt = { layers: layers, entries: entries, seam: seam }

    // surface: 'image' — the LIQUID ITSELF is made of the image, not the group
    // fill. The blob is pattern-filled with the item's own imagery, and the goo
    // filter's blur then mixes both bodies' colours wherever their blobs merge.
    if (blend.surface === 'image' && imgs[0]) {
      var bp = svgEl('pattern', {
        id: uid + '-bp',
        patternUnits: 'objectBoundingBox',
        patternContentUnits: 'objectBoundingBox',
        width: '1',
        height: '1',
      })
      var bpImage = svgEl('image', { width: '1', height: '1', preserveAspectRatio: 'xMidYMid slice' })
      bpImage.setAttribute('href', imgs[0].currentSrc || imgs[0].src)
      bp.appendChild(bpImage)
      defs.appendChild(bp)
      item.blob.setAttribute('fill', 'url(#' + uid + '-bp)')
    } else {
      item.blob.removeAttribute('fill')
    }
  }

  /** Remove all melt traces: hide the warped overlay, restore image masks. */
  ObserveEngine.prototype.clearBlend = function (item) {
    if (!item.blend) return
    item.blend.host.setAttribute('opacity', '0')
    // The DOM no longer matches the caches — drop them all, or the next melt
    // would skip the writes that re-apply the state.
    item.meltHostLast = null
    item.meltWroteAt = 0
    item.meltAxis = null
    if (item.melt) {
      item.melt.layers.forEach(function (layer) {
        layer.last = undefined
      })
      if (item.melt.seam) {
        item.melt.seam.last = undefined
        item.melt.seam.gl.setAttribute('opacity', '0')
      }
      item.melt.entries.forEach(function (entry) {
        entry.el.style.removeProperty('mask-image')
        entry.el.style.removeProperty('-webkit-mask-image')
        entry.el.style.removeProperty('mask-composite')
        entry.el.style.removeProperty('-webkit-mask-composite')
        entry.lastHole = null
        entry.lastGeom = null
      })
    }
    item.lastBlend = null
    item.meltFade = 0
    item.meltRel = null
  }

  ObserveEngine.prototype.loop = function (now) {
    if (this.items.size === 0) {
      this.awake = false
      this.lastNow = 0
      return
    }
    // WALL-CLOCK dt (capped only against tab-switch gaps): timed fades and
    // smoothing must complete in real time even when paints are slow.
    var dt = this.lastNow ? Math.min(0.25, Math.max(1 / 240, (now - this.lastNow) / 1000)) : 1 / 60
    if (this.lastNow) {
      // Spikes clamped so one GC hitch doesn't flip the cadence for long.
      this.frameEma += (Math.min(now - this.lastNow, 80) - this.frameEma) * 0.12
    }
    this.lastNow = now
    if (this.measureAll(dt)) this.clean = 0
    else this.clean++
    if (this.clean > 30) {
      this.awake = false
      this.lastNow = 0
      return
    }
    this.raf = requestAnimationFrame(this.loop)
  }

  ObserveEngine.prototype.measureAll = function (dt) {
    if (dt == null) dt = 1 / 60
    var group = this.getGroup()
    if (!group || this.items.size === 0) return false
    var g = group.getBoundingClientRect()
    var changed = false
    var self = this
    // ONE read pass, before any write — reading lazily inside the write pass
    // invalidated layout for the next item's read (one forced sync layout per
    // item per frame).
    this.items.forEach(function (item) {
      var r = item.target.getBoundingClientRect()
      item.frame = { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height }
    })
    this.items.forEach(function (item) {
      if (!item.blend || !item.melt) return
      item.melt.entries.forEach(function (entry) {
        var ir = entry.el.getBoundingClientRect()
        entry.measured = {
          x: ir.left - g.left,
          y: ir.top - g.top,
          w: ir.width,
          h: ir.height,
          ow: entry.el.offsetWidth,
          oh: entry.el.offsetHeight,
        }
      })
    })
    this.items.forEach(function (item) {
      if (self.writeBlob(item, dt)) changed = true
    })
    this.items.forEach(function (item) {
      if (item.blend && self.writeBlend(item, dt)) changed = true
    })
    return changed
  }

  /** Effective blob inset: bridgeGrow pulls it toward negative (a visible liquid
   *  coat) as the nearest neighbour approaches, smoothed on a time constant. */
  ObserveEngine.prototype.effectiveInset = function (item, dt) {
    var bi = item.blobInset == null ? 0 : item.blobInset
    var grow = item.bridgeGrow == null ? 0 : item.bridgeGrow
    if (grow > 0 && item.frame) {
      var f = item.frame
      var range = Math.max(14, this.gooBlur * 3)
      var best = Infinity
      this.items.forEach(function (other) {
        if (other === item || !other.frame) return
        var o = other.frame
        var dx = Math.max(o.x - (f.x + f.w), f.x - (o.x + o.w), 0)
        var dy = Math.max(o.y - (f.y + f.h), f.y - (o.y + o.h), 0)
        var gap = Math.hypot(dx, dy)
        if (gap < best) best = gap
      })
      if (best < range) bi -= grow * smoothstep(1 - best / range)
    }
    if (grow <= 0) {
      item.biSmooth = bi
      return bi
    }
    if (item.biSmooth === null) item.biSmooth = bi
    else item.biSmooth += (bi - item.biSmooth) * Math.min(1, dt * 18)
    return item.biSmooth
  }

  ObserveEngine.prototype.writeBlob = function (item, dt) {
    var f = item.frame
    if (!f) return false
    var dyn = item.dynamics
    if (!dyn || (!dyn.evolve && !dyn.move)) {
      var bi0 = this.effectiveInset(item, dt)
      var last = item.last
      var frameChanged =
        !last ||
        Math.abs(last.x - f.x) >= 0.05 ||
        Math.abs(last.y - f.y) >= 0.05 ||
        Math.abs(last.w - f.w) >= 0.05 ||
        Math.abs(last.h - f.h) >= 0.05
      var biChanged = Math.abs(bi0 - item.lastBi) >= 0.05
      if (!frameChanged && !biChanged) return false
      item.blob.style.transform = 'translate(' + (f.x + bi0) + 'px, ' + (f.y + bi0) + 'px)'
      if (frameChanged || biChanged) {
        var bw0 = Math.max(0, f.w - bi0 * 2)
        var bh0 = Math.max(0, f.h - bi0 * 2)
        item.blob.setAttribute('width', String(bw0))
        item.blob.setAttribute('height', String(bh0))
        // CSS border-radius doesn't scale with transforms, but the rendered
        // corner does — track it through the rect/layout-width ratio.
        var scale0 = item.baseW > 0 ? f.w / item.baseW : 1
        item.blob.setAttribute('rx', String(pillRadius(item.radiusPx * scale0 - bi0, bw0, bh0)))
      }
      // This branch bypasses the dynamics paint cache — drop it so a later
      // dynamics frame can't mistake the DOM for already matching.
      item.lastPaint = null
      item.last = f
      item.lastBi = bi0
      return true
    }

    // Liquid dynamics: the surface is a simulated body chasing the element.
    // Centre-based on purpose: the mass's CENTRE moves first (fast spring), size
    // follows on a slower jelly spring, corner radius adapts last.
    var tcx = f.x + f.w / 2
    var tcy = f.y + f.h / 2
    var tr
    if (dyn.evolve) {
      // Re-measure the element's border-radius every frame, so the element's OWN
      // css transition timing shows through on the liquid surface. (No
      // additional w/ow scaling: measureRadius already resolves the CURRENT
      // radius for the CURRENT box.)
      tr = measureRadius(item.target, item.target.offsetWidth, item.target.offsetHeight)[0]
    } else {
      tr = item.radiusPx * (item.baseW > 0 ? f.w / item.baseW : 1)
    }
    if (!item.sim) {
      item.sim = { cx: tcx, cy: tcy, w: f.w, h: f.h, r: tr, vcx: 0, vcy: 0, vw: 0, vh: 0, vr: 0 }
    }
    var s = item.sim
    if (dyn.move) {
      // Lag + wobble: liquid rubber trailing the element.
      var mo = dyn.moveOpts || MOVE_DEFAULTS
      var r1 = springSteps(s.cx, s.vcx, tcx, mo.stiffness, mo.damping, dt)
      s.cx = r1[0]
      s.vcx = r1[1]
      var r2 = springSteps(s.cy, s.vcy, tcy, mo.stiffness, mo.damping, dt)
      s.cy = r2[0]
      s.vcy = r2[1]
    } else if (dyn.evolve) {
      // Mass moves first: springs can only chase, so aim AHEAD of the moving
      // target by its (smoothed) velocity — the droplet travels toward the
      // destination while still small, then the size catches up.
      var eo = dyn.evolveOpts || EVOLVE_DEFAULTS
      var rawVx = item.tPrev ? (tcx - item.tPrev.cx) / dt : 0
      var rawVy = item.tPrev ? (tcy - item.tPrev.cy) / dt : 0
      item.tvx = item.tvx * 0.7 + rawVx * 0.3
      item.tvy = item.tvy * 0.7 + rawVy * 0.3
      item.tPrev = { cx: tcx, cy: tcy }
      var remX = tcx - s.cx
      var remY = tcy - s.cy
      var rem = Math.hypot(remX, remY)
      var vMag = Math.hypot(item.tvx, item.tvy)
      var dx0 = 0
      var dy0 = 0
      if (vMag > 1e-3) {
        dx0 = item.tvx / vMag
        dy0 = item.tvy / vMag
      } else if (rem > 1e-3) {
        dx0 = remX / rem
        dy0 = remY / rem
      }
      // `anticipation` only times the ramp-in; it must never scale the reach.
      var tau = Math.max(0, eo.anticipation) / 1000
      var kk = tau > 0 ? 1 - Math.exp(-dt / tau) : 1
      item.lead01 += ((rem > 0.5 ? 1 : 0) - item.lead01) * kk
      // Clamping the reach to the remaining distance keeps the lead from pulling
      // the spring target past the destination as it arrives.
      var reach = Math.min(Math.max(0, eo.travel) * item.lead01, rem)
      var r3 = springSteps(s.cx, s.vcx, tcx + dx0 * reach, eo.massStiffness, eo.massDamping, dt)
      s.cx = r3[0]
      s.vcx = r3[1]
      var r4 = springSteps(s.cy, s.vcy, tcy + dy0 * reach, eo.massStiffness, eo.massDamping, dt)
      s.cy = r4[0]
      s.vcy = r4[1]
    } else {
      s.cx = tcx
      s.cy = tcy
      s.vcx = 0
      s.vcy = 0
    }
    if (dyn.evolve) {
      // Size adapts after the mass, radius after the size.
      var eo2 = dyn.evolveOpts || EVOLVE_DEFAULTS
      var r5 = springSteps(s.w, s.vw, f.w, eo2.sizeStiffness, eo2.sizeDamping, dt)
      s.w = r5[0]
      s.vw = r5[1]
      var r6 = springSteps(s.h, s.vh, f.h, eo2.sizeStiffness, eo2.sizeDamping, dt)
      s.h = r6[0]
      s.vh = r6[1]
      // Default near-critical damping: the corner radius must land without
      // bouncing — the roundness envelope supplies the liquid overshoot.
      var r7 = springSteps(s.r, s.vr, tr, eo2.radiusStiffness, eo2.radiusDamping, dt)
      s.r = r7[0]
      s.vr = r7[1]
    } else {
      s.w = f.w
      s.h = f.h
      s.r = tr
      s.vw = 0
      s.vh = 0
      s.vr = 0
    }
    var extra = ''
    var speed = Math.hypot(s.vcx, s.vcy)
    if (dyn.move && speed > 2) {
      // Mild stretch along the velocity axis — the drop shape itself comes from
      // the trailing satellite below, not from squashing the body into an
      // ellipse.
      var st = Math.min((dyn.moveOpts || MOVE_DEFAULTS).stretch, speed * 0.0006)
      var ang = Math.round(Math.atan2(s.vcy, s.vcx) * 100) / 100
      extra +=
        ' rotate(' + ang + 'rad) scale(' + (1 + st).toFixed(3) + ', ' +
        (1 / (1 + st * 0.65)).toFixed(3) + ') rotate(' + -ang + 'rad)'
    }
    if (dyn.move && item.tailEl) {
      // Trailing droplet: chases the body's centre on a laggier spring and
      // swells with speed — the goo filter strings body + satellite into a
      // moving-drop silhouette with a liquid tail.
      var round = function (v) {
        return Math.round(v * 10) / 10
      }
      if (item.tailR === 0 && Math.abs(item.tailX) < 0.001 && Math.abs(item.tailY) < 0.001) {
        item.tailX = s.cx
        item.tailY = s.cy
      }
      var rt1 = springSteps(item.tailX, item.tailVx, s.cx, 170, 22, dt)
      item.tailX = rt1[0]
      item.tailVx = rt1[1]
      var rt2 = springSteps(item.tailY, item.tailVy, s.cy, 170, 22, dt)
      item.tailY = rt2[0]
      item.tailVy = rt2[1]
      var bi1 = item.blobInset == null ? 0 : item.blobInset
      // The droplet belongs to the SIDE it trails from, and it has to clear that
      // side to be seen at all: perpendicular extent sets the SIZE, and the lag
      // cap clears the body's own half-extent along the motion.
      var ux = speed > 0.001 ? s.vcx / speed : 1
      var uy = speed > 0.001 ? s.vcy / speed : 0
      var perp = Math.max(4, Math.abs(ux) * s.h + Math.abs(uy) * s.w - bi1 * 2)
      var halfAlong = (Math.abs(ux) * s.w + Math.abs(uy) * s.h) / 2
      var base = perp / 2
      var lagX = item.tailX - s.cx
      var lagY = item.tailY - s.cy
      var lag = Math.hypot(lagX, lagY)
      // `force` = the tongue's reach: how far past the body's trailing edge the
      // satellite may lag before being dragged along.
      var mo2 = dyn.moveOpts || MOVE_DEFAULTS
      var maxLag = halfAlong + base * (0.2 + mo2.force * 1.6)
      if (lag > maxLag) {
        item.tailX = s.cx + (lagX / lag) * maxLag
        item.tailY = s.cy + (lagY / lag) * maxLag
      }
      // Growth is RELATIVE, not a fixed px-per-speed slope.
      var tailK = mo2.tail
      var onset = Math.max(0, Math.min(1, (speed - 20) / 120))
      var targetR = base * tailK * onset
      item.tailR += (targetR - item.tailR) * Math.min(1, dt * 10)

      if (item.tailR < 0.3) {
        if (item.lastTail !== 'hidden') {
          item.tailEl.setAttribute('r', '0')
          if (item.tailMidA) item.tailMidA.setAttribute('r', '0')
          if (item.tailMidB) item.tailMidB.setAttribute('r', '0')
          item.lastTail = 'hidden'
        }
      } else {
        // Wobble phase rides distance travelled, so it freezes when the drag
        // pauses instead of idling on wall time.
        item.tailPhase += speed * dt * 0.045
        // Mid-droplets sit at 45% and 75% of the way out, tapering, each nudged
        // off-axis in opposite directions — the merged tongue gets a slight
        // S-curve and stops reading as a plain circle chain.
        var wob = item.tailR * 0.16
        var px = -uy
        var py = ux
        var w1 = Math.sin(item.tailPhase) * wob
        var w2 = Math.sin(item.tailPhase + 2.4) * -wob
        var aX = s.cx + lagX * 0.45 + px * w1
        var aY = s.cy + lagY * 0.45 + py * w1
        var bX = s.cx + lagX * 0.75 + px * w2
        var bY = s.cy + lagY * 0.75 + py * w2
        var tail =
          round(item.tailX) + ',' + round(item.tailY) + ',' + round(item.tailR) + ',' +
          round(aX) + ',' + round(aY) + ',' + round(bX) + ',' + round(bY)
        if (tail !== item.lastTail) {
          item.tailEl.setAttribute('cx', String(round(item.tailX)))
          item.tailEl.setAttribute('cy', String(round(item.tailY)))
          item.tailEl.setAttribute('r', String(round(item.tailR)))
          if (item.tailMidA) {
            item.tailMidA.setAttribute('cx', String(round(aX)))
            item.tailMidA.setAttribute('cy', String(round(aY)))
            item.tailMidA.setAttribute('r', String(round(item.tailR * 0.62)))
          }
          if (item.tailMidB) {
            item.tailMidB.setAttribute('cx', String(round(bX)))
            item.tailMidB.setAttribute('cy', String(round(bY)))
            item.tailMidB.setAttribute('r', String(round(item.tailR * 0.4)))
          }
          item.lastTail = tail
        }
      }
    }
    var renderR = Math.max(0, s.r)
    var cornerActive = false
    if (dyn.evolve) {
      var eo3 = dyn.evolveOpts || EVOLVE_DEFAULTS
      var now = performance.now()
      // Corner timeline: detect a morph beginning (target size starts changing
      // after a quiet spell) and run droplet-round → target radius over the
      // configured duration/easing/delay, starting at t=0 of the morph.
      var prevSize = item.lastTargetSize
      var sizeDelta = prevSize ? Math.abs(f.w - prevSize.w) + Math.abs(f.h - prevSize.h) : 0
      // LATCHED trigger: the timeline starts once per morph and cannot restart
      // until the size has been still AND the timeline has finished.
      if (sizeDelta > 0.5) {
        if (!item.morphActive) {
          item.cornerT0 = now
          item.morphActive = true
        }
        item.lastTargetMoveT = now
      } else if (
        item.morphActive &&
        now - item.lastTargetMoveT > 150 &&
        now - item.cornerT0 > cornerTotalOf(eo3)
      ) {
        item.morphActive = false
      }
      item.lastTargetSize = { w: f.w, h: f.h }
      var cornerTotal = cornerTotalOf(eo3)
      var target01 = 0
      if (item.cornerT0 > 0 && eo3.roundness > 0 && now - item.cornerT0 < cornerTotal) {
        var p = Math.min(
          1,
          Math.max(0, (now - item.cornerT0 - Math.max(0, eo3.cornerDelay)) / Math.max(1, eo3.cornerDuration)),
        )
        var eased = easingFn(eo3.cornerEase)(p)
        target01 = Math.min(1, Math.max(0, (1 - eased) * eo3.roundness))
      }
      // Rate-limit the roundness so it GLIDES to the timeline value instead of
      // stepping: at morph start the timeline jumps to full round — invisible
      // when opening from a circle, a hard snap when closing from a card.
      var maxStep = dt * 8
      item.round01 += Math.max(-maxStep, Math.min(maxStep, target01 - item.round01))
      cornerActive =
        (item.cornerT0 > 0 && now - item.cornerT0 < cornerTotal + 80) ||
        Math.abs(target01 - item.round01) > 0.004 ||
        item.round01 > 0.004
      if (item.round01 > 0.001) {
        // The boost may only RAISE the radius above the spring value: when the
        // size spring undershoots, min(w,h)/2 can fall below the corner radius
        // and would drag it down — that reads as the corners pulsing.
        var roundTarget = Math.max(Math.min(s.w, s.h) / 2, renderR)
        renderR = renderR + (roundTarget - renderR) * item.round01
        // And never dip below the destination radius on the way down.
        renderR = Math.max(renderR, tr)
      }
      // Content cross-blur still follows physical motion.
      var motionRaw = Math.min(1, (Math.hypot(s.vcx, s.vcy) + Math.abs(s.vw) + Math.abs(s.vh)) / 420)
      item.motionEnv = Math.max(motionRaw, item.motionEnv - dt * 1.9)
      var motion = item.motionEnv
      var blurPx = motion * motion * Math.max(0, eo3.contentBlur)
      if (blurPx > 0.3) {
        item.target.style.filter = 'blur(' + blurPx.toFixed(1) + 'px)'
        item.contentBlurred = true
      } else if (item.contentBlurred) {
        item.target.style.removeProperty('filter')
        item.contentBlurred = false
      }
    }
    var bi = item.blobInset == null ? 0 : item.blobInset
    var bw = Math.max(0, s.w - bi * 2)
    var bh = Math.max(0, s.h - bi * 2)
    var paintRx = pillRadius(renderR - bi, bw, bh)
    var paint = {
      t: 'translate(' + (s.cx - s.w / 2 + bi) + 'px, ' + (s.cy - s.h / 2 + bi) + 'px)' + extra,
      w: String(bw),
      h: String(bh),
      rx: String(paintRx),
    }
    var lp = item.lastPaint
    if (!lp || lp.t !== paint.t) item.blob.style.transform = paint.t
    if (!lp || lp.w !== paint.w) item.blob.setAttribute('width', paint.w)
    if (!lp || lp.h !== paint.h) item.blob.setAttribute('height', paint.h)
    if (!lp || lp.rx !== paint.rx) item.blob.setAttribute('rx', paint.rx)
    item.lastPaint = paint
    item.last = f
    var settled =
      Math.abs(s.cx - tcx) < 0.05 &&
      Math.abs(s.cy - tcy) < 0.05 &&
      Math.abs(s.w - f.w) < 0.05 &&
      Math.abs(s.h - f.h) < 0.05 &&
      Math.abs(s.r - tr) < 0.05 &&
      speed < 1 &&
      Math.abs(s.vw) + Math.abs(s.vh) + Math.abs(s.vr) < 1 &&
      item.motionEnv < 0.01 &&
      item.tailR < 0.3 &&
      !cornerActive
    return !settled
  }

  /** Nearest-neighbour proximity → a liquid warp-melt at the contact point.
   *  The strength is ONE smoothed value: fast attack while approaching, and a
   *  gradual `releaseMs` decay whenever the target drops. */
  ObserveEngine.prototype.writeBlend = function (item, dt) {
    var f = item.frame
    if (!f) return false
    var blend = item.blend
    var melt = item.melt
    if (!melt) return false
    // Melt range tracks where the goo bridge actually forms (~2.5x the goo
    // blur) — melting before surfaces visually neck reads as a bug.
    var range = blend.range == null ? Math.max(10, this.gooBlur * 2.5) : blend.range
    var bestGap = Infinity
    var bestOther = null
    this.items.forEach(function (other) {
      if (other === item || !other.frame) return
      var o = other.frame
      var dx = Math.max(o.x - (f.x + f.w), f.x - (o.x + o.w), 0)
      var dy = Math.max(o.y - (f.y + f.h), f.y - (o.y + o.h), 0)
      var gap = Math.hypot(dx, dy)
      if (gap < bestGap) {
        bestGap = gap
        bestOther = o
      }
    })
    // How far INSIDE the neighbour this piece has travelled. `bestGap` is an
    // outside distance and clamps to 0 the instant the boxes touch, so on its
    // own it cannot tell "just met" from "buried".
    var embed = 0
    var contactSpan = 0
    if (bestOther && bestGap === 0) {
      var o2 = bestOther
      var ox = Math.min(f.x + f.w, o2.x + o2.w) - Math.max(f.x, o2.x)
      var oy = Math.min(f.y + f.h, o2.y + o2.h) - Math.max(f.y, o2.y)
      var span = Math.max(1, Math.min(f.w, f.h, o2.w, o2.h))
      embed = Math.max(0, Math.min(ox, oy)) / span
      contactSpan = Math.max(0, Math.max(ox, oy))
    }
    // Target strength from proximity and activity; squared smoothstep biases
    // the ramp late — barely anything at first neck.
    var sTarget = 0
    if (bestOther && bestGap < range && blend.active !== false) {
      // FULL strength while bridged, soft only at the entry: a strand exists
      // exactly while the neck does, and it should be as saturated mid-flight as
      // at contact; the outer 35% of the range remains the fade-in.
      var sRaw = smoothstep(Math.min(1, (1 - bestGap / range) / 0.65))
      // Strength is a CEILING, not a linear scale.
      var strength = clamp01(blend.strength == null ? 1 : blend.strength)
      // Sink-out: the melt belongs to the seam, so it recedes as the seam is
      // swallowed.
      var sink = Math.max(0.01, blend.sink == null ? 0.45 : blend.sink)
      var sunk = smoothstep(clamp01((embed - sink * 0.2) / Math.max(0.01, sink * 0.8)))
      sTarget = Math.pow(sRaw, 1.25) * strength * (1 - sunk)
    }
    // Asymmetric smoothing: quick attack; the release is a TIMED fade that
    // reaches the target in exactly `releaseMs`.
    if (sTarget >= item.meltFade) {
      item.meltFade += (sTarget - item.meltFade) * Math.min(1, dt * 16)
      item.meltRel = null
    } else if (sTarget > 0.02) {
      // In-range fluctuation (pointer jitter, slow retreat): a gentle chase
      // down, NOT the evaporation pipeline.
      item.meltFade += (sTarget - item.meltFade) * Math.min(1, dt * 6)
      item.meltRel = null
    } else {
      // The melt lives until BOTH the structural release and the opacity fade
      // are done, so `fadeMs` can outlast `releaseMs`.
      var relMs = Math.max(40, Math.max(blend.releaseMs == null ? 240 : blend.releaseMs, blend.fadeMs == null ? (blend.releaseMs == null ? 240 : blend.releaseMs) : blend.fadeMs))
      if (!item.meltRel) item.meltRel = { from: item.meltFade, t: 0 }
      var rel = item.meltRel
      rel.t += dt * 1000
      var kf = Math.min(1, rel.t / relMs)
      // (1-k)^2: fast start, gentle tail — lands on an exact zero.
      item.meltFade = sTarget + (rel.from - sTarget) * (1 - kf) * (1 - kf)
    }
    if (sTarget === 0 && item.meltFade < 0.001) item.meltFade = 0
    var s = item.meltFade
    if (s <= 0.001) {
      if (item.lastBlend && item.lastBlend.s !== 0) {
        this.clearBlend(item)
        item.lastBlend = { cx: 0, cy: 0, s: 0, d: 0, pk: '' }
        return true
      }
      return false
    }
    // Geometry: fresh while in contact; while the tail fades out of range, keep
    // melting around the LAST contact point.
    var o = bestOther
    if ((!o || bestGap >= range) && item.meltGeom) o = item.meltGeom.o
    if (!o) return false
    var cx =
      f.x + f.w < o.x
        ? (f.x + f.w + o.x) / 2
        : o.x + o.w < f.x
          ? (o.x + o.w + f.x) / 2
          : (Math.max(f.x, o.x) + Math.min(f.x + f.w, o.x + o.w)) / 2
    var cy =
      f.y + f.h < o.y
        ? (f.y + f.h + o.y) / 2
        : o.y + o.h < f.y
          ? (o.y + o.h + f.y) / 2
          : (Math.max(f.y, o.y) + Math.min(f.y + f.h, o.y + o.h)) / 2
    item.meltGeom = { o: Object.assign({}, o) }
    // Progressive release: OPACITY leads, STRUCTURE lags.
    var rel2 = item.meltRel
    // Opacity runs on its OWN clock (`fadeMs`), not on the strength ratio.
    var fadeMs = Math.max(40, blend.fadeMs == null ? (blend.releaseMs == null ? 240 : blend.releaseMs) : blend.fadeMs)
    var fadeK = rel2 ? Math.min(1, rel2.t / fadeMs) : 0
    var relFade = rel2 ? (1 - fadeK) * (1 - fadeK) : 1
    var sStruct = rel2 ? Math.min(1, rel2.from * (0.55 + 0.45 * (1 - fadeK))) : s
    var eStruct = smoothstep(sStruct)
    // Falling follows the timed curve EXACTLY; only a re-approach mid-fade ramps,
    // so opacity can't jump back to full.
    item.meltOp = relFade < item.meltOp ? relFade : item.meltOp + (relFade - item.meltOp) * Math.min(1, dt * 16)
    // Melt zone sized like the goo bridge, growing a little as contact deepens,
    // and never swallowing the whole element.
    var zone = blend.zone == null ? this.gooBlur * 2.2 + 4 : blend.zone
    var d = Math.min(Math.min(f.w, f.h) * 0.9, zone * (0.7 + 0.6 * sStruct))
    // Churn phase, gated on ACTUAL movement: liquid only flows while the element
    // is being dragged — a held drag freezes, and churn scales with drag speed.
    var flowSpeed = Math.max(0, blend.flowSpeed == null ? 26 : blend.flowSpeed)
    var prevPos = item.meltPrev
    var moveSpeed = prevPos ? Math.hypot(f.x - prevPos.x, f.y - prevPos.y) / Math.max(1e-3, dt) : 0
    item.meltPrev = { x: f.x, y: f.y }
    // Phase advance capped per frame: dt is wall-clock, and after a slow frame a
    // full-dt advance would visibly teleport the noise field.
    var phaseAdv = Math.min(dt, 1 / 24) * flowSpeed * 0.12 * Math.min(1, moveSpeed / 40)
    item.meltPhase += phaseAdv
    var lb = item.lastBlend
    // Live-tunable params join the still-frame check: without them a slider
    // change on a static pose never re-ran the writes.
    var paramKey =
      (blend.seamBlur == null ? '' : blend.seamBlur) + '/' + (blend.strength == null ? '' : blend.strength) + '/' +
      blend.warp + '/' + blend.blur + '/' + (blend.mix == null ? '' : blend.mix) + '/' + (blend.gravity == null ? '' : blend.gravity)
    if (
      phaseAdv < 1e-4 &&
      lb &&
      lb.pk === paramKey &&
      Math.abs(lb.cx - cx) < 0.05 &&
      Math.abs(lb.cy - cy) < 0.05 &&
      Math.abs(lb.s - s) < 0.005 &&
      Math.abs(lb.d - d) < 0.05
    ) {
      return false
    }
    // Write cadence, ADAPTIVE on frame health: every write below dirties a
    // turbulence/displacement filter, and WebKit re-rasterizes those on the CPU.
    var nowMs = performance.now()
    if (this.frameEma > 20 && nowMs - item.meltWroteAt < 35) return true
    item.meltWroteAt = nowMs
    var round = function (v) {
      return Math.round(v * 10) / 10
    }
    var host = blend.host
    var n = melt.layers.length

    // Gravity direction: toward the NEIGHBOUR's centre.
    var ncx = o.x + o.w / 2
    var ncy = o.y + o.h / 2
    var gdx = ncx - cx
    var gdy = ncy - cy
    var gdl = Math.hypot(gdx, gdy) || 1
    var gux = gdx / gdl
    var guy = gdy / gdl
    var gAmt = Math.max(0, blend.gravity == null ? 25 : blend.gravity) * eStruct
    var gDeg = round((Math.atan2(guy, gux) * 180) / Math.PI)
    var r3f = function (v) {
      return Math.round(v * 1000) / 1000
    }
    var taper = clamp01(blend.taper == null ? 0.65 : blend.taper)

    // MELTING is anisotropic: real melt drips ALONG the flow. Elongate the noise
    // features along the dominant gravity axis so the displacement forms
    // streaks/drips instead of an isotropic swirl.
    var freqK = Math.max(0.2, blend.warpFreq == null ? 1 : blend.warpFreq)
    var zoneBase = blend.zone == null ? this.gooBlur * 2.2 + 4 : blend.zone
    var bfBase = Math.min(0.3, Math.max(0.01, freqK / (zoneBase * 1.1)))
    var alongF = (bfBase * 0.35).toFixed(4)
    var acrossF = (bfBase * 1.6).toFixed(4)
    // Dominant axis held with HYSTERESIS: re-aiming exactly at |gux|==|guy|
    // rotated the whole noise field 90° on every crossing of the diagonal.
    var ax = Math.abs(gux)
    var ay = Math.abs(guy)
    var axis =
      item.meltAxis === 'x'
        ? ay > ax * 1.25 ? 'y' : 'x'
        : item.meltAxis === 'y'
          ? ax > ay * 1.25 ? 'x' : 'y'
          : ax >= ay ? 'x' : 'y'
    item.meltAxis = axis
    var bfStr = axis === 'x' ? alongF + ' ' + acrossF : acrossF + ' ' + alongF

    // Progressive melt: every layer shares one noise field (so they stay in
    // phase and read as a single liquid) but blur, warp and erosion ramp
    // smoothly from the zone's rim to its core, each masked to a tighter radius.
    var bx = cx + gux * d * 0.05
    var by = cy + guy * d * 0.05
    // Every value below is QUANTIZED before writing, and each layer keeps a
    // fingerprint of its last-written values: a frame that lands on the same
    // quantized values skips the layer's writes entirely.
    var layerVals = melt.layers.map(function (_, i) {
      var t = n > 1 ? i / (n - 1) : 1 // 0 = outermost rim, 1 = tip
      var blurK = 0.15 + 0.85 * Math.pow(t, 1.4)
      var warpK = 0.45 + 0.55 * t
      var pr = 0.7 + 0.45 * t
      var oa = 6 * Math.sin(item.meltPhase * pr)
      var ob = 2 * Math.sin(item.meltPhase * pr * 1.31 + 1.7)
      return [
        String(q(blend.warp * warpK * eStruct, 0.25)),
        String(q(blend.blur * blurK * eStruct, 0.25)),
        String(q(gux * oa - guy * ob, 0.5)),
        String(q(guy * oa + gux * ob, 0.5)),
        String(q(bx, 0.5)),
        String(q(by, 0.5)),
        String(q(d * (0.95 - 0.55 * t), 0.5)),
        String(q(Math.min(1, eStruct * (0.75 + 0.25 * t)), 0.02)),
      ]
    })
    // Anchored stretch, NOT translation: scaling from the trailing edge of the
    // melt zone keeps the warped copy aligned with the original at the back,
    // while its leading side streams toward the neighbour by up to `gravity` px.
    var anchorX = cx - gux * d
    var anchorY = cy - guy * d
    // Stretch dies as the bodies MERGE: it exists to carry imagery across a
    // neck, and once the pieces overlap there is no neck to cross. Floored, not
    // zeroed — killing it outright disconnected `gravity` in exactly the phase
    // where the melt runs deepest.
    var settle = 1 - 0.45 * smoothstep(Math.min(1, embed * 2.2))
    var kFlow = Math.min(2.2, (gAmt + bestGap) / Math.max(8, 2 * d)) * (0.5 + taper) * settle
    var flow = function (k) {
      var sx = r3f(1 + kFlow * k)
      var sy = r3f(1 / (1 + kFlow * 0.35 * k))
      return (
        'translate(' + round(anchorX) + ', ' + round(anchorY) + ') rotate(' + gDeg + ') ' +
        'scale(' + sx + ', ' + sy + ') ' +
        'rotate(' + -gDeg + ') translate(' + round(-anchorX) + ', ' + round(-anchorY) + ')'
      )
    }
    // Two-liquid mixing by EROSION, not by painting: threshold the same noise
    // into an alpha map (alpha = k·R + c) and clip the melted copy with it.
    var mixAmt = clamp01(blend.mix == null ? 0 : blend.mix) * eStruct
    var erodeRow = function (amt) {
      if (amt < 0.002) return '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1'
      // fractalNoise R sits around 0.5; a SOFT slope keeps tendril edges
      // feathered — a steep one cut the image into hard patchy fragments.
      var k = r3f(1 + 4 * amt)
      var c = r3f(1 - k * (0.38 + 0.12 * amt))
      return '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ' + k + ' 0 0 0 ' + c
    }
    // Filter region: the mask only reveals a disc around the contact, so the
    // region only has to cover that disc plus however far blur/warp/gravity can
    // carry pixels into it. Quantized to 8px so small movements don't re-trigger
    // a raster.
    // The melt zone is a STRAND, not a disc, whenever the bodies are apart: the
    // mask disc is stretched along the flow axis so the revealed imagery spans
    // the whole goo neck.
    var elong = q(1 + Math.min(1.8, bestGap / Math.max(8, 2 * d)), 0.05)
    var zoneT =
      elong > 1.001
        ? 'translate(' + round(bx) + ', ' + round(by) + ') rotate(' + gDeg + ') ' +
          'scale(' + r3f(elong) + ', 1) ' +
          'rotate(' + -gDeg + ') translate(' + round(-bx) + ', ' + round(-by) + ')'
        : ''
    var spread = blend.blur * 2.5 + blend.warp + gAmt * 0.5 + kFlow * d + 8
    var rr = q(d * 1.15 * elong + spread, 8)
    var regionX = String(q(bx - rr, 8))
    var regionY = String(q(by - rr, 8))
    var regionW = String(q(rr * 2, 8))

    melt.layers.forEach(function (layer, i) {
      var t = n > 1 ? i / (n - 1) : 1
      var v = layerVals[i]
      var shiftT = flow(0.4 + 0.6 * t)
      var erodeV = erodeRow(q(mixAmt * (0.15 + 0.85 * t), 0.01))
      var fp =
        v.join(',') + '|' + bfStr + '|' + shiftT + '|' + erodeV + '|' + zoneT +
        '|' + regionX + ',' + regionY + ',' + regionW
      if (layer.last === fp) return
      layer.last = fp
      layer.filter.setAttribute('x', regionX)
      layer.filter.setAttribute('y', regionY)
      layer.filter.setAttribute('width', regionW)
      layer.filter.setAttribute('height', regionW)
      layer.disp.setAttribute('scale', v[0])
      layer.blurEl.setAttribute('stdDeviation', v[1])
      if (layer.turb.getAttribute('baseFrequency') !== bfStr) {
        layer.turb.setAttribute('baseFrequency', bfStr)
      }
      layer.noiseOffset.setAttribute('dx', v[2])
      layer.noiseOffset.setAttribute('dy', v[3])
      layer.circle.setAttribute('cx', v[4])
      layer.circle.setAttribute('cy', v[5])
      layer.circle.setAttribute('r', v[6])
      // Mask writes don't dirty the turbulence raster — the transform rides the
      // shared fingerprint anyway so a still frame writes nothing.
      if (zoneT) layer.circle.setAttribute('transform', zoneT)
      else layer.circle.removeAttribute('transform')
      layer.gl.setAttribute('opacity', v[7])
      layer.shift.setAttribute('transform', shiftT)
      layer.erode.setAttribute('values', erodeV)
    })
    // Seam-blend layer: plain blur, no turbulence — the guaranteed-smooth
    // colour-averaging wash under the textured layers. Half opacity so a pair's
    // two washes sum to an average of both pictures at the seam.
    if (melt.seam) {
      var seam = melt.seam
      var sBlur = q((blend.seamBlur == null ? blend.blur * 1.6 : blend.seamBlur) * eStruct, 0.25)
      var sOp = q(Math.min(1, eStruct * 1.2) * 0.55, 0.02)
      var sR = q(d * 1.25, 0.5)
      var sfp =
        sBlur + '|' + sOp + '|' + q(bx, 0.5) + ',' + q(by, 0.5) + ',' + sR + '|' + zoneT +
        '|' + regionX + ',' + regionY + ',' + regionW
      if (seam.last !== sfp) {
        seam.last = sfp
        seam.filter.setAttribute('x', regionX)
        seam.filter.setAttribute('y', regionY)
        seam.filter.setAttribute('width', regionW)
        seam.filter.setAttribute('height', regionW)
        seam.blurEl.setAttribute('stdDeviation', String(sBlur))
        seam.circle.setAttribute('cx', String(q(bx, 0.5)))
        seam.circle.setAttribute('cy', String(q(by, 0.5)))
        seam.circle.setAttribute('r', String(sR))
        if (zoneT) seam.circle.setAttribute('transform', zoneT)
        else seam.circle.removeAttribute('transform')
        seam.gl.setAttribute('opacity', String(sOp))
      }
    }
    // Gentle magnetic pull of the melted body toward the contact.
    var icx = f.x + f.w / 2
    var icy = f.y + f.h / 2
    var ang2 = Math.atan2(cy - icy, cx - icx)
    // Pull holds with the structure during the fade — the overlay must not glide
    // back while it evaporates.
    var pull = blend.pull * sStruct
    var hostStr =
      r3f(item.meltOp) + '|translate(' + round(Math.cos(ang2) * pull) + 'px, ' + round(Math.sin(ang2) * pull) + 'px)'
    if (hostStr !== item.meltHostLast) {
      item.meltHostLast = hostStr
      var parts = hostStr.split('|')
      host.setAttribute('opacity', parts[0])
      host.style.transform = parts[1]
    }

    // Depth 2.2x-biased: the original's edge is FULLY erased from s ≈ 0.45 — a
    // partially faded high-contrast edge still reads as an edge. But ONLY then:
    // the hole strength is gated on the actual bridging distance, not the melt's
    // `range`.
    var bridgeRange = Math.max(10, this.gooBlur * 2.5)
    var sBridge = bestOther ? (bestGap < bridgeRange ? smoothstep(1 - bestGap / bridgeRange) : 0) : s
    // Quantized alongside the geometry below: a new alpha means a new mask string
    // means a re-raster of every photo.
    var holeAlpha = q(Math.max(0, 1 - Math.min(s, sBridge) * 2.2), 0.05).toFixed(2)
    var holeMid = (Math.round(((1 + 2 * Number(holeAlpha)) / 3) * 20) / 20).toFixed(2)
    melt.entries.forEach(function (entry) {
      // Swap in the downscaled pattern source once the image has decoded — at
      // mount (refreshMelt) it usually hasn't, so this must be lazy.
      if (!entry.lowRes) {
        var lo = downscaleHref(entry.el)
        if (lo) {
          entry.image.setAttribute('href', lo)
          entry.lowRes = true
        } else if (entry.el.complete && entry.el.naturalWidth) {
          entry.lowRes = true // already small, or tainted: original is final
        }
      }
      var ir = entry.measured
      if (!ir || ir.w < 1 || ir.h < 1) return
      var ix = ir.x
      var iy = ir.y
      // Warped copy geometry (group coordinates), written to every layer.
      var kx = (ir.ow || ir.w) / ir.w
      var geom =
        round(ix) + ',' + round(iy) + ',' + round(ir.w) + ',' + round(ir.h) + ',' +
        round(pillRadius(entry.radiusPx / (kx || 1), ir.w, ir.h))
      if (geom !== entry.lastGeom) {
        entry.lastGeom = geom
        entry.rects.forEach(function (rect) {
          rect.setAttribute('x', String(round(ix)))
          rect.setAttribute('y', String(round(iy)))
          rect.setAttribute('width', String(round(ir.w)))
          rect.setAttribute('height', String(round(ir.h)))
          rect.setAttribute('rx', String(round(pillRadius(entry.radiusPx / (kx || 1), ir.w, ir.h))))
        })
        entry.pattern.setAttribute('x', String(round(ix)))
        entry.pattern.setAttribute('y', String(round(iy)))
        entry.pattern.setAttribute('width', String(round(ir.w)))
        entry.pattern.setAttribute('height', String(round(ir.h)))
        entry.image.setAttribute('width', String(round(ir.w)))
        entry.image.setAttribute('height', String(round(ir.h)))
      }
      // Edge dissolve on the original image, imagery only — labels around it
      // stay sharp. Coordinates in the image's untransformed layout space.
      var ky = (ir.oh || ir.h) / ir.h
      // Only images the neck actually REACHES may dissolve.
      var gapToImg = Math.hypot(
        Math.max(ix - cx, cx - (ix + ir.w), 0),
        Math.max(iy - cy, cy - (iy + ir.h), 0),
      )
      if (gapToImg > d) {
        if (entry.lastHole !== null) {
          entry.lastHole = null
          entry.el.style.removeProperty('mask-image')
          entry.el.style.removeProperty('-webkit-mask-image')
          entry.el.style.removeProperty('mask-composite')
          entry.el.style.removeProperty('-webkit-mask-composite')
        }
        return
      }
      // The hole must always eat an EDGE, never the middle. `cx,cy` is the centre
      // of the contact SPAN, so as soon as the boxes overlap deeply it lands
      // inside a photo — a hole centred on a 32px avatar erases the whole face.
      // Push the centre out to the image's own rim along the contact direction,
      // and cap the radius to that rim.
      var ow = ir.ow || ir.w
      var oh = ir.oh || ir.h
      var rim = Math.min(ow, oh) / 2
      var lx = (cx - ix) * kx
      var ly = (cy - iy) * ky
      var vx = lx - ow / 2
      var vy = ly - oh / 2
      var vlen = Math.hypot(vx, vy)
      if (vlen < rim) {
        if (vlen < 1e-3) {
          vx = gux
          vy = guy
        } else {
          vx /= vlen
          vy /= vlen
        }
        lx = ow / 2 + vx * rim
        ly = oh / 2 + vy * rim
      }
      // Quantized to whole pixels. Every distinct mask string makes WebKit
      // re-rasterise that <img>.
      var hx = Math.round(lx)
      var hy = Math.round(ly)
      // Sized to the SEAM, not just the melt zone: once the boxes overlap, the
      // shared edge is contactSpan long, and an erasure sized to the zone alone
      // leaves most of that edge as a razor-sharp photo line.
      var hd = q(Math.min(Math.max(d, contactSpan * 0.75) * Math.min(kx, ky), rim), 1)
      // White stops (opaque under both alpha- and luminance-mode masking), and a
      // final keep-stop that reaches the image's farthest corner: the hole's own
      // stops only span the neck, so on any image bigger than the neck every
      // pixel past them is outside the gradient's stop range.
      var far =
        round(
          Math.max(
            Math.hypot(hx, hy),
            Math.hypot(hx - ow, hy),
            Math.hypot(hx, hy - oh),
            Math.hypot(hx - ow, hy - oh),
          ),
        ) + 2
      // Erasure must stay INSIDE the warped copy's coverage (the copy's mask
      // falls to ~0.25 opacity by 82% of its disc).
      var hole
      if (bestGap === 0 && contactSpan > 4 && bestOther) {
        var o3 = bestOther
        // OVERLAPPED: the crossing edge is contactSpan long, and any disc —
        // however sized — softens one point of it and leaves the rest razor
        // sharp. So while the boxes overlap the erasure is a radial feather
        // centred on the NEIGHBOUR's centre instead.
        var ncx2 = (o3.x + o3.w / 2 - ix) * kx
        var ncy2 = (o3.y + o3.h / 2 - iy) * ky
        // Cover the whole crossing region: farthest corner of the OVERLAP rect
        // from the neighbour centre, in my local px.
        var ovx0 = (Math.max(f.x, o3.x) - ix) * kx
        var ovy0 = (Math.max(f.y, o3.y) - iy) * ky
        var ovx1 = (Math.min(f.x + f.w, o3.x + o3.w) - ix) * kx
        var ovy1 = (Math.min(f.y + f.h, o3.y + o3.h) - iy) * ky
        var rEnd =
          Math.round(
            Math.max(
              Math.hypot(ovx0 - ncx2, ovy0 - ncy2),
              Math.hypot(ovx1 - ncx2, ovy0 - ncy2),
              Math.hypot(ovx0 - ncx2, ovy1 - ncy2),
              Math.hypot(ovx1 - ncx2, ovy1 - ncy2),
            ) + 3,
          )
        var band = Math.round(
          Math.min(rim * 2.6, Math.max(hd, (blend.seamBlur == null ? blend.blur * 1.6 : blend.seamBlur) * 3.2)),
        )
        var rCore = Math.max(0, rEnd - band)
        var farR =
          Math.round(
            Math.max(
              Math.hypot(ncx2, ncy2),
              Math.hypot(ncx2 - ow, ncy2),
              Math.hypot(ncx2, ncy2 - oh),
              Math.hypot(ncx2 - ow, ncy2 - oh),
            ),
          ) + 2
        hole =
          'radial-gradient(circle at ' + Math.round(ncx2) + 'px ' + Math.round(ncy2) + 'px, rgba(255,255,255,' +
          holeAlpha + ') ' + rCore + 'px, #fff ' + rEnd + 'px, #fff ' + farR + 'px)'
      } else {
        hole =
          'radial-gradient(circle at ' + hx + 'px ' + hy + 'px, rgba(255,255,255,' + holeAlpha + ') ' +
          round(hd * 0.2) + 'px, rgba(255,255,255,' + holeMid + ') ' + round(hd * 0.45) + 'px, #fff ' +
          round(hd * 0.78) + 'px, #fff ' + far + 'px)'
      }
      if (hole !== entry.lastHole) {
        entry.lastHole = hole
        entry.el.style.setProperty('mask-image', hole)
        entry.el.style.setProperty('-webkit-mask-image', hole)
        // Single-image masks need no compositing; clear any stale one.
        entry.el.style.removeProperty('mask-composite')
        entry.el.style.removeProperty('-webkit-mask-composite')
      }
    })
    item.lastBlend = { cx: cx, cy: cy, s: s, d: d, pk: paramKey }
    return true
  }

  ObserveEngine.prototype.ensureSources = function () {
    if (this.sourcesReady) return
    var group = this.getGroup()
    if (!group) return
    var self = this
    this.sourcesReady = true
    this.mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target
        // Ignore our own writes: blob attrs inside the silhouette svg and
        // melt-overlay writes.
        if (!(t instanceof Element) || !t.closest('[data-gooey-svg], [data-gooey-overlay]')) {
          self.wake()
          return
        }
      }
    })
    this.mo.observe(group, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['style', 'class'],
    })
    var wake = function () {
      self.wake()
    }
    ;['transitionrun', 'animationstart', 'pointerdown'].forEach(function (type) {
      group.addEventListener(type, wake, true)
      self.removeListeners.push(function () {
        group.removeEventListener(type, wake, true)
      })
    })
    window.addEventListener('scroll', wake, { capture: true, passive: true })
    this.removeListeners.push(function () {
      window.removeEventListener('scroll', wake, true)
    })
    // Safety net for motion the wake sources can't see (e.g. WAAPI): a cheap
    // silent check 3x/second while asleep.
    this.interval = setInterval(function () {
      if (!self.awake && self.measureAll()) self.wake()
    }, 300)
  }

  /* ====================================================================== *
   * Gooey.tsx — the group: silhouette svg (goo + shadow chain) behind the
   * content, plus the melt overlay svg above it.
   * ====================================================================== */

  var GROUPS = new WeakMap()

  function GooeyGroup(container, opts) {
    if (!container) throw new Error('[liquid-gooey] Gooey.morph/group needs a container element')
    opts = opts || {}
    this.el = container
    this.blur = opts.blur == null ? 6 : opts.blur
    this.contrast = opts.contrast == null ? 18 : opts.contrast
    this.fill = opts.fill == null ? '#fff' : opts.fill
    this.shadow = opts.shadow || null
    this.filterPadding = opts.filterPadding == null ? 24 : opts.filterPadding
    this.waviness = opts.waviness || 0
    this.wavinessFreq = opts.wavinessFreq == null ? 0.018 : opts.wavinessFreq
    this.id = 'gooey-' + ++counter + '-' + Math.random().toString(36).slice(2, 7)
    this.items = []
    this.destroyed = false

    var cs = getComputedStyle(container)
    if (cs.position === 'static') container.style.position = 'relative'
    container.style.isolation = 'isolate'
    container.setAttribute('data-gooey-group', '')

    var self = this
    this.engine = new ObserveEngine(function () {
      return self.el
    })
    this.engine.gooBlur = this.blur

    // Silhouette layer, below the content.
    this.svg = svgEl('svg', { 'aria-hidden': 'true', focusable: 'false' })
    this.svg.setAttribute('data-gooey-svg', '')
    Object.assign(this.svg.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      overflow: 'visible',
      pointerEvents: 'none',
      zIndex: '-1',
      // Promote the filtered layer: WebKit otherwise repaints the goo a frame or
      // two behind the plain-DOM content.
      willChange: 'filter, transform',
    })
    this.defs = svgEl('defs', {})
    this.filterEl = svgEl('filter', { id: this.id })
    this.defs.appendChild(this.filterEl)
    this.svg.appendChild(this.defs)
    this.sil = svgEl('g', { id: this.id + '-sil' })
    this.sil.setAttribute('filter', 'url(#' + this.id + ')')
    this.sil.style.fill = this.fill
    this.svg.appendChild(this.sil)
    container.insertBefore(this.svg, container.firstChild)

    // Melt overlay: warped-image copies render here, ABOVE the content layer.
    // SVG content so displacement/blur filters work in WebKit.
    this.overlay = svgEl('svg', { 'aria-hidden': 'true', focusable: 'false' })
    this.overlay.setAttribute('data-gooey-overlay', '')
    Object.assign(this.overlay.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      overflow: 'visible',
      pointerEvents: 'none',
      // Above the content layer by design, and high enough that an app's own
      // stacking can't slip in front and hide the melt. Scoped: the group is an
      // isolated stacking context, so this can't escape it.
      zIndex: '9999',
    })
    this.overlayDefs = svgEl('defs', {})
    this.meltMask = svgEl('mask', { id: this.id + '-meltmask' })
    this.meltMask.setAttribute('maskUnits', 'userSpaceOnUse')
    var use = svgEl('use', {})
    use.setAttribute('href', '#' + this.id + '-sil')
    this.meltMask.appendChild(use)
    this.overlayDefs.appendChild(this.meltMask)
    this.overlay.appendChild(this.overlayDefs)
    var masked = svgEl('g', {})
    masked.setAttribute('mask', 'url(#' + this.id + '-meltmask)')
    // The melt may only paint where LIQUID exists: the mask re-renders the
    // goo-filtered silhouette (same document, <use> across the two svgs), so the
    // warped copies are clipped to the merged surface.
    this.meltPortal = svgEl('g', {})
    masked.appendChild(this.meltPortal)
    this.overlay.appendChild(masked)
    container.insertBefore(this.overlay, this.svg.nextSibling)

    this.size = { w: 0, h: 0 }
    this.buildFilter()
    this.measureSize()
    var ro = new ResizeObserver(function () {
      self.measureSize()
    })
    ro.observe(container)
    this.ro = ro

    this.texture = []
    GROUPS.set(container, this)
  }

  GooeyGroup.prototype.measureSize = function () {
    this.size = { w: this.el.offsetWidth, h: this.el.offsetHeight }
    this.buildFilter()
  }

  /** (Re)build the goo filter + shadow chain. Blurred, non-spread outer shadows
   *  become a CSS drop-shadow() list on the silhouette <svg> (compositor/GPU in
   *  both WebKit and Chromium — a 42px SVG blur pass re-rasterised the whole
   *  padded region every animated frame and measured at 9fps on a 3x phone);
   *  spread rings and inset layers stay as SVG passes. */
  GooeyGroup.prototype.buildFilter = function () {
    var shadows = parseShadow(this.shadow)
    var svgShadows = shadows.filter(function (s) {
      return s.inset || s.spread !== 0
    })
    var cssShadowFilter = shadows
      .filter(function (s) {
        return !s.inset && s.spread === 0
      })
      // box-shadow lists paint the FIRST layer on top; drop-shadow chains paint
      // later filters behind earlier output, so document order already matches.
      .map(function (s) {
        return 'drop-shadow(' + s.x + 'px ' + s.y + 'px ' + s.blur + 'px ' + s.color + ')'
      })
      .join(' ')
    var shadowExtent = svgShadows.reduce(function (m, s) {
      return Math.max(m, Math.max(Math.abs(s.x), Math.abs(s.y)) + s.blur * 1.5 + Math.max(0, s.spread))
    }, 0)
    var pad = Math.ceil(this.blur * 3 + shadowExtent + this.filterPadding)
    this.pad = pad

    while (this.filterEl.firstChild) this.filterEl.removeChild(this.filterEl.firstChild)
    buildFilterPrimitives(this.filterEl, {
      blur: this.blur,
      contrast: this.contrast,
      shadows: svgShadows,
      waviness: this.waviness,
      wavinessFreq: this.wavinessFreq,
    })
    this.filterEl.setAttribute('filterUnits', 'userSpaceOnUse')
    this.filterEl.setAttribute('x', String(-pad))
    this.filterEl.setAttribute('y', String(-pad))
    this.filterEl.setAttribute('width', String(this.size.w + pad * 2))
    this.filterEl.setAttribute('height', String(this.size.h + pad * 2))
    this.filterEl.setAttribute('color-interpolation-filters', 'sRGB')
    this.svg.style.filter = cssShadowFilter || ''

    this.meltMask.setAttribute('x', String(-pad))
    this.meltMask.setAttribute('y', String(-pad))
    this.meltMask.setAttribute('width', String(this.size.w + pad * 2))
    this.meltMask.setAttribute('height', String(this.size.h + pad * 2))
    this.sil.style.fill = this.fill
  }

  GooeyGroup.prototype.set = function (opts) {
    if (!opts) return this
    if (opts.blur != null) {
      this.blur = opts.blur
      this.engine.gooBlur = opts.blur
    }
    if (opts.contrast != null) this.contrast = opts.contrast
    if (opts.fill != null) this.fill = opts.fill
    if ('shadow' in opts) this.shadow = opts.shadow || null
    if (opts.waviness != null) this.waviness = opts.waviness
    if (opts.wavinessFreq != null) this.wavinessFreq = opts.wavinessFreq
    this.buildFilter()
    this.engine.wake()
    return this
  }

  GooeyGroup.prototype.wake = function () {
    this.engine.wake()
    return this
  }

  GooeyGroup.prototype.item = function (el, opts) {
    return attachItem(this, el, opts)
  }

  GooeyGroup.prototype.debug = function () {
    return this.items.map(function (h) {
      return h.debug()
    })
  }

  GooeyGroup.prototype.stats = function () {
    return { awake: this.engine.awake, items: this.engine.items.size, clean: this.engine.clean }
  }

  GooeyGroup.prototype.destroy = function () {
    if (this.destroyed) return
    this.destroyed = true
    this.ro.disconnect()
    this.items.slice().forEach(function (h) {
      h.destroy()
    })
    this.engine.dispose()
    this.svg.remove()
    this.overlay.remove()
    this.el.removeAttribute('data-gooey-group')
    GROUPS.delete(this.el)
  }

  /* ====================================================================== *
   * Item handles — observed items (engine-driven) and mirrored items
   * (component-driven x/y/scale, one shared JS clock so the DOM and its
   * liquid can never tear).
   * ====================================================================== */

  function sameBox(a, b) {
    return (
      !!a &&
      a.x === b.x &&
      a.y === b.y &&
      a.w === b.w &&
      a.h === b.h &&
      a.r.every(function (v, i) {
        return v === b.r[i]
      })
    )
  }

  function ItemHandle(group, el, opts, engineRec) {
    this.group = group
    this.el = el
    this.opts = opts || {}
    this.engineRec = engineRec || null
    this.mirror = null
    this.destroyed = false
  }

  ItemHandle.prototype.debug = function () {
    var rec = this.engineRec
    var item = rec && rec.item
    var blob = item ? item.blob : (this.mirror && this.mirror.blob)
    var dyn = item && item.dynamics ? item.dynamics : null
    return {
      el: this.el,
      target: item ? item.target : this.el,
      frame: item && item.frame ? { x: +item.frame.x.toFixed(2), y: +item.frame.y.toFixed(2), w: +item.frame.w.toFixed(2), h: +item.frame.h.toFixed(2) } : null,
      blobTransform: blob ? blob.style.transform || blob.getAttribute('transform') || '' : '',
      blobW: blob ? blob.getAttribute('width') : null,
      blobH: blob ? blob.getAttribute('height') : null,
      blobRx: blob ? blob.getAttribute('rx') : null,
      dynamics: dyn ? { evolve: !!dyn.evolve, move: !!dyn.move, moveOpts: dyn.moveOpts || null } : null,
      tailEl: !!(item && item.tailEl),
      effect: dyn ? (dyn.move ? (dyn.evolve ? 'move+evolve' : 'move') : dyn.evolve ? 'evolve' : 'morph') : this.mirror ? 'mirror' : 'morph',
      sim: item && item.sim ? { cx: +item.sim.cx.toFixed(2), cy: +item.sim.cy.toFixed(2), w: +item.sim.w.toFixed(2), h: +item.sim.h.toFixed(2) } : null,
      tailR: item ? +item.tailR.toFixed(2) : null,
      meltStrength: item ? +item.meltFade.toFixed(3) : 0,
      meltOpacity: item ? +item.meltOp.toFixed(3) : 0,
      meltLayers: item && item.melt ? item.melt.layers.length : 0,
      meltEntries: item && item.melt ? item.melt.entries.map(function (e) { return e.el.tagName.toLowerCase() + (e.lastHole ? ' (hole)' : '') }) : [],
      blobRect: blob && blob.getBoundingClientRect ? rectOf(blob) : null,
    }
  }

  function rectOf(el) {
    var r = el.getBoundingClientRect()
    return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) }
  }

  ItemHandle.prototype.set = function (opts) {
    if (!opts) return this
    if (this.mirror) {
      // Mirrored (component-driven) item: the library owns x/y/scale for BOTH
      // the element and its blob, written from one rAF clock.
      var m = this.mirror
      this._writeMirror(
        opts.x == null ? m.cur.x : opts.x,
        opts.y == null ? m.cur.y : opts.y,
        opts.scale == null ? m.cur.s : opts.scale,
      )
      return this
    }
    if ('dissolve' in opts) this.dissolve(opts.dissolve)
    if (opts.blendOnly) return this
    var group = this.group
    if (this.engineRec) {
      var merged = Object.assign({}, this.opts, opts)
      this.engineRec.destroy()
      var nh = group._addObserved(this.el, merged)
      this.engineRec = nh.engineRec
      this._blendHost = nh._blendHost
      // The temporary handle only carried the rebuilt engine record.
      group.items = group.items.filter(function (h) {
        return h !== nh
      })
      this.opts = merged
    }
    return this
  }

  /** Toggle / retune the contact melt on a live item. `true` = the tuned look,
   *  `0..1` scales it, an object is the raw DissolveOptions, `false` clears it. */
  ItemHandle.prototype.dissolve = function (v) {
    var rec = this.engineRec
    if (!rec || this.destroyed) return this
    var item = rec.item
    var engine = this.group.engine
    if (!v || v === false) {
      if (item.blend) engine.clearBlend(item)
      if (item.blend && item.blend.host) item.blend.host.remove()
      item.blend = null
      item.melt = null
      item.meltHostLast = null
      this._blendHost = null
      engine.wake()
      return this
    }
    var cfg = normalizeDissolve(v)
    if (!this._blendHost) {
      var host = svgEl('g', {})
      this.group.meltPortal.appendChild(host)
      this._blendHost = host
    }
    cfg.host = this._blendHost
    item.blend = cfg
    item.meltPrev = null
    item.meltGeom = null
    engine.refreshMelt(item)
    engine.wake()
    return this
  }

  ItemHandle.prototype.destroy = function () {
    if (this.destroyed) return
    this.destroyed = true
    if (this.mirror) this._teardownMirror()
    if (this.engineRec) this.engineRec.destroy()
    var group = this.group
    var self = this
    group.items = group.items.filter(function (h) {
      return h !== self
    })
  }

  ItemHandle.prototype._teardownMirror = function () {
    var m = this.mirror
    if (!m) return
    if (m.raf) cancelAnimationFrame(m.raf)
    m.ro.disconnect()
    if (m.blob) m.blob.remove()
    this.mirror = null
    this.el.style.removeProperty('will-change')
  }

  GooeyGroup.prototype._addObserved = function (el, opts) {
    opts = opts || {}
    var self = this
    var effects = Array.isArray(opts.effect) ? opts.effect : opts.effect ? [opts.effect] : []
    var wantsShape = !!opts.shape || effects.indexOf('evolve') >= 0
    var wantsMove = effects.indexOf('move') >= 0 || opts.move != null
    var dissolveCfg = normalizeDissolve(opts.dissolve)
    var needsEngine = !!opts.observe || wantsShape || wantsMove || !!dissolveCfg
    if (!needsEngine) return this._addMirrored(el, opts)

    var blob = svgEl('rect', { x: '0', y: '0', width: '0', height: '0' })
    Object.assign(blob.style, {
      willChange: 'transform',
      // Dynamics scale (stretch / squash) about the blob's own centre.
      transformBox: 'fill-box',
      transformOrigin: 'center',
    })
    this.sil.appendChild(blob)

    var dynamics = null
    if (wantsShape || wantsMove) {
      dynamics = {
        evolve: wantsShape,
        move: wantsMove,
        evolveOpts: Object.assign({}, EVOLVE_DEFAULTS, opts.shape || {}, opts.evolve || {}),
        moveOpts: Object.assign({}, MOVE_DEFAULTS, opts.move || {}),
      }
    }
    var blend = null
    var host = null
    if (dissolveCfg) {
      host = svgEl('g', {})
      this.meltPortal.appendChild(host)
      dissolveCfg.host = host
      blend = dissolveCfg
    }
    var rec = this.engine.add({
      target: el,
      blob: blob,
      radius: opts.radius == null ? undefined : normalizeRadius(opts.radius)[0],
      blobInset: opts.blobInset,
      bridgeGrow: opts.bridgeGrow,
      blend: blend,
      dynamics: dynamics,
    })
    var handle = new ItemHandle(this, el, opts, rec)
    handle._blendHost = host
    this.items.push(handle)
    return handle
  }

  GooeyGroup.prototype._addMirrored = function (el, opts) {
    var self = this
    var radius = opts.radius
    var transition = opts.transition == null ? 'smooth' : opts.transition
    var reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
    var t = resolveTransition(transition, reduced)
    var initial = { x: opts.x || 0, y: opts.y || 0, s: opts.scale == null ? 1 : opts.scale }
    var m = {
      blob: null,
      box: null,
      cur: { x: initial.x, y: initial.y, s: initial.s },
      raf: 0,
      ro: null,
    }
    var ensureShape = function (box) {
      var uniform = box.r[0] === box.r[1] && box.r[1] === box.r[2] && box.r[2] === box.r[3]
      var wantTag = uniform ? 'rect' : 'path'
      if (m.blob && m.blob.tagName.toLowerCase() !== wantTag) {
        m.blob.remove()
        m.blob = null
      }
      if (!m.blob) {
        m.blob = wantTag === 'rect' ? svgEl('rect', {}) : svgEl('path', {})
        Object.assign(m.blob.style, {
          transformBox: 'fill-box',
          transformOrigin: 'center',
          willChange: 'transform',
        })
        self.sil.appendChild(m.blob)
        var c = m.cur
        m.blob.style.transform = 'translate(' + c.x + 'px, ' + c.y + 'px)' + (c.s !== 1 ? ' scale(' + c.s + ')' : '')
      }
      if (uniform) {
        // Clamp to min(w,h)/2: SVG clamps rx and ry independently, so a large
        // radius on a wide short box (the `border-radius: 999px` pill idiom)
        // would degenerate into an ellipse instead of a pill.
        var rx = Math.max(0, Math.min(box.r[0], Math.min(box.w, box.h) / 2))
        m.blob.setAttribute('x', String(box.x))
        m.blob.setAttribute('y', String(box.y))
        m.blob.setAttribute('width', String(box.w))
        m.blob.setAttribute('height', String(box.h))
        m.blob.setAttribute('rx', String(rx))
      } else {
        m.blob.setAttribute('d', roundedRectPath(box.x, box.y, box.w, box.h, box.r))
      }
    }
    var measure = function () {
      var base = offsetTo(el, self.el)
      var w = el.offsetWidth
      var h = el.offsetHeight
      var target = el.firstElementChild || el
      var r = radius != null ? normalizeRadius(radius) : measureRadius(target, w, h)
      var next = { x: base.x, y: base.y, w: w, h: h, r: r }
      if (!sameBox(m.box, next)) {
        m.box = next
        ensureShape(next)
      }
    }
    measure()
    m.ro = new ResizeObserver(measure)
    m.ro.observe(el)
    m.ro.observe(this.el)

    function writeTransform(px, py, ps) {
      var tr = 'translate(' + px + 'px, ' + py + 'px)' + (ps !== 1 ? ' scale(' + ps + ')' : '')
      el.style.transform = tr
      if (m.blob) m.blob.style.transform = tr
    }
    writeTransform(initial.x, initial.y, initial.s)
    el.style.willChange = 'transform'

    var handle = new ItemHandle(this, el, opts, null)
    handle.mirror = m
    handle._writeMirror = function (x, y, scale) {
      // Content and blob are animated by ONE JS clock — no CSS transition on the
      // element. A compositor transition keeps playing through a main-thread
      // stall while the blob (always written from JS) freezes; with both written
      // in the same rAF tick from the same easing curve, they can only move
      // together: a stall holds the whole ensemble.
      var from = m.cur
      if (m.raf) cancelAnimationFrame(m.raf)
      var tx = x || 0
      var ty = y || 0
      var ts = scale == null ? 1 : scale
      if (t.duration <= 0 || (from.x === tx && from.y === ty && from.s === ts)) {
        m.cur = { x: tx, y: ty, s: ts }
        writeTransform(tx, ty, ts)
        return
      }
      var f = { x: from.x, y: from.y, s: from.s }
      var ease = easingFunction(t.easing)
      var start = performance.now() + (opts.delay || 0)
      var tick = function (now) {
        var p = Math.min(1, Math.max(0, (now - start) / t.duration))
        var e = ease(p)
        var cx = f.x + (tx - f.x) * e
        var cy = f.y + (ty - f.y) * e
        var cs = f.s + (ts - f.s) * e
        m.cur = { x: cx, y: cy, s: cs }
        writeTransform(cx, cy, cs)
        if (p < 1) m.raf = requestAnimationFrame(tick)
      }
      m.raf = requestAnimationFrame(tick)
    }
    this.items.push(handle)
    return handle
  }

  function attachItem(group, el, opts) {
    return group._addObserved(el, opts || {})
  }

  /* ====================================================================== *
   * Public API
   * ====================================================================== */

  function nearestGroup(el) {
    var node = el
    while (node && node !== document) {
      if (GROUPS.has(node)) return GROUPS.get(node)
      node = node.parentNode
    }
    return null
  }

  var Gooey = {
    version: '1.0.0-vanilla',

    /** Create the liquid group. Returns a GooeyGroup. */
    group: function (container, opts) {
      return new GooeyGroup(container, opts)
    },

    /** Morph group + plain-merge items in one call.
     *
     *  Gooey.morph(container, {
     *    blur, contrast, fill, shadow,                 // group props
     *    items: '[data-gooey-item]' | [el, {el, ...}], // default: [data-gooey-item]
     *    close: 0,                                     // pad rects inward by px
     *  }) */
    morph: function (container, opts) {
      opts = opts || {}
      var group = new GooeyGroup(container, opts)
      var list = opts.items == null ? container.querySelectorAll('[data-gooey-item]') : opts.items
      if (typeof list === 'string') list = container.querySelectorAll(list)
      var handles = []
      Array.prototype.forEach.call(list, function (entry) {
        var el = entry && entry.el ? (entry.el.nodeType ? entry.el : container.querySelector(entry.el)) : entry
        if (!el || !el.nodeType) return
        var itemOpts = entry && entry.el ? Object.assign({}, entry, { el: undefined }) : {}
        itemOpts = Object.assign({ close: opts.close }, itemOpts)
        handles.push(group._addObserved(el, itemOpts))
      })
      group.handles = handles
      return group
    },

    /** Move: the liquid surface trails a moving element as liquid rubber with a
     *  droplet tail. You move `indicatorEl` however you like (CSS transition,
     *  pointer events, WAAPI) — the liquid follows its rendered rect.
     *
     *  Gooey.move(surfaceEl, indicatorEl, { springiness, wobble, stretch, trail, group })
     */
    move: function (surfaceEl, indicatorEl, opts) {
      opts = opts || {}
      var group = opts.group || nearestGroup(surfaceEl) || null
      if (!group) {
        group = new GooeyGroup(surfaceEl, Object.assign({}, opts.groupOpts || {}, {
          blur: opts.blur == null ? 8 : opts.blur,
          contrast: opts.contrast == null ? 18 : opts.contrast,
          fill: opts.fill == null ? '#fff' : opts.fill,
          shadow: opts.shadow,
          filterPadding: opts.filterPadding == null ? 40 : opts.filterPadding,
        }))
      }
      var item = group._addObserved(indicatorEl, {
        observe: true,
        effect: opts.evolve === false ? ['move'] : ['move', 'evolve'],
        move: mapMove(opts),
        evolve: Object.assign({ bounce: opts.bounce == null ? 0.5 : opts.bounce, speed: opts.speed == null ? 1 : opts.speed }, opts.evolve || {}),
        radius: opts.radius,
        blobInset: opts.blobInset,
        dissolve: opts.dissolve,
      })
      return item
    },

    /** Attach a single item to the nearest enclosing group (or `opts.group`).
     *  With `x`/`y`/`scale` and no `effect`, this is a MIRRORED item: the
     *  library animates the element and its blob together (spring compiled to
     *  a CSS linear() easing, both written from one rAF clock). Update it with
     *  `handle.set({ x, y, scale })`. */
    attach: function (el, opts) {
      opts = opts || {}
      var group = opts.group || nearestGroup(el)
      if (!group) throw new Error('[liquid-gooey] no group found for this element — call Gooey.group()/morph() first')
      return group._addObserved(el, opts)
    },

    /** Toggle the contact melt on a handle: true | 0..1 | DissolveOptions | false */
    dissolve: function (handle, v) {
      if (!handle || !handle.dissolve) throw new Error('[liquid-gooey] Gooey.dissolve expects an item handle')
      return handle.dissolve(v)
    },

    // Advanced escape hatch / introspection, mirroring upstream's exports.
    parseShadow: parseShadow,
    presets: presets,
    easingFunction: easingFunction,
    resolveTransition: resolveTransition,
    EVOLVE_DEFAULTS: EVOLVE_DEFAULTS,
    MOVE_DEFAULTS: MOVE_DEFAULTS,
    mapDissolve: mapDissolve,
    mapMove: mapMove,
    mapMorphSprings: mapMorphSprings,
  }

  return Gooey
})

/* ============================================================================
 * NOT-PORTED / APPROXIMATIONS (honest disclosure vs upstream)
 * ============================================================================
 *
 * 1. `effect="melt"` (pairwise image melt, upstream `imageMelt.tsx` +
 *    `ImageMeltLayer`) is NOT ported. Upstream renders a separate overlay layer
 *    where two images mix colours through their blobs' goo neck, driven by a
 *    pairwise registry. Nothing here registers with it. The `dissolve` modifier
 *    (which is what "images that actually melt at the contact point" needs) IS
 *    ported, including the `surface:'image'` variant that pattern-fills the blob
 *    with the item's own imagery.
 *
 * 2. `effect="bend"` is NOT ported: the velocity body bow (arc the long edges /
 *    deform the rounded caps) and the `--lg-bend-x/-y/-xn/-yn` CSS variables it
 *    publishes. `move.bend` / `move.bendX` are accepted and ignored. Upstream's
 *    own defaults for both are 0, so the tuned Move look is unaffected.
 *
 * 3. Rotation is not mirrored (same as upstream v1).
 *
 * 4. `filter` (the raw-SVG-primitives escape hatch on the group) is not exposed;
 *    `blur`, `contrast`, `fill`, `shadow`, `filterPadding`, `waviness`,
 *    `wavinessFreq` are all live and `group.set({...})` rebuilds the chain.
 *
 * 5. The item wrapper is the element you pass in (upstream wraps children in a
 *    `display: contents` span and observes its first element child). Mirrored
 *    items therefore own `element.style.transform`; observed items are never
 *    touched except for the `filter: blur()` cross-blur that `shape` writes.
 *
 * 6. Live knob changes on a *dissolve* config (`active`, `releaseMs`, `fadeMs`,
 *    `strength`, `sink`, `seamBlur`) are read from the config object every frame,
 *    so mutating `handle.engineRec.item.blend` (or passing a fresh config to
 *    `handle.dissolve({...})`) takes effect without rebuilding the melt DOM —
 *    same contract as upstream's live-pushed refs.
 *
 * 7. PITFALL (inherited from upstream, not a port defect): `fill` must be
 *    essentially OPAQUE. The goo chain binarizes alpha
 *    (`a' = contrast·a + 0.5 - contrast·5/12`, i.e. `18a - 7` at the default
 *    contrast), so a translucent fill — `rgba(34,197,94,.16)` — resolves to
 *    alpha 0 and the whole silhouette disappears. Use an opaque colour
 *    (or a `var()` holding one) and put translucency on the element's own
 *    opacity if you need it. Same reason `spread`/`inset` shadows read a
 *    binarized `shape`: their alphas are unaffected, the SURFACE's is.
 *
 * 8. PITFALL: if an item contains an `<img>` and the user drags it, Chrome
 *    starts a native image drag-and-drop on the first pointermove and stops
 *    delivering pointer events (pointer capture dies with it). That is browser
 *    behaviour, not the library's — set `draggable="false"` and/or
 *    `pointer-events:none` on the `<img>` and drag the item element instead.
 * ========================================================================== */
