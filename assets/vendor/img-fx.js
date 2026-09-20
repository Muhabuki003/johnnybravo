/*!
 * img-fx.js — zero-dependency vanilla-JS port of the `img-fx` package
 * ---------------------------------------------------------------------------
 * UPSTREAM: https://github.com/Jakubantalik/Libraries  (packages/img-fx)
 *           Live demo: https://image.jakubantalik.com
 * UPSTREAM VERSION PORTED: 0.5.1
 *
 * What it does: wraps any card and gives it a real-time shader-driven
 * "generating / loading" mosaic that periodically resolves into an image from a
 * pool you hand it — i.e. the loading state looks like an AI image
 * materialising. Presets: `pixels-organic` (Chromium Flow), `pixels-mechanic`
 * (Nebula) and `sweep-gradient` (diagonal generating sweep with per-cell
 * flicker).
 *
 * HOW THIS PORT DIFFERS FROM UPSTREAM
 *   Upstream is React + three.js (declared as a peer dependency). This build
 *   has no bundler and forbids CDN dependencies, so:
 *     • The React wrapper is replaced by the plain `ImgFx.attach(el, opts)` API.
 *     • three.js is replaced by ~380 lines of raw WebGL2 (one shared offscreen
 *       context, a fullscreen quad, and the fragment shader). The upstream
 *       GLSL ES 1.00 fragment shader is ported VERBATIM (all 26 effect
 *       branches, the pixel/dot mosaic, the vignette, the edge fade and the
 *       card-background contrast logic) — only the `precision` declaration and
 *       the vertex shader's attribute plumbing were added, because three.js
 *       used to prepend those.
 *     • The reveal pipeline (cover-fit bitmap, 64x64 shader-field mask,
 *       per-cell random pixel dissolve with the flicker clock, cross-fade) is a
 *       direct port of upstream's `engine/reveal.ts` `paintMaskedFrame` /
 *       `paintPixelMasked`.
 *     • The auto-reveal scheduler is a port of upstream's `engine/cycle.ts`.
 *   No network fetches happen at runtime. No build step. No dependencies.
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
(function (global) {
  'use strict';

  /* ==========================================================================
   * Shaders — ported from upstream `src/engine/shaders.ts`
   * ========================================================================== */

  /* Upstream VERT_SRC, verbatim, plus the attribute + precision declarations
   * that three.js used to prepend for us. */
  var VERT_SRC = [
    'precision highp float;',
    'attribute vec3 position;',
    'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }'
  ].join('\n');

  /* Upstream FRAG_SRC, verbatim (all 26 effect branches kept so any preset can
   * be selected). The only addition is the mandatory default float precision
   * declaration that three.js supplied. */
  var FRAG_SRC = 'precision highp float;\n' + [
    '  uniform vec2 u_resolution;',
    '  uniform float u_dpr;',
    '  uniform float u_time;',
    '  uniform vec3 u_color1, u_color2, u_color3, u_color4, u_color5, u_color6, u_color7, u_cardBg;',
    '  uniform float u_alpha1, u_alpha2, u_alpha3, u_alpha4, u_alpha5, u_alpha6, u_alpha7;',
    '  uniform float u_speed, u_intensity, u_scale, u_direction;',
    '  uniform float u_softness, u_distortion, u_complexity, u_shape, u_flicker;',
    '  uniform float u_vignette, u_vigOpacity, u_blur, u_highlight, u_shaderOpacity;',
    '  uniform float u_cellSize, u_gap, u_dotSize, u_dotSoftness, u_dotOpacity, u_hlScale, u_fillOpacity, u_edgeFade, u_fadeStr;',
    '  uniform float u_dotMode;',
    '  uniform int u_effect;',
    '  uniform int u_sweepEase;',
    '',
    '  // Reference card edge length (CSS px) at which the original preset cellSize',
    '  // gives the canonical cell count. Cell PIXEL size stays constant across card',
    '  // sizes by scaling gridSize proportionally to (currentCssDim / REF_DIM).',
    '  const float REF_DIM = 320.0;',
    '',
    '  /** Anisotropic cell count: returns the number of cells along x and y so that',
    '   *  each cell stays SQUARE in screen space regardless of the card\'s aspect',
    '   *  ratio. A 600x300 card gets twice as many cells horizontally as vertically;',
    '   *  cells stay the same physical size as on a 300x300 card. */',
    '  vec2 gridCounts(float baseCount) {',
    '    vec2 cssRes = u_resolution / max(u_dpr, 0.0001);',
    '    return max(vec2(2.0), floor(baseCount * cssRes / REF_DIM));',
    '  }',
    '',
    '  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }',
    '  vec2 mod289v2(vec2 x) { return x - floor(x * (1.0/289.0)) * 289.0; }',
    '  vec3 permute(vec3 x) { return mod289((x * 34.0 + 1.0) * x); }',
    '',
    '  float snoise(vec2 v) {',
    '    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);',
    '    vec2 i = floor(v + dot(v, C.yy));',
    '    vec2 x0 = v - i + dot(i, C.xx);',
    '    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);',
    '    vec4 x12 = x0.xyxy + C.xxzz;',
    '    x12.xy -= i1;',
    '    i = mod289v2(i);',
    '    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));',
    '    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);',
    '    m = m * m; m = m * m;',
    '    vec3 x_ = 2.0 * fract(p * C.www) - 1.0;',
    '    vec3 h = abs(x_) - 0.5;',
    '    vec3 ox = floor(x_ + 0.5);',
    '    vec3 a0 = x_ - ox;',
    '    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);',
    '    vec3 g;',
    '    g.x = a0.x * x0.x + h.x * x0.y;',
    '    g.yz = a0.yz * x12.xz + h.yz * x12.yw;',
    '    return 130.0 * dot(m, g);',
    '  }',
    '',
    '  float fbm(vec2 p, float oct) {',
    '    float val = 0.0, amp = 0.5;',
    '    int n = int(oct);',
    '    for (int i = 0; i < 4; i++) {',
    '      if (i >= n) break;',
    '      val += amp * snoise(p);',
    '      p *= 2.0;',
    '      amp *= 0.5;',
    '    }',
    '    return val;',
    '  }',
    '',
    '  float nfbm(vec2 p) { return fbm(p, 2.0 + u_complexity * 2.0); }',
    '',
    '  vec3 palette(float t) {',
    '    t = clamp(t, 0.0, 1.0);',
    '    t = t * t * (3.0 - 2.0 * t);',
    '    float k = 64.0;',
    '    float w1 = u_alpha1 * exp(-k * t * t);',
    '    float w2 = u_alpha2 * exp(-k * (t - 0.25) * (t - 0.25));',
    '    float w3 = u_alpha3 * exp(-k * (t - 0.5)  * (t - 0.5));',
    '    float w4 = u_alpha4 * exp(-k * (t - 0.75) * (t - 0.75));',
    '    float w5 = u_alpha5 * exp(-k * (t - 1.0)  * (t - 1.0));',
    '    float total = w1 + w2 + w3 + w4 + w5 + 0.0001;',
    '    return (u_color1*w1 + u_color2*w2 + u_color3*w3 + u_color4*w4 + u_color5*w5) / total;',
    '  }',
    '',
    '  vec3 softBlend(float a, float b, float c) {',
    '    a = clamp(a, 0.0, 1.0); a *= a;',
    '    b = clamp(b, 0.0, 1.0); b *= b;',
    '    c = clamp(c, 0.0, 1.0); c *= c;',
    '    float d = clamp(a * 0.7 + c * 0.3, 0.0, 1.0); d *= d;',
    '    float e = clamp(b * 0.5 + c * 0.5, 0.0, 1.0); e *= e;',
    '    a *= u_alpha1; b *= u_alpha2; c *= u_alpha3; d *= u_alpha4; e *= u_alpha5;',
    '    float total = a + b + c + d + e;',
    '    float floorW = max(0.001 - total, 0.0);',
    '    vec3 fallback = (u_color1 + u_color2 + u_color3 + u_color4 + u_color5) * 0.2;',
    '    return (u_color1 * a + u_color2 * b + u_color3 * c + u_color4 * d + u_color5 * e + fallback * floorW) / (total + floorW);',
    '  }',
    '',
    '  vec2 warp(vec2 p, float t) {',
    '    float str = u_distortion * 2.0;',
    '    return vec2(',
    '      nfbm(p + vec2(t * 0.1, 0.0)),',
    '      nfbm(p + vec2(0.0, t * 0.12) + 5.0)',
    '    ) * str;',
    '  }',
    '',
    '  float sweepEase(float x) {',
    '    if (u_sweepEase == 1) return x * x * (3.0 - 2.0 * x);',
    '    if (u_sweepEase == 2) {',
    '      float p = 1.0 - x;',
    '      return 1.0 - p * p * p;',
    '    }',
    '    if (u_sweepEase == 3) {',
    '      return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) * 0.5;',
    '    }',
    '    if (u_sweepEase == 4) return 1.0 - pow(2.0, -10.0 * x) * (1.0 - x);',
    '    return x;',
    '  }',
    '',
    '  float blob(vec2 p, vec2 center, float radius) {',
    '    float r = radius * (0.5 + u_shape * 0.8);',
    '    float soft = 0.05 + u_softness * 0.4;',
    '    return smoothstep(r + soft, r - soft * 0.5, length(p - center));',
    '  }',
    '',
    '  vec3 computeEffect(vec2 uv, float aspect, float t, float dist, float soft, float cpx, float shp) {',
    '    vec2 p = (uv - 0.5) * u_scale;',
    '    p.x *= aspect;',
    '    p += vec2(cos(u_direction), sin(u_direction)) * t * 0.15;',
    '    vec3 col = vec3(0.0);',
    '',
    '    if (u_effect == 0) {',
    '      float val = sin(p.x * 3.0 + t) * 0.5 + 0.5;',
    '      val += sin(p.y * 2.0 + t * 0.7) * 0.3;',
    '      val += sin((p.x + p.y) * (1.0 + cpx * 3.0) - t * 0.5) * 0.2;',
    '      vec2 w = warp(p, t);',
    '      val += (w.x + w.y) * 0.15;',
    '      col = palette(clamp(val * u_intensity, 0.0, 1.0));',
    '',
    '    } else if (u_effect == 1) {',
    '      float freq = 3.0 + cpx * 8.0;',
    '      float val = 0.0;',
    '      val += sin(p.x * freq + t);',
    '      val += sin(p.y * freq + t * 1.3);',
    '      val += sin((p.x + p.y) * freq * 0.7 + t * 0.7);',
    '      val += sin(length(p) * freq * 0.8 - t * 1.5);',
    '      vec2 w = warp(p, t);',
    '      val += (w.x + w.y) * dist;',
    '      val = val * 0.2 * u_intensity + 0.5;',
    '      col = palette(clamp(val, 0.0, 1.0));',
    '',
    '    } else if (u_effect == 2) {',
    '      vec2 q = vec2(nfbm(p + t * 0.3), nfbm(p + vec2(5.2, 1.3) + t * 0.2));',
    '      float val = nfbm(p + q * (1.0 + dist * 3.0) + t * 0.1);',
    '      val = val * u_intensity * 0.5 + 0.5;',
    '      col = palette(clamp(val, 0.0, 1.0));',
    '',
    '    } else if (u_effect == 3) {',
    '      float d = length(p);',
    '      float val = sin(d * (3.0 + cpx * 6.0) - t * 2.0) * 0.5 + 0.5;',
    '      val *= exp(-d * (0.3 + shp * 1.0));',
    '      val += sin(atan(p.y, p.x) * (1.5 + cpx * 2.0) + t) * 0.15;',
    '      col = palette(clamp(val * u_intensity, 0.0, 1.0));',
    '',
    '    } else if (u_effect == 4) {',
    '      vec2 q = vec2(nfbm(p * (0.5 + shp * 0.6) + vec2(t * 0.12, t * 0.08)), nfbm(p * (0.5 + shp * 0.6) + vec2(t * 0.09, -t * 0.11)));',
    '      vec2 r = vec2(nfbm(p + q * (1.0 + dist * 2.0) + vec2(1.7, 9.2) + t * 0.06), nfbm(p + q * (1.0 + dist * 2.0) + vec2(8.3, 2.8) - t * 0.08));',
    '      float val = nfbm(p + r * 2.0);',
    '      float lo = -0.3 - soft * 0.5;',
    '      float hi = 0.5 + soft * 0.5;',
    '      val = smoothstep(lo, hi, val * u_intensity);',
    '      col = palette(val);',
    '',
    '    } else if (u_effect == 5) {',
    '      float n1 = nfbm(vec2(p.x * 0.5 + t * 0.15, p.y * (1.0 + cpx * 1.5)));',
    '      float n2 = nfbm(vec2(p.x * 0.3 - t * 0.1, p.y * (0.8 + cpx * 1.0) + 3.0));',
    '      float band = sin(p.y * 3.0 + n1 * (1.0 + dist * 2.0) + t * 0.3) * 0.5 + 0.5;',
    '      float shimmer = sin(p.y * 4.0 + n2 * 1.5 - t * 0.2) * 0.5 + 0.5;',
    '      float w1 = band * (0.5 + 0.5 * sin(p.x * 1.5 + t * 0.2 + n1));',
    '      float w2 = shimmer * (0.5 + 0.5 * cos(p.x * 1.0 - t * 0.15 + n2));',
    '      float w3 = nfbm(p * 0.5 + t * 0.05) * 0.5 + 0.5;',
    '      col = softBlend(w1 * u_intensity, w2 * u_intensity, w3 * 0.6 * u_intensity);',
    '',
    '    } else if (u_effect == 6) {',
    '      vec2 wp = warp(p * 1.2, t);',
    '      float blobR = 0.15 + shp * 0.2;',
    '      float b1 = blob(p, vec2(sin(t * 0.3) * 0.3, cos(t * 0.2) * 0.4) + wp * 0.2, blobR);',
    '      float b2 = blob(p, vec2(cos(t * 0.25) * 0.4, sin(t * 0.35) * 0.3 - 0.2) + wp * 0.15, blobR * 1.2);',
    '      float b3 = blob(p, vec2(-sin(t * 0.2) * 0.3, -cos(t * 0.3) * 0.35) + wp * 0.18, blobR);',
    '      float bg = nfbm(p * 0.5 + t * 0.05) * 0.3 + 0.15;',
    '      col = softBlend((b1 + bg * 0.5) * u_intensity, (b2 + bg * 0.3) * u_intensity, (b3 + bg * 0.4) * u_intensity);',
    '',
    '    } else if (u_effect == 7) {',
    '      float sz = 0.4 + shp * 0.6;',
    '      float sigma = sz * sz * 2.0;',
    '      vec2 a1 = vec2(-0.45 + sin(t * 0.07) * 0.06, 0.45 + cos(t * 0.09) * 0.05);',
    '      vec2 a2 = vec2(0.45 + cos(t * 0.08) * 0.06, 0.45 + sin(t * 0.06) * 0.05);',
    '      vec2 a3 = vec2(0.0 + sin(t * 0.05) * 0.1, 0.0 + cos(t * 0.07) * 0.1);',
    '      vec2 a4 = vec2(-0.4 + cos(t * 0.06) * 0.07, -0.3 + sin(t * 0.08) * 0.06);',
    '      vec2 a5 = vec2(0.4 + sin(t * 0.07) * 0.06, -0.4 + cos(t * 0.05) * 0.06);',
    '      float g1 = exp(-dot(p - a1, p - a1) / sigma);',
    '      float g2 = exp(-dot(p - a2, p - a2) / sigma);',
    '      float g3 = exp(-dot(p - a3, p - a3) / sigma);',
    '      float g4 = exp(-dot(p - a4, p - a4) / sigma);',
    '      float g5 = exp(-dot(p - a5, p - a5) / sigma);',
    '      float nudge = dist > 0.01 ? snoise(p * (0.5 + cpx) + t * 0.04) * dist * 0.08 : 0.0;',
    '      float w1 = (g1 + g4 + nudge) * u_intensity;',
    '      float w2 = (g2 + g5 + nudge) * u_intensity;',
    '      float w3 = (g3 + nudge) * u_intensity;',
    '      col = softBlend(w1, w2, w3);',
    '',
    '    } else if (u_effect == 8) {',
    '      vec2 w1 = vec2(nfbm(p * (0.7 + cpx * 0.5) + t * 0.1), nfbm(p * (0.7 + cpx * 0.5) + vec2(3.3, 7.7) + t * 0.08));',
    '      vec2 w2 = vec2(nfbm(p * 0.6 + w1 * (1.0 + dist) + t * 0.06), nfbm(p * 0.6 + w1 * (1.0 + dist) + vec2(1.7, 4.2) - t * 0.07));',
    '      float f1 = nfbm(p + w2 * 1.5);',
    '      float f2 = nfbm(p + w2 * 1.5 + vec2(4.1, 2.3));',
    '      float f3 = nfbm(p + w2 * 1.5 + vec2(7.5, 6.1));',
    '      col = softBlend((f1 * 0.5 + 0.5) * u_intensity, (f2 * 0.5 + 0.5) * u_intensity, (f3 * 0.5 + 0.5) * u_intensity);',
    '',
    '    } else if (u_effect == 9) {',
    '      vec2 sw = vec2(sin(p.y * 2.0 + t * 0.3) * 0.15 + snoise(p * 1.5 + t * 0.15) * dist * 0.3, cos(p.x * 1.8 + t * 0.25) * 0.15 + snoise(p * 1.5 + vec2(5.0, 0.0) + t * 0.12) * dist * 0.3);',
    '      vec2 wp = p + sw;',
    '      float caustic = (snoise(wp * (1.5 + cpx * 2.0) + t * 0.2) * 0.5 + 0.5) + (snoise(wp * (2.0 + cpx * 2.0) - t * 0.15) * 0.5 + 0.5) * 0.5;',
    '      caustic = caustic / 1.5;',
    '      float depth = nfbm(vec2(p.x * 0.3, p.y * 0.8) + t * 0.05) * 0.5 + 0.5;',
    '      col = softBlend(depth * u_intensity, (1.0 - depth) * u_intensity, caustic * u_intensity);',
    '',
    '    } else if (u_effect == 10) {',
    '      float angle = 0.6 + shp * 1.2;',
    '      float ca = cos(angle), sa = sin(angle);',
    '      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);',
    '      float n1 = nfbm(rp * 0.8 + t * 0.12) * (1.0 + dist * 2.0);',
    '      float n2 = nfbm(rp * 0.6 + vec2(3.0, 0.0) + t * 0.1) * (1.0 + dist * 1.5);',
    '      float wave = sin(rp.x * (2.0 + cpx * 2.0) + n1 + t * 0.3);',
    '      float wave2 = sin(rp.x * (1.5 + cpx * 1.5) + n2 - t * 0.2);',
    '      float ribbon1 = exp(-2.0 * (rp.y - wave * 0.35) * (rp.y - wave * 0.35)) * u_intensity;',
    '      float ribbon2 = exp(-2.0 * (rp.y - 0.15 - wave2 * 0.3) * (rp.y - 0.15 - wave2 * 0.3)) * u_intensity;',
    '      float bg = nfbm(p * 0.4 + t * 0.03) * 0.5 + 0.5;',
    '      col = softBlend(ribbon1, ribbon2, bg * 0.5 * u_intensity);',
    '',
    '    } else if (u_effect == 11) {',
    '      vec2 q = vec2(nfbm(p * 0.5 + vec2(t * 0.05, 0.0)), nfbm(p * 0.5 + vec2(0.0, t * 0.07)));',
    '      vec2 r = vec2(nfbm(p * 0.6 + q * (1.0 + dist * 1.5) + vec2(1.7, 9.2) + t * 0.03), nfbm(p * 0.6 + q * (1.0 + dist * 1.5) + vec2(8.3, 2.8) + t * 0.04));',
    '      float f = nfbm(p + r * 1.5);',
    '      float f2 = nfbm(p * 0.7 + r + vec2(3.0, 7.0));',
    '      col = softBlend((f * 0.5 + 0.5) * u_intensity, (f2 * 0.5 + 0.5) * u_intensity, (nfbm(p * 0.4 - t * 0.02) * 0.5 + 0.5) * u_intensity);',
    '',
    '    } else if (u_effect == 12) {',
    '      vec2 w = warp(p * 0.5, t * 0.7);',
    '      float fold1 = sin(p.x * (1.5 + cpx * 2.0) + w.x * 1.5 + t * 0.2) * 0.5 + 0.5;',
    '      float fold2 = sin(p.y * (1.2 + cpx * 1.5) + w.y * 1.5 - t * 0.15) * 0.5 + 0.5;',
    '      float fold3 = sin((p.x - p.y) * (0.8 + cpx * 0.8) + (w.x + w.y) + t * 0.1) * 0.5 + 0.5;',
    '      col = softBlend(fold1 * u_intensity, fold2 * u_intensity, fold3 * 0.7 * u_intensity);',
    '',
    '    } else if (u_effect == 13) {',
    '      float spread = 0.25 + shp * 0.35;',
    '      vec2 w = warp(p, t * 0.5);',
    '      vec2 c1 = vec2(sin(t * 0.08) * spread, cos(t * 0.11) * spread) + w * 0.15;',
    '      vec2 c2 = vec2(cos(t * 0.09) * spread * 1.3, sin(t * 0.07) * spread) + w * 0.12;',
    '      vec2 c3 = vec2(-sin(t * 0.1) * spread, -cos(t * 0.08) * spread * 1.2) + w * 0.1;',
    '      float falloff = 0.3 + soft * 0.7;',
    '      float d1 = 1.0 - smoothstep(0.0, falloff, length(p - c1 + w * dist * 0.3));',
    '      float d2 = 1.0 - smoothstep(0.0, falloff, length(p - c2 + w * dist * 0.25));',
    '      float d3 = 1.0 - smoothstep(0.0, falloff, length(p - c3 + w * dist * 0.2));',
    '      float detail = nfbm(p * 2.0 + t * 0.05) * cpx * 0.3;',
    '      col = softBlend((d1 + detail) * u_intensity, (d2 + detail) * u_intensity, (d3 + detail) * u_intensity);',
    '',
    '    } else if (u_effect == 14) {',
    '      vec2 w = warp(p * 0.6, t * 0.6);',
    '      float angle = atan(p.y + w.y * dist, p.x + w.x * dist);',
    '      float radius = length(p);',
    '      float field1 = sin(angle * (2.0 + cpx * 4.0) + radius * (3.0 + cpx * 3.0) + t * 0.4 + nfbm(p + t * 0.1) * dist * 2.0) * 0.5 + 0.5;',
    '      float field2 = sin(angle * (1.5 + cpx * 2.5) - radius * 2.0 - t * 0.3 + nfbm(p * 0.6 + t * 0.08) * dist * 1.5) * 0.5 + 0.5;',
    '      float bg = nfbm(p * 0.3 + t * 0.03) * 0.5 + 0.5;',
    '      col = softBlend(field1 * u_intensity, field2 * u_intensity, bg * 0.5 * u_intensity);',
    '',
    '    } else if (u_effect == 15) {',
    '      vec2 drift = vec2(t * 0.06, t * 0.03);',
    '      float c1 = nfbm((p + drift) * (0.4 + cpx * 0.5)) * 0.5 + 0.5;',
    '      float c2 = nfbm((p + drift + vec2(3.7, 1.2)) * (0.35 + cpx * 0.4)) * 0.5 + 0.5;',
    '      float c3 = nfbm((p + drift + vec2(7.1, 4.5)) * (0.3 + cpx * 0.35)) * 0.5 + 0.5;',
    '      vec2 w = warp(p * 0.2, t * 0.4);',
    '      c1 += w.x * dist * 0.3;',
    '      c2 += w.y * dist * 0.25;',
    '      col = softBlend(c1 * u_intensity, c2 * u_intensity, c3 * u_intensity);',
    '',
    '    } else if (u_effect == 16) {',
    '      vec2 w = warp(vec2(p.x * 0.3, p.y * 0.6), t * 0.5);',
    '      float c1 = sin(p.x * (1.5 + cpx * 2.0) + w.x * (1.0 + dist * 2.0) + t * 0.15) * 0.5 + 0.5;',
    '      float c2 = sin(p.x * (1.0 + cpx * 1.5) + w.y * (1.0 + dist * 1.5) - t * 0.12 + 2.0) * 0.5 + 0.5;',
    '      float c3 = sin(p.x * (0.8 + cpx * 1.0) + (w.x + w.y) * 0.5 * (1.0 + dist) + t * 0.08 + 4.0) * 0.5 + 0.5;',
    '      float fade = nfbm(vec2(p.x * 0.3, p.y * 0.5) + t * 0.03) * 0.5 + 0.5;',
    '      col = softBlend(c1 * fade * u_intensity, c2 * fade * u_intensity, c3 * (1.0 - fade * 0.4) * u_intensity * 0.7);',
    '',
    '    } else if (u_effect == 17) {',
    '      vec2 w = warp(p * 0.8, t * 0.6);',
    '      vec2 w2 = warp(p * 0.5 + w * 0.4, t * 0.4);',
    '      float r1 = (snoise((p + w * dist * 0.5) * (1.5 + cpx * 2.0) + t * 0.1) * 0.5 + 0.5) * u_intensity;',
    '      float r2 = (snoise((p + w2 * dist * 0.4) * (1.2 + cpx * 1.5) + t * 0.08 + 3.0) * 0.5 + 0.5) * u_intensity;',
    '      float r3 = (snoise((p + (w + w2) * dist * 0.3) * (0.8 + cpx * 1.0) - t * 0.06 + 7.0) * 0.5 + 0.5) * u_intensity;',
    '      col = softBlend(r1, r2, r3);',
    '',
    '    } else if (u_effect == 18) {',
    '      vec2 w = warp(p * 0.5, t * 0.5);',
    '      float blobSize = 0.2 + shp * 0.3;',
    '      float total1 = 0.0, total2 = 0.0;',
    '      for (int i = 0; i < 5; i++) {',
    '        float fi = float(i);',
    '        vec2 c1 = vec2(sin(t * 0.1 + fi * 2.1) * 0.4, cos(t * 0.13 + fi * 1.7) * 0.35) + w * dist * 0.15;',
    '        vec2 c2 = vec2(cos(t * 0.12 + fi * 1.9) * 0.35, sin(t * 0.09 + fi * 2.3) * 0.4) + w * dist * 0.12;',
    '        total1 += blobSize * blobSize / (dot(p - c1, p - c1) + 0.02);',
    '        total2 += blobSize * blobSize / (dot(p - c2, p - c2) + 0.02);',
    '      }',
    '      total1 = clamp(total1 * 0.25, 0.0, 1.0);',
    '      total2 = clamp(total2 * 0.25, 0.0, 1.0);',
    '      float total3 = nfbm(p + w * dist * 0.3 + t * 0.05) * 0.5 + 0.5;',
    '      col = softBlend(total1 * u_intensity, total2 * u_intensity, total3 * 0.7 * u_intensity);',
    '',
    '    } else if (u_effect == 19) {',
    '      vec2 w = warp(p * 0.4, t * 0.4);',
    '      float angle = atan(p.y, p.x);',
    '      float radius = length(p);',
    '      float s1 = sin(angle * (1.5 + cpx * 2.0) + radius * (3.0 + cpx * 3.0) + t * 0.3 + w.x * dist * 1.5) * 0.5 + 0.5;',
    '      float s2 = sin(angle * (1.2 + cpx * 1.5) - radius * (2.5 + cpx * 2.5) - t * 0.25 + w.y * dist * 1.5 + 1.5) * 0.5 + 0.5;',
    '      float s3 = sin((angle + 3.14) * (0.8 + cpx) + radius * (2.0 + cpx * 2.0) + t * 0.15 + (w.x + w.y) * dist) * 0.5 + 0.5;',
    '      float fade = exp(-radius * (0.5 - shp * 0.3));',
    '      col = softBlend(s1 * fade * u_intensity, s2 * fade * u_intensity, s3 * fade * 0.7 * u_intensity);',
    '',
    '    } else if (u_effect == 20) {',
    '      vec2 w = warp(p * 0.5, t * 0.4);',
    '      vec2 wp = p + w * (0.4 + dist * 0.6);',
    '      float scale = 0.6 + cpx * 0.8;',
    '      float h  = nfbm(wp * scale + t * 0.08);',
    '      float eps = 0.06;',
    '      float hx = nfbm((wp + vec2(eps, 0.0)) * scale + t * 0.08) - h;',
    '      float hy = nfbm((wp + vec2(0.0, eps)) * scale + t * 0.08) - h;',
    '      vec3 n = normalize(vec3(-hx * 6.0, -hy * 6.0, 1.0));',
    '      vec3 lightDir = normalize(vec3(0.55, 0.65, 0.8));',
    '      float light = max(dot(n, lightDir), 0.0);',
    '      float spec = pow(light, 6.0 + shp * 26.0);',
    '      float diffuse = light * 0.6 + 0.35;',
    '      float fres = pow(1.0 - max(n.z, 0.0), 2.0);',
    '      float w1 = (diffuse + spec * 0.5) * u_intensity;',
    '      float w2 = (h * 0.5 + 0.5 + spec * 0.3 + fres * 0.3) * u_intensity;',
    '      float w3 = (spec * 1.4 + fres * 0.5) * u_intensity;',
    '      col = softBlend(w1, w2, w3);',
    '',
    '    } else if (u_effect == 21) {',
    '      vec2 w = warp(p * 0.4, t * 0.3);',
    '      float angle = 0.2 + shp * 1.3;',
    '      float ca = cos(angle), sa = sin(angle);',
    '      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);',
    '      float band = sin(rp.y * (3.0 + cpx * 5.0) + w.x * (1.0 + dist * 2.5) + t * 0.35);',
    '      float ridge = 1.0 - abs(band);',
    '      ridge = pow(ridge, 5.0 + shp * 10.0);',
    '      float band2 = sin(rp.y * (2.0 + cpx * 3.0) + w.y * (0.8 + dist * 2.0) - t * 0.22 + 1.4);',
    '      float ridge2 = 1.0 - abs(band2);',
    '      ridge2 = pow(ridge2, 3.0 + shp * 8.0);',
    '      float bg = nfbm(p * 0.45 + t * 0.05) * 0.5 + 0.5;',
    '      float w1 = (ridge * 1.4 + bg * 0.25) * u_intensity;',
    '      float w2 = (ridge2 * 1.0 + bg * 0.45) * u_intensity;',
    '      float w3 = (ridge * 0.5 + ridge2 * 0.5) * u_intensity * 0.8;',
    '      col = softBlend(w1, w2, w3);',
    '',
    '    } else if (u_effect == 22) {',
    '      vec2 w  = warp(p * 0.7, t * 0.5);',
    '      vec2 w2 = warp(p * 0.4 + w * 0.3, t * 0.3);',
    '      vec2 wp = p + w * (0.4 + dist * 0.6);',
    '      float n1 = snoise(wp * (1.4 + cpx * 1.6) + t * 0.14);',
    '      float n2 = snoise((wp + w2 * dist * 0.4) * (2.0 + cpx * 2.0) + vec2(3.0, 7.0) - t * 0.1);',
    '      float ridge1 = 1.0 - abs(n1);',
    '      ridge1 = pow(ridge1, 5.0 + shp * 12.0);',
    '      float ridge2 = 1.0 - abs(n2);',
    '      ridge2 = pow(ridge2, 4.0 + shp * 10.0);',
    '      float base = (n1 + n2) * 0.25 + 0.5;',
    '      float w1 = (base * 0.6 + ridge1 * 1.2) * u_intensity;',
    '      float w2c = ((1.0 - base) * 0.6 + ridge2 * 1.0) * u_intensity;',
    '      float w3 = (ridge1 * 0.8 + ridge2 * 0.6) * u_intensity;',
    '      col = softBlend(w1, w2c, w3);',
    '',
    '    } else if (u_effect == 23) {',
    '      float angle = 0.1 + shp * 1.4;',
    '      float ca = cos(angle), sa = sin(angle);',
    '      vec2 rp = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);',
    '      vec2 stretch = vec2(rp.x * (5.0 + cpx * 4.0), rp.y * (0.35 + cpx * 0.3));',
    '      vec2 sw = warp(stretch * 0.3, t * 0.3) * dist;',
    '      float n1 = snoise(stretch + sw + t * 0.08);',
    '      float n2 = snoise(stretch * 1.4 + vec2(2.0, 5.0) + sw - t * 0.06);',
    '      float streak = 1.0 - abs(n1);',
    '      streak = pow(streak, 6.0 + shp * 12.0);',
    '      float streak2 = 1.0 - abs(n2);',
    '      streak2 = pow(streak2, 4.0 + shp * 8.0);',
    '      float bg = nfbm(p * 0.4 + t * 0.04) * 0.4 + 0.4;',
    '      float w1 = (streak * 1.4 + bg * 0.3) * u_intensity;',
    '      float w2 = (streak2 * 0.9 + bg * 0.5) * u_intensity;',
    '      float w3 = (streak * 0.7 + streak2 * 0.4) * u_intensity * 0.8;',
    '      col = softBlend(w1, w2, w3);',
    '',
    '    } else if (u_effect == 24) {',
    '      vec2 w1 = warp(p * 0.55, t * 0.4);',
    '      vec2 w2 = warp(p * 0.7 + w1 * 0.4, t * 0.3);',
    '      vec2 wp = p + (w1 + w2) * (0.4 + dist * 0.7);',
    '',
    '      float scale = 0.65 + cpx * 0.7;',
    '      float n1 = nfbm(wp * scale + vec2(0.0, 0.0) + t * 0.10);',
    '      float n2 = nfbm(wp * scale + vec2(3.7, 5.2) - t * 0.07);',
    '      float n3 = nfbm(wp * scale + vec2(7.1, 2.3) + t * 0.06);',
    '      float n4 = nfbm(wp * scale + vec2(1.8, 8.4) - t * 0.08);',
    '      float n5 = nfbm(wp * scale + vec2(4.9, 1.1) + t * 0.05);',
    '      float n6 = nfbm(wp * scale + vec2(6.3, 7.8) - t * 0.09);',
    '      float n7 = nfbm(wp * scale + vec2(2.4, 4.6) + t * 0.04);',
    '',
    '      float pw = 2.5 + shp * 5.0;',
    '      n1 = pow(clamp(n1, 0.0, 1.0), pw);',
    '      n2 = pow(clamp(n2, 0.0, 1.0), pw);',
    '      n3 = pow(clamp(n3, 0.0, 1.0), pw);',
    '      n4 = pow(clamp(n4, 0.0, 1.0), pw);',
    '      n5 = pow(clamp(n5, 0.0, 1.0), pw);',
    '      n6 = pow(clamp(n6, 0.0, 1.0), pw);',
    '      n7 = pow(clamp(n7, 0.0, 1.0), pw);',
    '',
    '      float intens = 0.5 + u_intensity * 0.9;',
    '      float a1 = n1 * u_alpha1 * intens;',
    '      float a2 = n2 * u_alpha2 * intens;',
    '      float a3 = n3 * u_alpha3 * intens;',
    '      float a4 = n4 * u_alpha4 * intens;',
    '      float a5 = n5 * u_alpha5 * intens;',
    '      float a6 = n6 * u_alpha6 * intens;',
    '      float a7 = n7 * u_alpha7 * intens;',
    '      float total = a1 + a2 + a3 + a4 + a5 + a6 + a7 + 0.001;',
    '      col = (u_color1 * a1 + u_color2 * a2 + u_color3 * a3 + u_color4 * a4',
    '           + u_color5 * a5 + u_color6 * a6 + u_color7 * a7) / total;',
    '',
    '    } else if (u_effect == 25) {',
    '      float d = (uv.x + (1.0 - uv.y)) * 0.5;',
    '      float w = 0.9 / max(u_scale, 0.25);',
    '      float cyc = t * 0.08;',
    '      float pA = mix(-w, 1.0 + w, sweepEase(fract(cyc)));',
    '      float pB = mix(-w, 1.0 + w, sweepEase(fract(cyc + 0.5)));',
    '      float band = max(',
    '        clamp(1.0 - abs(d - pA) / w, 0.0, 1.0),',
    '        clamp(1.0 - abs(d - pB) / w, 0.0, 1.0)',
    '      );',
    '      float v = band * u_intensity;',
    '',
    '      vec2 ggs = gridCounts(6.0 + u_cellSize * 74.0);',
    '      if (u_dotMode > 1.5) {',
    '        ggs = max(vec2(2.0), floor(ggs * (1.0 - u_gap * 0.8)));',
    '      }',
    '      vec2 cell = floor(uv * ggs);',
    '      float clk = t * 1.6;',
    '      // Wrap the stepped clock to keep sin() arguments small. u_time grows',
    '      // unbounded over a session; on mediump-float GPUs (older Android, some',
    '      // iOS) large hash inputs lose precision and the flicker bands/freezes.',
    '      // mod(x, 1024) keeps the crossfade continuous across the wrap',
    '      // (step 1023 fades into step 0, whose hash is the next s0).',
    '      float step0 = mod(floor(clk), 1024.0);',
    '      float step1 = mod(step0 + 1.0, 1024.0);',
    '      float fz = smoothstep(0.0, 1.0, fract(clk));',
    '      float cellSeed = dot(cell, vec2(127.1, 311.7));',
    '      float r1 = fract(sin(cellSeed + step0 * 17.23) * 43758.5453);',
    '      float r2 = fract(sin(cellSeed + step1 * 17.23) * 43758.5453);',
    '      float rnd = mix(r1, r2, fz);',
    '      v += (rnd - 0.5) * u_flicker * 0.9 * (0.15 + band * 0.85);',
    '',
    '      col = palette(clamp(v, 0.0, 1.0));',
    '    }',
    '',
    '    return col;',
    '  }',
    '',
    '  void main() {',
    '    vec2 uv = gl_FragCoord.xy / u_resolution;',
    '    float aspect = u_resolution.x / u_resolution.y;',
    '    float t = u_time * u_speed;',
    '    float dist = u_distortion;',
    '    float soft = u_softness;',
    '    float cpx = u_complexity;',
    '    float shp = u_shape;',
    '',
    '    vec2 sampleUV = uv;',
    '    if (u_dotMode > 0.5) {',
    '      vec2 gs = gridCounts(6.0 + u_cellSize * 74.0);',
    '      if (u_dotMode > 1.5) {',
    '        gs = max(vec2(2.0), floor(gs * (1.0 - u_gap * 0.8)));',
    '      }',
    '      sampleUV = (floor(uv * gs) + vec2(0.5)) / gs;',
    '    }',
    '',
    '    vec3 col;',
    '    if (u_blur < 0.01) {',
    '      col = computeEffect(sampleUV, aspect, t, dist, soft, cpx, shp);',
    '    } else {',
    '      float r = u_blur * 0.02;',
    '      col  = computeEffect(sampleUV, aspect, t, dist, soft, cpx, shp) * 0.4;',
    '      col += computeEffect(sampleUV + vec2( r,  0.0), aspect, t, dist, soft, cpx, shp) * 0.15;',
    '      col += computeEffect(sampleUV + vec2(-r,  0.0), aspect, t, dist, soft, cpx, shp) * 0.15;',
    '      col += computeEffect(sampleUV + vec2( 0.0,  r), aspect, t, dist, soft, cpx, shp) * 0.15;',
    '      col += computeEffect(sampleUV + vec2( 0.0, -r), aspect, t, dist, soft, cpx, shp) * 0.15;',
    '    }',
    '',
    '    vec3 baseCol = col;',
    '    if (u_dotMode < 0.5) {',
    '      col = pow(col, vec3(1.3));',
    '    }',
    '',
    '    // CSS-pixel distance to the nearest edge - keeps the vignette / edge-fade',
    '    // bands a consistent physical width on every side of any aspect ratio.',
    '    vec2 cssRes = u_resolution / max(u_dpr, 0.0001);',
    '    vec2 cssCoord = uv * cssRes;',
    '    float edgeDistPx = min(',
    '      min(cssCoord.x, cssRes.x - cssCoord.x),',
    '      min(cssCoord.y, cssRes.y - cssCoord.y)',
    '    );',
    '    float vigRangePx = 40.0 * (1.0 + u_vignette * 3.0);',
    '    float vig = (edgeDistPx * edgeDistPx) / (vigRangePx * vigRangePx);',
    '    vig = smoothstep(0.0, 1.0, vig);',
    '    col *= mix(1.0, vig, u_vignette * u_vigOpacity);',
    '',
    '    float colorAlpha = (u_alpha1 + u_alpha2 + u_alpha3 + u_alpha4 + u_alpha5) / 5.0;',
    '    if (colorAlpha < 0.999) {',
    '      vec3 c1d = col - u_color1, c2d = col - u_color2, c3d = col - u_color3, c4d = col - u_color4, c5d = col - u_color5;',
    '      float prox1 = exp(-8.0 * dot(c1d, c1d));',
    '      float prox2 = exp(-8.0 * dot(c2d, c2d));',
    '      float prox3 = exp(-8.0 * dot(c3d, c3d));',
    '      float prox4 = exp(-8.0 * dot(c4d, c4d));',
    '      float prox5 = exp(-8.0 * dot(c5d, c5d));',
    '      float pTotal = prox1 + prox2 + prox3 + prox4 + prox5 + 0.0001;',
    '      colorAlpha = (prox1*u_alpha1 + prox2*u_alpha2 + prox3*u_alpha3 + prox4*u_alpha4 + prox5*u_alpha5) / pTotal;',
    '    }',
    '    float alpha = colorAlpha;',
    '',
    '    if (u_dotMode > 0.5) {',
    '      vec2 gridSize = gridCounts(6.0 + u_cellSize * 74.0);',
    '      if (u_dotMode > 1.5) {',
    '        gridSize = max(vec2(2.0), floor(gridSize * (1.0 - u_gap * 0.8)));',
    '      }',
    '      // cellLocal is in [0,1] within each cell. Because gridSize was chosen so',
    '      // that cell PIXEL size is square, distance / mask math here works in',
    '      // screen-square units even though we\'re operating in normalised cell uv.',
    '      vec2 cellLocal = fract(uv * gridSize);',
    '',
    '      float hlFactor = 0.0;',
    '      if (u_highlight > 0.01 || u_hlScale > 0.01) {',
    '        vec2 cellCenter = (floor(uv * gridSize) + vec2(0.5)) / gridSize;',
    '        vec2 cp2 = (cellCenter - 0.5) * u_scale;',
    '        cp2.x *= aspect;',
    '        float lw = sin(cp2.x * 3.0 + t * 1.5) * 0.5 + 0.5;',
    '        lw *= sin(cp2.y * 2.5 - t * 1.1) * 0.5 + 0.5;',
    '        lw += (snoise(cp2 * 2.0 + t * 0.6) * 0.5 + 0.5) * 0.3;',
    '        hlFactor = clamp(lw, 0.0, 1.0);',
    '        hlFactor *= hlFactor;',
    '      }',
    '',
    '      float scaleBoost = 1.0 + smoothstep(0.2, 0.8, hlFactor) * u_hlScale * 1.2;',
    '',
    '      float mask = 1.0;',
    '      if (u_dotMode < 1.5) {',
    '        float gapW = u_gap * 0.35 / scaleBoost;',
    '        if (gapW > 0.003) {',
    '          mask = step(gapW, cellLocal.x) * step(gapW, 1.0 - cellLocal.x)',
    '               * step(gapW, cellLocal.y) * step(gapW, 1.0 - cellLocal.y);',
    '        }',
    '      } else {',
    '        // Render the circular dot mask in screen-pixel space rather than',
    '        // cell-local UV. We map the cell-local offset to actual pixels',
    '        // (cellPx = u_resolution / gridSize), then apply a 1-pixel AA',
    '        // floor to the smoothstep edge so the dot rim is crisp and',
    '        // properly anti-aliased even at u_dotSoftness near 0. The user',
    '        // softness slider still scales linearly on top of the floor.',
    '        // No fwidth() / GL_OES_standard_derivatives needed - dPx is',
    '        // already in pixel units, so a fixed 1-px edge IS pixel-perfect.',
    '        // gridCounts() already keeps cells square in screen space, so',
    '        // pxOffset traces true circles (not ellipses) on any aspect.',
    '        vec2 cellPx = u_resolution / gridSize;',
    '        vec2 pxOffset = (cellLocal - 0.5) * cellPx;',
    '        float dPx = length(pxOffset);',
    '        float minCellPx = min(cellPx.x, cellPx.y);',
    '        float radiusPx = u_dotSize * 0.5 * minCellPx * scaleBoost;',
    '        // 0.5-px AA floor (1-px total smoothstep ramp) keeps the rim',
    '        // pixel-perfect at u_dotSoftness=0 while letting the user softness',
    '        // value dominate at the bundled preset defaults (e.g. softness=0.1',
    '        // on a ~28-px cell yields softPx=0.56 -> ~1.1-px ramp, matching',
    '        // the original cell-local behaviour). A larger floor (e.g. 1.0)',
    '        // would widen low-softness dots and visually lighten dot presets.',
    '        float aaPx = 0.5;',
    '        float softPx = u_dotSoftness * 0.2 * minCellPx;',
    '        float edgePx = max(aaPx, softPx);',
    '        mask = 1.0 - smoothstep(radiusPx - edgePx, radiusPx + edgePx, dPx);',
    '      }',
    '',
    '      if (u_highlight > 0.01) {',
    '        float hl = hlFactor * u_highlight;',
    '        col = col * (1.0 + hl * 2.5) + vec3(hl * hl * 0.3);',
    '      }',
    '',
    '      if (u_edgeFade > 0.5 && u_fadeStr > 0.005) {',
    '        float ef = smoothstep(0.0, u_edgeFade, edgeDistPx);',
    '        mask *= mix(1.0, ef, u_fadeStr);',
    '      }',
    '',
    '      float baseOpacity = (u_dotMode < 1.5) ? u_fillOpacity : 0.0;',
    '      alpha = colorAlpha * mix(baseOpacity, u_dotOpacity, mask);',
    '',
    '      float bgLum  = dot(u_cardBg, vec3(0.299, 0.587, 0.114));',
    '      float colLum = dot(baseCol, vec3(0.299, 0.587, 0.114));',
    '      alpha *= smoothstep(0.0, 0.33, abs(colLum - bgLum));',
    '    }',
    '',
    '    gl_FragColor = vec4(col, alpha * u_shaderOpacity);',
    '  }'
  ].join('\n');

  /** Names of every uniform sampled by the fragment shader (upstream list). */
  var UNIFORM_NAMES = [
    'u_resolution', 'u_dpr', 'u_time',
    'u_color1', 'u_color2', 'u_color3', 'u_color4', 'u_color5', 'u_color6', 'u_color7', 'u_cardBg',
    'u_alpha1', 'u_alpha2', 'u_alpha3', 'u_alpha4', 'u_alpha5', 'u_alpha6', 'u_alpha7',
    'u_speed', 'u_intensity', 'u_scale', 'u_direction',
    'u_softness', 'u_distortion', 'u_complexity', 'u_shape', 'u_flicker',
    'u_vignette', 'u_vigOpacity', 'u_blur', 'u_highlight', 'u_shaderOpacity',
    'u_cellSize', 'u_gap', 'u_dotSize', 'u_dotSoftness', 'u_dotOpacity', 'u_hlScale',
    'u_fillOpacity', 'u_edgeFade', 'u_fadeStr', 'u_dotMode', 'u_effect', 'u_sweepEase'
  ];

  /* ==========================================================================
   * Presets — ported from upstream `src/presets/*.ts` (values unchanged)
   * ========================================================================== */

  var PRESETS = {
    'pixels-organic': {
      name: 'pixels-organic',
      effect: 'Chromium Flow',
      effectIndex: 22,
      colors: ['#0f0f0f', '#4a4949', '#b9b9b9', '#0f0f0f', '#d8d8d8', '#0f0f0f', '#2f2f2f'],
      alphas: [1, 1, 1, 1, 1, 1, 1],
      cardBg: '#0f0f0f',
      dotMode: 1,
      pixelConfig: {
        cellSize: 0.22, gap: 0.14, dotSize: 0.8, dotSoftness: 0.1,
        dotOpacity: 0.68, hlScale: 0.8, fillOpacity: 0.44, edgeFade: 24, fadeStr: 1
      },
      direction: 0, speed: 0.3, intensity: 1, scale: 1, softness: 0.76,
      distortion: 0.3, flicker: 0, complexity: 0.2, shape: 0.52, blur: 1,
      highlight: 0.2, vignette: 0.26, vigOpacity: 1, shaderOpacity: 1, sweepEase: 0,
      reveal: {
        duration: 3, easing: 'easeOutCubic', maskShape: 'shaderColor4',
        softness: 0.5, blur: 0, pixDuration: 2.65, pixEasing: 'easeOutCubic'
      }
    },
    'pixels-mechanic': {
      name: 'pixels-mechanic',
      effect: 'Nebula',
      effectIndex: 11,
      colors: ['#949494', '#2d2d2d', '#333333', '#3a3a3a', '#0b0b0b', '#060606', '#2f2f2f'],
      alphas: [1, 1, 1, 1, 1, 1, 1],
      cardBg: '#0f0f0f',
      dotMode: 1,
      pixelConfig: {
        cellSize: 0.22, gap: 0.14, dotSize: 0.8, dotSoftness: 0.1,
        dotOpacity: 0.68, hlScale: 0.8, fillOpacity: 0.44, edgeFade: 24, fadeStr: 1
      },
      direction: 0, speed: 0.7, intensity: 1, scale: 1, softness: 0.76,
      distortion: 0.3, flicker: 0.5, complexity: 0.2, shape: 0.52, blur: 1,
      highlight: 0.2, vignette: 0.26, vigOpacity: 1, shaderOpacity: 1, sweepEase: 0,
      reveal: {
        duration: 3, easing: 'easeOutCubic', maskShape: 'shaderColor4',
        softness: 0.5, blur: 0, pixDuration: 2.65, pixEasing: 'easeOutCubic'
      }
    },
    'sweep-gradient': {
      name: 'sweep-gradient',
      effect: 'Gradient Sweep',
      effectIndex: 25,
      colors: ['#0f0f0f', '#0f0f0f', '#282828', '#3a3a3a', '#525252', '#0f0f0f', '#0f0f0f'],
      alphas: [1, 1, 1, 1, 1, 1, 1],
      cardBg: '#0f0f0f',
      dotMode: 1,
      pixelConfig: {
        cellSize: 0.22, gap: 0.14, dotSize: 0.8, dotSoftness: 0.1,
        dotOpacity: 0.68, hlScale: 0.8, fillOpacity: 0.44, edgeFade: 24, fadeStr: 1
      },
      direction: 0, speed: 2.65, intensity: 1, scale: 1, softness: 0.76,
      distortion: 0.3, flicker: 0.5, complexity: 0.2, shape: 0.52, blur: 1,
      highlight: 0.32, vignette: 0.26, vigOpacity: 1, shaderOpacity: 1, sweepEase: 1,
      reveal: {
        duration: 3, easing: 'easeOutCubic', maskShape: 'gradientSweep',
        softness: 0.5, blur: 0, pixDuration: 2.65, pixEasing: 'easeOutCubic'
      }
    }
  };

  /* ==========================================================================
   * Small utilities — ports of upstream `engine/tween.ts` + `presets/index.ts`
   * ========================================================================== */

  var EASING = {
    linear: function (t) { return t; },
    smoothstep: function (t) { return t * t * (3 - 2 * t); },
    easeOutCubic: function (t) { return 1 - Math.pow(1 - t, 3); },
    easeOutQuint: function (t) { return 1 - Math.pow(1 - t, 5); },
    easeInOutCubic: function (t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    },
    easeOutExpo: function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); },
    easeOutBack: function (t) {
      var c = 1.70158;
      return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
    }
  };

  function ease(key, t) {
    var fn = EASING[key] || EASING.smoothstep;
    return fn(t < 0 ? 0 : t > 1 ? 1 : t);
  }

  var _colorCtx = null;
  function colorCtx() {
    if (_colorCtx) return _colorCtx;
    var c = document.createElement('canvas');
    c.width = 1; c.height = 1;
    _colorCtx = c.getContext('2d');
    return _colorCtx;
  }

  /** Any CSS colour -> normalised [r,g,b] (0..1). Alpha dropped, like upstream. */
  function parseCssColor(input) {
    if (typeof input !== 'string' || !input.length) return [0, 0, 0];
    if (input.charAt(0) === '#') {
      var h = input.slice(1);
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      if ((h.length === 6 || h.length === 8) && /^[0-9a-fA-F]+$/.test(h)) {
        return [
          parseInt(h.slice(0, 2), 16) / 255,
          parseInt(h.slice(2, 4), 16) / 255,
          parseInt(h.slice(4, 6), 16) / 255
        ];
      }
    }
    var ctx = colorCtx();
    if (!ctx) return [0, 0, 0];
    ctx.fillStyle = '#000000'; ctx.fillStyle = input;
    var a1 = ctx.fillStyle;
    ctx.fillStyle = '#ffffff'; ctx.fillStyle = input;
    var a2 = ctx.fillStyle;
    if (a1 !== a2) return [0, 0, 0];
    var out = a1;
    if (out.charAt(0) === '#') {
      return [
        parseInt(out.slice(1, 3), 16) / 255,
        parseInt(out.slice(3, 5), 16) / 255,
        parseInt(out.slice(5, 7), 16) / 255
      ];
    }
    var m = out.match(/^rgba?\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)/);
    if (m) {
      var cl = function (n) { return Math.max(0, Math.min(255, n)) / 255; };
      return [cl(parseFloat(m[1])), cl(parseFloat(m[2])), cl(parseFloat(m[3]))];
    }
    return [0, 0, 0];
  }

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  /* ==========================================================================
   * Stylesheet (one <style> tag per page, like upstream `src/styles.ts`)
   * ========================================================================== */

  var STYLE_ID = 'imgfx-styles';
  var CSS = [
    '.imgfx-host{position:relative;isolation:isolate;overflow:hidden;}',
    '.imgfx-canvas,.imgfx-overlay{position:absolute;inset:0;width:100%;height:100%;',
    '  pointer-events:none;border-radius:inherit;display:block;background:transparent;}',
    '.imgfx-canvas{z-index:1;}',
    '.imgfx-overlay{z-index:2;}',
    /* Graceful degradation: no WebGL -> a static, tasteful dither-shimmer
       mosaic that still resolves into the pool image. */
    '.imgfx-static > .imgfx-canvas{',
    '  background-image:',
    '    repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px),',
    '    repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px),',
    '    radial-gradient(120% 90% at 18% 12%,var(--imgfx-s0,#1b2a22) 0%,transparent 62%),',
    '    radial-gradient(120% 90% at 82% 88%,var(--imgfx-s2,#123326) 0%,transparent 66%),',
    '    linear-gradient(135deg,var(--imgfx-s1,#101814) 0%,var(--imgfx-s3,#0c110e) 100%);',
    '  background-size:auto,auto,auto,auto,auto;',
    '  animation:imgfx-static-drift 9s ease-in-out infinite;',
    '}',
    '@keyframes imgfx-static-drift{',
    '  0%,100%{background-position:0 0,0 0,0% 0%,100% 100%,0 0;opacity:.96;}',
    '  50%{background-position:0 2px,2px 0,6% 8%,94% 92%,0 0;opacity:1;}',
    '}',
    '@media (prefers-reduced-motion:reduce){',
    '  .imgfx-static > .imgfx-canvas{animation:none;}',
    '  .imgfx-overlay{transition:none !important;}',
    '}'
  ].join('\n');

  var stylesInjected = false;
  function ensureStyles() {
    if (stylesInjected || typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) { stylesInjected = true; return; }
    var el = document.createElement('style');
    el.id = STYLE_ID;
    el.textContent = CSS;
    document.head.appendChild(el);
    stylesInjected = true;
  }

  /* ==========================================================================
   * Raw WebGL2 renderer — replaces upstream's shared three.js WebGLRenderer.
   * One offscreen context for the whole page (browsers cap live contexts), the
   * same "render each card into a sub-rect, then copy it out" strategy.
   * ========================================================================== */

  var MAX_GL_DPR = 1.5;   // upstream: cheap-fragment-shader knob
  var MAX_CANVAS_DPR = 2; // upstream: MAX_CANVAS_DPR
  var FRAME_RATE = 15;    // upstream default is 10; 15 keeps the reveal smooth
  var REF_DIM = 320;      // shader's gridCounts reference edge (CSS px)

  var SHARED = null;

  function displayDpr() {
    return Math.min((global.devicePixelRatio || 1), MAX_CANVAS_DPR);
  }

  function compileShader(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      var log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error('img-fx: shader compile failed: ' + log);
    }
    return sh;
  }

  function createShared() {
    var canvas = document.createElement('canvas');
    canvas.width = 8; canvas.height = 8;
    var opts = {
      alpha: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: false
    };
    var gl = canvas.getContext('webgl2', opts);
    var isGL2 = !!gl;
    if (!gl) gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    if (!gl) return null;

    var prog = gl.createProgram();
    var vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      var llog = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error('img-fx: program link failed: ' + llog);
    }
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.useProgram(prog);

    // Fullscreen quad (three.PlaneGeometry(2,2) equivalent).
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0
    ]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);

    var u = {};
    for (var i = 0; i < UNIFORM_NAMES.length; i++) {
      u[UNIFORM_NAMES[i]] = gl.getUniformLocation(prog, UNIFORM_NAMES[i]);
    }

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    var s = {
      canvas: canvas, gl: gl, isGL2: isGL2, program: prog, u: u,
      cards: [], rafId: 0, lastRender: 0, acc: 0, lost: false
    };

    // Context-loss recovery: upstream re-arms on restore; we rebuild the whole
    // context, which is simpler and equally invisible to the consumer.
    canvas.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      if (SHARED) { SHARED.lost = true; SHARED = null; }
      for (var k = 0; k < _allCards.length; k++) _allCards[k].glOk = false;
    }, false);

    return s;
  }

  function ensureShared() {
    if (SHARED && !SHARED.lost) return SHARED;
    SHARED = createShared();
    if (SHARED) {
      for (var i = 0; i < _allCards.length; i++) _allCards[i].glOk = true;
      wake();
    }
    return SHARED;
  }

  /** Grow-only offscreen canvas sizing (upstream never shrinks either). */
  function sizeSharedCanvas(s) {
    var needW = 0, needH = 0;
    for (var i = 0; i < s.cards.length; i++) {
      var c = s.cards[i];
      if (!c.glOk || !c.visible || c.paused) continue;
      if (c.cssW > needW) needW = c.cssW;
      if (c.cssH > needH) needH = c.cssH;
    }
    if (needW <= 0 || needH <= 0) return;
    var dpr = Math.min(global.devicePixelRatio || 1, MAX_GL_DPR);
    var needPxW = Math.max(1, Math.floor(needW * dpr));
    var needPxH = Math.max(1, Math.floor(needH * dpr));
    if (needPxW <= s.canvas.width && needPxH <= s.canvas.height) return;
    s.canvas.width = Math.max(needPxW, s.canvas.width);
    s.canvas.height = Math.max(needPxH, s.canvas.height);
  }

  /* ==========================================================================
   * Card instance
   * ========================================================================== */

  var _allCards = [];
  var IMAGE_CACHE = {};

  function loadImage(src) {
    if (IMAGE_CACHE[src]) return IMAGE_CACHE[src];
    var p = new Promise(function (resolve, reject) {
      var img = new Image();
      img.onerror = function () { delete IMAGE_CACHE[src]; reject(new Error('img-fx: failed to load ' + src)); };
      var done = function () { resolve(img); };
      if (typeof img.decode === 'function') {
        img.src = src;
        img.decode().then(done, function () {
          if (img.complete && img.naturalWidth > 0) done();
          else img.onload = done;
        });
      } else {
        img.onload = done;
        img.src = src;
      }
    });
    IMAGE_CACHE[src] = p;
    return p;
  }

  function effectiveCellSize(cellSize, pixelScale) {
    return cellSize / Math.max(0.05, pixelScale);
  }

  /** Anisotropic grid counts in CSS px — the JS mirror of the shader's
   *  `gridCounts()` so the reveal dissolve stays in lockstep with the mosaic. */
  function gridCounts(baseCount, cssW, cssH) {
    return [
      Math.max(2, Math.floor(baseCount * Math.max(1, cssW) / REF_DIM)),
      Math.max(2, Math.floor(baseCount * Math.max(1, cssH) / REF_DIM))
    ];
  }

  /** Cover-fit source rect (CSS `object-fit: cover`), with upstream's 0.6%
   *  edge inset that clears a baked-in border row in screenshots. */
  function coverRect(img, targetW, targetH) {
    var ta = targetW / Math.max(1, targetH);
    var ia = img.width / Math.max(1, img.height);
    var sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (ia > ta) { sw = img.height * ta; sx = (img.width - sw) / 2; }
    else { sh = img.width / ta; sy = (img.height - sh) / 2; }
    var inset = Math.min(sw, sh) * 0.006;
    if (sw - 2 * inset > 1 && sh - 2 * inset > 1) {
      sx += inset; sy += inset; sw -= 2 * inset; sh -= 2 * inset;
    }
    return { sx: sx, sy: sy, sw: sw, sh: sh };
  }

  function makeCanvas(w, h, opts) {
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.floor(w));
    c.height = Math.max(1, Math.floor(h));
    return { canvas: c, ctx: c.getContext('2d', opts || {}) };
  }

  /** Geometric mask shapes (port of upstream `getMaskValue`). */
  function getMaskValue(shape, r, c, size) {
    var nx = c / (size - 1), ny = r / (size - 1);
    var cx = nx - 0.5, cy = ny - 0.5;
    switch (shape) {
      case 'radialCenter': return 1 - Math.sqrt(cx * cx + cy * cy) * 2;
      case 'radialCorner': return 1 - Math.sqrt(nx * nx + ny * ny) / 1.414;
      case 'linearTop': return 1 - ny;
      case 'linearBottom': return ny;
      case 'linearLeft': return 1 - nx;
      case 'linearRight': return nx;
      case 'diagonalTL': return 1 - (nx + ny) / 2;
      case 'diagonalBR': return (nx + ny) / 2;
      case 'diamond': return 1 - (Math.abs(cx) + Math.abs(cy));
      case 'blindsH': return 1 - ((ny * 8) % 1);
      case 'blindsV': return 1 - ((nx * 8) % 1);
      default: return -1;
    }
  }

  var MASK_SIZE = 64; // upstream MASK_SIZE (was 100 in the original demo)

  function hash2(i, s) {
    var x = Math.sin(i * 127.1 + s * 17.23) * 43758.5453;
    return x - Math.floor(x);
  }

  /* ==========================================================================
   * ImgFx.attach
   * ========================================================================== */

  function attach(el, options) {
    if (!el || el.nodeType !== 1) throw new Error('img-fx: attach(el) needs an element');
    if (typeof document === 'undefined') throw new Error('img-fx: needs a DOM');

    ensureStyles();

    var opts = options || {};
    var presetName = PRESETS[opts.preset] ? opts.preset : 'pixels-organic';
    var basePreset = PRESETS[presetName];
    var preset = shallowPreset(basePreset);

    var images = [];
    if (typeof opts.images === 'string') images = [opts.images];
    else if (Array.isArray(opts.images)) images = opts.images.slice();

    var cardBgOverride = opts.cardBg != null ? opts.cardBg : readBg(el);
    var palette = opts.palette || opts.colors || null;

    var card = {
      el: el,
      options: opts,
      preset: preset,
      presetName: presetName,
      images: images,
      cardBgOverride: cardBgOverride,
      palette: palette,
      strength: opts.strength != null ? opts.strength : 1,
      pixelScale: opts.pixelScale != null ? opts.pixelScale : 1,
      speedMul: opts.speed != null ? opts.speed : 1,
      interval: opts.interval != null ? opts.interval : 4200,
      holdMs: opts.holdMs != null ? opts.holdMs : 2200,
      fadeOutMs: opts.fadeOutMs != null ? opts.fadeOutMs : 300,
      paused: false,
      visible: true,
      glOk: false,
      time: 0,
      cssW: 1,
      cssH: 1,
      glDpr: 1,
      canvasDpr: 1,
      frames: 0,
      uniformsDirty: true,
      phase: 'idle',
      image: null,
      revealStartMs: 0,
      hideStartMs: 0,
      holdPainted: false,
      lastIdx: -1,
      timer: null,
      running: false,
      manualHold: false,
      reschedule: true,
      destroyed: false,
      onPhase: typeof opts.onPhase === 'function' ? opts.onPhase : null
    };

    // --- DOM: two stacked canvases over the host, mirroring upstream's
    // .image-gen-shader / .image-gen-overlay z-order.
    var prevPos = el.style.position;
    var prevOverflow = el.style.overflow;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    if (opts.clip !== false) el.style.overflow = 'hidden';

    card.shader = makeCanvas(4, 4);
    card.shader.canvas.className = 'imgfx-canvas';
    card.overlay = makeCanvas(4, 4);
    card.overlay.canvas.className = 'imgfx-overlay';
    el.appendChild(card.shader.canvas);
    el.appendChild(card.overlay.canvas);
    card.shader.canvas.style.opacity = String(card.strength);

    // --- Off-DOM scratch surfaces for the reveal pipeline.
    card.cover = null;              // cover-fit bitmap cache
    card.maskGrad = makeCanvas(MASK_SIZE, MASK_SIZE);
    card.pix = makeCanvas(1, 1);
    card.drop = makeCanvas(1, 1);
    card.sample = makeCanvas(MASK_SIZE, MASK_SIZE, { willReadFrequently: true });
    card.sampleGpu = makeCanvas(MASK_SIZE, MASK_SIZE);
    card.maskData = card.maskGrad.ctx.createImageData(MASK_SIZE, MASK_SIZE);
    card.dropPattern = null;
    card.dropW = 0;
    card.dropH = 0;
    card.dropRevealStart = -1;
    card.gsFlicker = null;
    card.sampleCache = null;
    card.sampleFrame = 0;
    card.holdPaintedImg = null;

    // --- Resize observation.
    card.measure = function () {
      var w = el.clientWidth || el.offsetWidth || 1;
      var h = el.clientHeight || el.offsetHeight || 1;
      var dpr = displayDpr();
      card.cssW = Math.max(1, w);
      card.cssH = Math.max(1, h);
      card.glDpr = Math.min(dpr, MAX_GL_DPR);
      card.canvasDpr = dpr;
    };

    var hasRO = typeof global.ResizeObserver === 'function';
    if (hasRO) {
      card.ro = new global.ResizeObserver(function () { card.measure(); wake(); });
      card.ro.observe(el);
    }
    card.measure();

    if (card.palette) card.uniformsDirty = true;

    // --- Phase machine (port of upstream `engine/cycle.ts`).
    function emit(p) {
      card.phase = p;
      if (card.onPhase) card.onPhase({ phase: p, src: card.image ? card.src : null });
    }
    card.emit = emit;

    function clearTimer() {
      if (card.timer != null) { clearTimeout(card.timer); card.timer = null; }
    }
    card.clearTimer = clearTimer;

    function pickImage() {
      if (!card.images.length) return null;
      var idx;
      if (card.images.length === 1) idx = 0;
      else {
        do { idx = Math.floor(Math.random() * card.images.length); }
        while (idx === card.lastIdx);
      }
      card.lastIdx = idx;
      return card.images[idx];
    }

    function scheduleIdle(initialMs) {
      if (!card.running || card.paused || card.destroyed) return;
      emit('idle');
      var jitter = card.interval * 0.25;
      var ms = initialMs != null ? initialMs
        : Math.max(200, card.interval + (Math.random() * 2 - 1) * jitter);
      clearTimer();
      card.timer = setTimeout(function () {
        card.timer = null;
        // Never interrupt an in-flight reveal / hold / hide (mirrors upstream's
        // phase guard in `triggerOnceImpl`).
        if (card.phase !== 'idle') return;
        runReveal(true, false);
      }, ms);
    }

    function performHide() {
      if (card.paused || card.destroyed) return;
      emit('hide');
      card.hideStartMs = now();
      clearTimer();
      card.timer = setTimeout(function () {
        card.timer = null;
        if (card.paused || card.destroyed) return;
        // finish the cross-fade
        card.shader.canvas.style.opacity = String(card.strength);
        card.overlay.canvas.style.opacity = '1';
        card.overlay.ctx.clearRect(0, 0, card.overlay.canvas.width, card.overlay.canvas.height);
        card.overlay.canvas.style.filter = 'none';
        card.image = null;
        card.holdPainted = false;
        card.holdPaintedImg = null;
        // Always land back in a well-defined idle phase, even if the card was
        // stopped mid-fade (otherwise it could get stuck reporting 'hide').
        if (card.reschedule && card.running && !card.paused) {
          scheduleIdle();
        } else {
          card.running = false;
          emit('idle');
        }
      }, card.fadeOutMs);
    }
    card.performHide = performHide;
    card.scheduleIdle = scheduleIdle;

    function runReveal(reschedule, manualHold) {
      if (!card.running || card.paused || card.destroyed) return;
      var src = pickImage();
      if (!src) { if (reschedule) scheduleIdle(600); else card.running = false; return; }
      card.src = src;
      card.reschedule = reschedule;
      card.manualHold = !!manualHold;
      loadImage(src).then(function (img) {
        if (!card.running || card.paused || card.destroyed) return;
        card.measure();
        card.image = img;
        card.revealStartMs = now();
        card.sampleFrame = 0;
        card.sampleCache = null;
        card.dropRevealStart = -1;
        card.dropPattern = null;
        card.cover = null;
        card.holdPainted = false;
        card.holdPaintedImg = null;
        card.overlay.canvas.style.opacity = '1';
        emit('reveal');
        wake();
      }).catch(function () {
        card.src = null;
        if (reschedule) scheduleIdle(600); else card.running = false;
      });
    }

    /** Resolve one image now: reveal -> hold -> hide. Returns a Promise that
     *  settles when the image is fully visible. */
    card.resolveNow = function (o) {
      if (card.paused || card.destroyed) return Promise.resolve(null);
      var manual = !!(o && o.hold === 'manual');
      if (card.phase === 'reveal' || card.phase === 'visible' ||
          card.phase === 'hold' || card.phase === 'hide') {
        // Already in flight. A manual-hold request upgrades the in-flight pass
        // so the image stays up instead of auto-hiding.
        if (manual) card.manualHold = true;
        if (card.phase === 'visible' || card.phase === 'hold') return Promise.resolve(card.src);
        return new Promise(function (resolve) { card._onVisible = resolve; });
      }
      var wasRunning = card.running;
      clearTimer();
      if (!wasRunning) card.running = true;
      runReveal(wasRunning, manual);
      // Resolve when the image reaches full visibility.
      return new Promise(function (resolve) { card._onVisible = resolve; });
    };

    card.hide = function () {
      if (card.paused || card.destroyed) return;
      if (card.phase !== 'reveal' && card.phase !== 'visible' && card.phase !== 'hold') return;
      performHide();
    };

    card.destroy = function () {
      if (card.destroyed) return;
      card.destroyed = true;
      card.running = false;
      clearTimer();
      if (card.ro) { try { card.ro.disconnect(); } catch (e) { /* ignore */ } }
      var i = _allCards.indexOf(card);
      if (i >= 0) _allCards.splice(i, 1);
      if (SHARED) {
        var j = SHARED.cards.indexOf(card);
        if (j >= 0) SHARED.cards.splice(j, 1);
      }
      if (card.shader.canvas.parentNode) card.shader.canvas.parentNode.removeChild(card.shader.canvas);
      if (card.overlay.canvas.parentNode) card.overlay.canvas.parentNode.removeChild(card.overlay.canvas);
      el.classList.remove('imgfx-host', 'imgfx-static');
      el.style.position = prevPos;
      el.style.overflow = prevOverflow;
      card.image = null;
      card.sampleCache = null;
      card.maskData = null;
    };

    card.cardBgOverride = cardBgOverride;
    card.canvases = null;

    // --- Visibility gating (upstream uses IntersectionObserver).
    if (typeof global.IntersectionObserver === 'function') {
      card.io = new global.IntersectionObserver(function (entries) {
        for (var k = 0; k < entries.length; k++) {
          card.visible = entries[k].isIntersecting;
        }
        if (card.visible) wake();
      }, { rootMargin: '80px' });
      card.io.observe(el);
    }

    el.classList.add('imgfx-host');
    _allCards.push(card);
    if (ensureShared()) {
      card.glOk = true;
      SHARED.cards.push(card);
      card.uniformsDirty = true;
    } else {
      card.glOk = false;
      el.classList.add('imgfx-static');
      applyStaticVars(card);
    }

    // Publish the preset palette as CSS vars so the no-WebGL fallback inherits
    // the same colours.
    applyStaticVars(card);

    card.start = function () {
      if (card.running || card.destroyed) return;
      card.running = true;
      card.paused = false;
      scheduleIdle(Math.random() * 900);
    };
    card.setPaused = function (p) {
      card.paused = !!p;
      if (card.paused) clearTimer();
      else if (card.running) scheduleIdle();
      wake(); // resuming must restart the frame loop
    };
    card.setImages = function (next) {
      card.images = (typeof next === 'string' ? [next] : (next || [])).slice();
      card.lastIdx = -1;
    };

    card.canvases = { shader: card.shader.canvas, overlay: card.overlay.canvas };
    card.isImageActive = function () {
      return card.phase === 'reveal' || card.phase === 'visible' ||
        card.phase === 'hold' || card.phase === 'hide';
    };

    if (opts.autoStart !== false) card.start();
    wake();

    return {
      element: el,
      canvases: card.canvases,
      get frames() { return card.frames; },
      resolveNow: card.resolveNow,
      hide: card.hide,
      destroy: card.destroy,
      phase: function () { return card.phase; },
      isImageActive: card.isImageActive,
      start: card.start,
      setPaused: card.setPaused,
      setImages: card.setImages,
      _card: card
    };
  }

  /** Clone a preset so per-card palette/cardBg overrides never mutate the
   *  shared preset table. */
  function shallowPreset(p) {
    var out = {};
    for (var k in p) if (Object.prototype.hasOwnProperty.call(p, k)) out[k] = p[k];
    out.colors = p.colors.slice();
    out.alphas = p.alphas.slice();
    out.pixelConfig = {};
    for (var m in p.pixelConfig) if (Object.prototype.hasOwnProperty.call(p.pixelConfig, m)) out.pixelConfig[m] = p.pixelConfig[m];
    out.reveal = {};
    for (var r in p.reveal) if (Object.prototype.hasOwnProperty.call(p.reveal, r)) out.reveal[r] = p.reveal[r];
    return out;
  }

  function readBg(el) {
    if (typeof getComputedStyle !== 'function') return null;
    try {
      var bg = getComputedStyle(el).backgroundColor;
      if (!bg) return null;
      // Fully transparent -> don't claim a surface colour.
      if (/rgba?\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)/.test(bg)) return null;
      return bg;
    } catch (e) { return null; }
  }

  function applyStaticVars(card) {
    var p = card.preset;
    for (var i = 0; i < 4; i++) {
      var c = (card.palette && card.palette[i]) || p.colors[i];
      card.el.style.setProperty('--imgfx-s' + i, c);
    }
  }

  /* ==========================================================================
   * Reveal pipeline — port of upstream `engine/reveal.ts`
   *   paintMaskedFrame() / paintPixelMasked() / getMaskValue() / sampleShaderField()
   * ========================================================================== */

  function now() {
    return (global.performance && global.performance.now)
      ? global.performance.now() : Date.now();
  }

  /** Always-available cover bitmap for the card's current size. */
  function getCover(card, img, w, h) {
    var cb = card.cover;
    if (!cb) {
      cb = makeCanvas(w, h);
      card.cover = cb;
    }
    if (cb.canvas.width !== w || cb.canvas.height !== h) {
      cb.canvas.width = w; cb.canvas.height = h;
      cb.img = null;
    }
    if (cb.img !== img) {
      var r = coverRect(img, w, h);
      cb.ctx.clearRect(0, 0, w, h);
      cb.ctx.imageSmoothingEnabled = true;
      cb.ctx.imageSmoothingQuality = 'high';
      cb.ctx.drawImage(img, r.sx, r.sy, r.sw, r.sh, 0, 0, w, h);
      cb.img = img;
    }
    return cb.canvas;
  }

  /**
   * Sample the live shader into a MASK_SIZE^2 buffer.
   * Mirrors upstream: forces u_dotMode = 0 (RAW field) for pixel presets so the
   * mask silhouette never inherits the chunky mosaic cells.
   */
  function sampleShaderField(card) {
    var s = SHARED;
    if (!s || !card.glOk) return null;
    var origDot = card.preset.dotMode;
    var origFill = readUniform(s, 'u_fillOpacity');
    if (origFill == null) origFill = card.preset.pixelConfig.fillOpacity;
    var sampleDot = origDot < 1.5 ? 0 : 1;
    writeUniform1f(s, 'u_dotMode', sampleDot);
    writeUniform1f(s, 'u_fillOpacity', sampleDot > 0.5 ? card.preset.pixelConfig.fillOpacity : 0);
    renderCardGL(card, true);

    var m = MASK_SIZE;
    var gpu = card.sampleGpu;
    var iw = Math.max(1, Math.floor(card.cssW * card.glDpr));
    var ih = Math.max(1, Math.floor(card.cssH * card.glDpr));
    // GL framebuffer origin is bottom-left; image-space is top-left.
    var sy = Math.max(0, s.canvas.height - ih);
    gpu.ctx.clearRect(0, 0, m, m);
    gpu.ctx.drawImage(s.canvas, 0, sy, iw, ih, 0, 0, m, m);
    card.sample.ctx.clearRect(0, 0, m, m);
    card.sample.ctx.drawImage(gpu.canvas, 0, 0);
    var data = card.sample.ctx.getImageData(0, 0, m, m).data;

    writeUniform1f(s, 'u_dotMode', origDot);
    writeUniform1f(s, 'u_fillOpacity', origFill);

    // The shader uniforms are back to the card's live values, so the next
    // render of this card (or any other) reproduces the real mosaic frame.
    card.sampleCache = data;
    return data;
  }

  /** Palette colour `index` after the card-linked remap (upstream behaviour):
   *  any preset colour equal to the preset's own cardBg follows a cardBg
   *  override, so the effect always sits correctly on the host surface. */
  function paletteColor(card, index) {
    var override = card.palette && card.palette[index];
    if (override != null) return parseCssColor(override);
    var p = card.preset;
    var rgb = parseCssColor(p.colors[index]);
    if (card.cardBgOverride == null) return rgb;
    var base = parseCssColor(p.cardBg);
    var q = function (v) { return Math.round(v * 255); };
    if (q(rgb[0]) === q(base[0]) && q(rgb[1]) === q(base[1]) && q(rgb[2]) === q(base[2])) {
      return parseCssColor(card.cardBgOverride);
    }
    return rgb;
  }

  function paintReveal(card, tMs) {
    var ctx = card.overlay.ctx;
    var p = card.preset;
    var targetW = card.overlay.canvas.width;
    var targetH = card.overlay.canvas.height;
    var dispW = Math.max(1, Math.floor(card.cssW * card.canvasDpr));
    var dispH = Math.max(1, Math.floor(card.cssH * card.canvasDpr));
    if (targetW !== dispW || targetH !== dispH) {
      card.overlay.canvas.width = dispW;
      card.overlay.canvas.height = dispH;
      targetW = dispW; targetH = dispH;
      card.holdPainted = false;
      card.cover = null;
    }
    var img = card.image;
    if (!img) return;

    var duration = Math.max(0.05, (card.options.duration != null
      ? card.options.duration : p.reveal.duration));
    var elapsed = (tMs - card.revealStartMs) / 1000;
    var progress = Math.min(elapsed / duration, 1);
    var eased = ease(p.reveal.easing, progress);

    // ---- 'hide': overlay fades out, shader fades back in (upstream cross-fade).
    if (card.phase === 'hide') {
      var ht = clamp01((tMs - card.hideStartMs) / Math.max(1, card.fadeOutMs));
      card.overlay.canvas.style.opacity = String(1 - ht);
      card.shader.canvas.style.opacity = String(card.strength * ht);
      return;
    }

    // ---- 'visible' / post-reveal: one static sharp paint per image x size.
    if (card.phase !== 'reveal' || progress >= 1) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(getCover(card, img, targetW, targetH), 0, 0);
      card.holdPaintedImg = img;
      card.holdPainted = true;
      card.shader.canvas.style.opacity = '0';
      card.overlay.canvas.style.opacity = '1';
      card.overlay.canvas.style.filter = 'none';
      if (card.phase === 'reveal') {
        card.phase = 'hold';
        card.emit('visible');
        if (card._onVisible) { var res = card._onVisible; card._onVisible = null; res(card.src); }
        if (!card.manualHold) {
          card.clearTimer();
          card.timer = setTimeout(function () {
            card.timer = null;
            card.performHide();
          }, card.holdMs);
        }
      }
      return;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    // Cross-fade: shader opacity drops as the overlay fills in.
    card.shader.canvas.style.opacity = String(card.strength * (1 - eased));

    var maskShape = (card.glOk || !String(p.reveal.maskShape).startsWith('shader'))
      ? p.reveal.maskShape : 'diagonalBR';
    var softBand = p.reveal.softness;
    var useShader = maskShape.indexOf('shader') === 0;
    var cover = getCover(card, img, targetW, targetH);

    // ---- 64x64 mask buffer (shader-sampled or geometric).
    var sampleData = null, targetColor = null, highlightColors = null;
    if (useShader) {
      var should = card.sampleCache == null || (card.sampleFrame & 1) === 0;
      card.sampleFrame++;
      sampleData = should ? sampleShaderField(card) : card.sampleCache;
      var colorMap = { shaderColor1: 0, shaderColor2: 1, shaderColor3: 2, shaderColor4: 3, shaderColor5: 4 };
      if (colorMap[maskShape] != null) targetColor = paletteColor(card, colorMap[maskShape]);
      if (maskShape === 'shaderHighlight') {
        var bg = parseCssColor(card.cardBgOverride || p.cardBg);
        highlightColors = [];
        for (var i = 0; i < 5; i++) {
          var c = paletteColor(card, i);
          var dd = Math.sqrt(Math.pow(c[0] - bg[0], 2) + Math.pow(c[1] - bg[1], 2) + Math.pow(c[2] - bg[2], 2));
          if (dd > 0.15) highlightColors.push(c);
        }
        if (!highlightColors.length) highlightColors = [paletteColor(card, 0)];
      }
    }

    var threshold = 1 - eased * (1 + softBand);
    var isGradientSweep = maskShape === 'gradientSweep';
    var gsAmp = p.flicker || 0;
    var gsTable = null, gsStep = 0, gsStep1 = 0, gsFz = 0, gsGrid = 2, gsW = 0, gsPos = 0;
    if (gsAmp > 0.003) {
      gsGrid = Math.max(2, Math.floor(6 + effectiveCellSize(p.pixelConfig.cellSize, card.pixelScale) * 74));
      var gsT = card.time * Math.max(p.speed, 2) * 1.6;
      var rawStep = Math.floor(gsT);
      gsStep = ((rawStep % 1024) + 1024) % 1024;
      gsStep1 = (gsStep + 1) % 1024;
      gsFz = gsT - rawStep;
      gsFz = gsFz * gsFz * (3 - 2 * gsFz);
      var cellCount = gsGrid * gsGrid;
      if (!card.gsFlicker || card.gsFlicker.length !== cellCount) card.gsFlicker = new Float32Array(cellCount);
      gsTable = card.gsFlicker;
      for (var ci = 0; ci < cellCount; ci++) {
        var rnd = hash2(ci, gsStep) * (1 - gsFz) + hash2(ci, gsStep1) * gsFz;
        gsTable[ci] = (rnd - 0.5) * gsAmp * 1.6;
      }
    }
    if (isGradientSweep) {
      gsW = 0.9 / Math.max(p.scale, 0.25);
      gsPos = -gsW + eased * (1 + 2 * gsW);
    }

    var m = MASK_SIZE;
    var md = card.maskData.data;
    for (var r = 0; r < m; r++) {
      for (var cc = 0; cc < m; cc++) {
        var val;
        if (useShader && sampleData) {
          var si = (r * m + cc) * 4;
          var pr = sampleData[si] / 255, pg = sampleData[si + 1] / 255, pb = sampleData[si + 2] / 255;
          if (highlightColors) {
            var maxProx = 0;
            for (var hi = 0; hi < highlightColors.length; hi++) {
              var hc = highlightColors[hi];
              var dr0 = pr - hc[0], dg0 = pg - hc[1], db0 = pb - hc[2];
              var prox = Math.exp(-10 * (dr0 * dr0 + dg0 * dg0 + db0 * db0));
              if (prox > maxProx) maxProx = prox;
            }
            val = maxProx;
          } else if (targetColor) {
            var dr1 = pr - targetColor[0], dg1 = pg - targetColor[1], db1 = pb - targetColor[2];
            val = Math.exp(-8 * (dr1 * dr1 + dg1 * dg1 + db1 * db1));
          } else {
            val = (sampleData[si] * 0.299 + sampleData[si + 1] * 0.587 + sampleData[si + 2] * 0.114) / 255;
          }
        } else if (!isGradientSweep) {
          val = getMaskValue(maskShape, r, cc, m);
        } else {
          val = 0;
        }
        var a;
        if (isGradientSweep) {
          var nx = cc / (m - 1), ny = r / (m - 1);
          a = (gsPos + gsW - (nx + ny) * 0.5) / (2 * gsW);
        } else {
          a = (val - threshold) / softBand;
        }
        if (gsTable && a > -0.5 && a < 1.5) {
          var at = a < 0 ? 0 : a > 1 ? 1 : a;
          var edge = at * (1 - at) * 4;
          if (edge > 0.001) {
            var nx2 = cc / (m - 1), ny2 = r / (m - 1);
            var cidx = Math.floor(ny2 * gsGrid) * gsGrid + Math.floor(nx2 * gsGrid);
            a += gsTable[cidx] * edge;
          }
        }
        a = clamp01(a);
        a = a * a * (3 - 2 * a);
        var idx = (r * m + cc) * 4;
        md[idx] = 255; md[idx + 1] = 255; md[idx + 2] = 255;
        md[idx + 3] = (a * 255 + 0.5) | 0;
      }
    }
    card.maskGrad.ctx.putImageData(card.maskData, 0, 0);

    // ---- Pixel-mode dissolve (port of paintPixelMasked).
    var cellSize = effectiveCellSize(p.pixelConfig.cellSize, card.pixelScale);
    var baseCount = 6 + cellSize * 74;
    var g = gridCounts(baseCount, card.cssW, card.cssH);
    var gridX = g[0], gridY = g[1];

    var pixDur = Math.max(0.05, p.reveal.pixDuration);
    var fadeT = ease(p.reveal.pixEasing, clamp01(elapsed / pixDur));

    if (card.pix.canvas.width !== gridX || card.pix.canvas.height !== gridY) {
      card.pix.canvas.width = gridX; card.pix.canvas.height = gridY;
    }
    if (card.drop.canvas.width !== gridX || card.drop.canvas.height !== gridY) {
      card.drop.canvas.width = gridX; card.drop.canvas.height = gridY;
      card.dropData = card.drop.ctx.createImageData(gridX, gridY);
      var dd0 = card.dropData.data;
      for (var k = 0; k < dd0.length; k += 4) { dd0[k] = 255; dd0[k + 1] = 255; dd0[k + 2] = 255; }
    }
    var sb = 0.07, invBand2 = 1 / (2 * sb);
    if (!card.dropPattern || card.dropW !== gridX || card.dropH !== gridY ||
        card.dropRevealStart !== card.revealStartMs) {
      card.dropPattern = new Float32Array(gridX * gridY);
      for (var pi = 0; pi < card.dropPattern.length; pi++) {
        card.dropPattern[pi] = sb + Math.random() * (1 - 2 * sb);
      }
      card.dropW = gridX; card.dropH = gridY;
      card.dropRevealStart = card.revealStartMs;
    }
    var dData = card.dropData.data;
    var pattern = card.dropPattern;
    var useFlicker = gsAmp > 0.003;
    for (var di = 0; di < pattern.length; di++) {
      var dt = pattern[di];
      var av = 0.5 + (dt - fadeT) * invBand2;
      av = clamp01(av);
      if (useFlicker) {
        var prox2 = 1 - Math.abs(fadeT - dt) * 6.25;
        if (prox2 > 0) {
          var rnd2 = hash2(di, gsStep) * (1 - gsFz) + hash2(di, gsStep1) * gsFz;
          av = clamp01(av + (rnd2 - 0.5) * gsAmp * 1.6 * prox2);
        }
      }
      dData[di * 4 + 3] = (av * 255 + 0.5) | 0;
    }
    card.drop.ctx.putImageData(card.dropData, 0, 0);

    // 1. downsample image into the cell grid
    var pctx = card.pix.ctx;
    pctx.globalCompositeOperation = 'source-over';
    pctx.clearRect(0, 0, gridX, gridY);
    pctx.imageSmoothingEnabled = true;
    pctx.imageSmoothingQuality = 'high';
    pctx.drawImage(cover, 0, 0, targetW, targetH, 0, 0, gridX, gridY);
    // 2. per-cell random dropout
    pctx.globalCompositeOperation = 'destination-in';
    pctx.imageSmoothingEnabled = false;
    pctx.drawImage(card.drop.canvas, 0, 0);
    pctx.globalCompositeOperation = 'source-over';
    // 3. smooth base + 4. crisp blocks on top
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(cover, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(card.pix.canvas, 0, 0, gridX, gridY, 0, 0, targetW, targetH);
    ctx.imageSmoothingEnabled = true;
    // 5. quantise the mask to the same grid -> cell-stepped reveal silhouette
    pctx.globalCompositeOperation = 'source-over';
    pctx.clearRect(0, 0, gridX, gridY);
    pctx.imageSmoothingEnabled = true;
    pctx.imageSmoothingQuality = 'high';
    pctx.drawImage(card.maskGrad.canvas, 0, 0, gridX, gridY);
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(card.pix.canvas, 0, 0, gridX, gridY, 0, 0, targetW, targetH);
    ctx.imageSmoothingEnabled = true;
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ==========================================================================
   * Uniform plumbing
   * ========================================================================== */

  var _uTmp = null;
  function readUniform(s, name) {
    if (!_uTmp) _uTmp = {};
    // Values we write are cached on the shared object so we can restore them.
    if (s._u == null) s._u = {};
    return s._u[name] != null ? s._u[name] : null;
  }
  function writeUniform1f(s, name, v) {
    if (s._u == null) s._u = {};
    s._u[name] = v;
    if (v == null) return;
    var loc = s.u[name];
    if (loc) s.gl.uniform1f(loc, v);
  }

  function uploadUniforms(card) {
    var s = SHARED;
    if (!s || !card.glOk) return;
    var gl = s.gl, u = s.u, p = card.preset;
    var set1f = function (name, v) { if (u[name]) gl.uniform1f(u[name], v); };
    var set3f = function (name, c) { if (u[name]) gl.uniform3f(u[name], c[0], c[1], c[2]); };
    var set1i = function (name, v) { if (u[name]) gl.uniform1i(u[name], v); };

    set1i('u_effect', p.effectIndex);
    set1f('u_speed', p.speed * card.speedMul);
    var boost = 1 + Math.max(0, card.strength - 1) * 2.2;
    set1f('u_intensity', p.intensity * boost);
    set1f('u_scale', p.scale);
    set1f('u_direction', (p.direction * Math.PI) / 180);
    set1f('u_softness', p.softness);
    set1f('u_distortion', p.distortion);
    set1f('u_complexity', p.complexity);
    set1f('u_shape', p.shape);
    set1f('u_flicker', p.flicker || 0);
    set1f('u_vignette', p.vignette);
    set1f('u_vigOpacity', p.vigOpacity);
    set1f('u_blur', card.options.blur != null ? card.options.blur : p.blur);
    set1f('u_highlight', p.highlight * boost);
    set1f('u_shaderOpacity', p.shaderOpacity);
    writeUniform1f(s, 'u_dotMode', p.dotMode);
    set1i('u_sweepEase', p.sweepEase != null ? Math.floor(p.sweepEase) : 0);

    var mosaic = p.pixelConfig;
    set1f('u_cellSize', effectiveCellSize(mosaic.cellSize, card.pixelScale));
    set1f('u_gap', mosaic.gap);
    set1f('u_dotSize', mosaic.dotSize);
    set1f('u_dotSoftness', mosaic.dotSoftness);
    set1f('u_dotOpacity', mosaic.dotOpacity);
    set1f('u_hlScale', mosaic.hlScale);
    writeUniform1f(s, 'u_fillOpacity', mosaic.fillOpacity);
    set1f('u_edgeFade', mosaic.edgeFade);
    set1f('u_fadeStr', mosaic.fadeStr);

    var bg = parseCssColor(card.cardBgOverride || p.cardBg);
    for (var i = 0; i < 7; i++) {
      set3f('u_color' + (i + 1), paletteColor(card, i));
      set1f('u_alpha' + (i + 1), p.alphas[i]);
    }
    set3f('u_cardBg', bg);
    card.uniformsDirty = false;
  }

  /** Render one card's shader frame into the shared offscreen canvas. */
  function renderCardGL(card, sampling) {
    var s = SHARED;
    if (!s || !card.glOk || s.lost) return;
    var gl = s.gl;
    var iw = Math.max(1, Math.floor(card.cssW * card.glDpr));
    var ih = Math.max(1, Math.floor(card.cssH * card.glDpr));
    gl.viewport(0, 0, iw, ih);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, 0, iw, ih);
    if (s.u.u_resolution) gl.uniform2f(s.u.u_resolution, iw, ih);
    if (s.u.u_dpr) gl.uniform1f(s.u.u_dpr, card.glDpr || 1);
    if (!sampling) {
      if (card.uniformsDirty || s.lastCard !== card) {
        uploadUniforms(card);
        s.lastCard = card;
      }
    }
    if (s.u.u_time) gl.uniform1f(s.u.u_time, card.time);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!sampling) card.frames++;
  }

  function paintCard(card, tMs) {
    var s = SHARED;
    if (!s) return;
    renderCardGL(card, false);

    // Copy the bottom-left iw x ih sub-rect into the card's visible canvas.
    var iw = Math.max(1, Math.floor(card.cssW * card.glDpr));
    var ih = Math.max(1, Math.floor(card.cssH * card.glDpr));
    var dispW = Math.max(1, Math.floor(card.cssW * card.canvasDpr));
    var dispH = Math.max(1, Math.floor(card.cssH * card.canvasDpr));
    if (card.shader.canvas.width !== dispW || card.shader.canvas.height !== dispH) {
      card.shader.canvas.width = dispW;
      card.shader.canvas.height = dispH;
    }
    var sy = s.canvas.height - ih;
    var ctx = card.shader.ctx;
    ctx.clearRect(0, 0, dispW, dispH);
    ctx.imageSmoothingEnabled = false; // keep mosaic cell edges crisp
    ctx.drawImage(s.canvas, 0, sy, iw, ih, 0, 0, dispW, dispH);

    if (card.image) paintReveal(card, tMs);
  }

  /* ==========================================================================
   * Frame loop
   * ========================================================================== */

  var rafId = 0;
  var lastRender = 0;
  var acc = 0;

  function hasWork() {
    for (var i = 0; i < _allCards.length; i++) {
      var c = _allCards[i];
      if (c.destroyed || !c.visible || c.paused) continue;
      // GL cards animate continuously; non-GL (fallback) cards only need the
      // loop while they are actually cross-fading an image in or out.
      if (c.glOk || c.image) return true;
    }
    return false;
  }

  function tick(t) {
    rafId = 0;
    var dt = t - lastRender;
    if (dt < 0 || !isFinite(dt)) dt = 0;
    acc += dt;
    var minMs = 1000 / FRAME_RATE;
    if (acc < minMs) { wake(); return; }
    var step = acc;
    acc = 0;
    lastRender = t;
    var dtSec = Math.min(step, 250) / 1000;

    var s = SHARED;
    var glLive = !!(s && !s.lost);
    if (glLive) sizeSharedCanvas(s);

    for (var i = 0; i < _allCards.length; i++) {
      var c = _allCards[i];
      if (c.destroyed) continue;
      if (!c.visible || c.paused) continue;
      if (c.cssW < 1 || c.cssH < 1) continue;
      c.time += dtSec;
      if (c.glOk && glLive) paintCard(c, t);
      else if (c.image) paintReveal(c, t);
    }
    if (hasWork()) wake();
  }

  function wake() {
    if (rafId) return;
    if (typeof global.requestAnimationFrame !== 'function') return;
    if (!hasWork()) return;
    rafId = global.requestAnimationFrame(tick);
  }

  /* ==========================================================================
   * Capability probe
   * ========================================================================== */

  var _supported = null;
  function supported() {
    if (_supported !== null) return _supported;
    _supported = false;
    try {
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return false;
      var prog = gl.createProgram();
      var vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      var fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      _supported = !!gl.getProgramParameter(prog, gl.LINK_STATUS);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    } catch (e) {
      _supported = false;
    }
    return _supported;
  }

  function attachAll(target, options) {
    var els = typeof target === 'string'
      ? Array.prototype.slice.call(document.querySelectorAll(target))
      : (target && target.nodeType === 1 ? [target] : Array.prototype.slice.call(target || []));
    return els.map(function (el) { return attach(el, options); });
  }

  /* ==========================================================================
   * Public API
   * ========================================================================== */

  var ImgFx = {
    version: '0.5.1-vanilla.1',
    upstream: 'https://github.com/Jakubantalik/Libraries/tree/main/packages/img-fx',
    license: 'MIT (c) 2026 Jakub Antalik',
    presets: Object.keys(PRESETS),
    attach: attach,
    attachAll: attachAll,
    supported: supported,
    setFrameRate: function (fps) { FRAME_RATE = Math.max(1, Math.min(60, fps || 10)); },
    getFrameRate: function () { return FRAME_RATE; },
    _internals: {
      PRESETS: PRESETS, FRAG_SRC: FRAG_SRC, VERT_SRC: VERT_SRC,
      gridCounts: gridCounts, coverRect: coverRect, parseCssColor: parseCssColor,
      /** Diagnostics only — lets a harness time the individual pipeline stages. */
      sampleShaderField: function (card) { return sampleShaderField(card); },
      renderCardGL: function (card) { return renderCardGL(card, false); },
      get shared() { return SHARED; }
    }
  };
  ImgFx.licence = ImgFx.license;

  global.ImgFx = ImgFx;
  if (typeof module !== 'undefined' && module.exports) module.exports = ImgFx;
})(typeof window !== 'undefined' ? window : this);
