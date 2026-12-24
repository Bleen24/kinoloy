import { tr, language } from '../i18n';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Minus,
  Plus
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { groupPins } from './worldHistoryAtlas';
import landData from '../data/world-land.json';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const MIN_GLOBE_ZOOM = 0.9;
const MAX_GLOBE_ZOOM = 12;
const FOCUS_GLOBE_ZOOM = 5.5;
const EARTH_TOPO_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}';

const LAND_RINGS = (landData?.rings || []).map((ring) =>
  ring.map(([lng, lat]) => {
    const phi = lat * DEG2RAD;
    const lam = lng * DEG2RAD;
    const cosPhi = Math.cos(phi);
    return [lam, Math.sin(phi), cosPhi];
  })
);

const RELIEF_VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const RELIEF_FRAG_SRC = `
precision highp float;
uniform vec2 u_res;
uniform float u_dpr;
uniform vec2 u_center;
uniform float u_radius;
uniform vec2 u_rot;
uniform sampler2D u_texWest;
uniform sampler2D u_texEast;

const float PI = 3.14159265359;

void main() {
  vec2 frag = vec2(gl_FragCoord.x / u_dpr, u_res.y - gl_FragCoord.y / u_dpr);
  vec2 uv = vec2((frag.x - u_center.x) / u_radius, (u_center.y - frag.y) / u_radius);
  float r2 = dot(uv, uv);
  float aa = 1.0 - smoothstep(1.0 - 1.5 / u_radius, 1.0 + 0.5 / u_radius, sqrt(r2));
  if (aa <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  float z = sqrt(max(0.0, 1.0 - r2));

  float sinLat0 = sin(u_rot.x);
  float cosLat0 = cos(u_rot.x);
  float sinLng0 = sin(u_rot.y);
  float cosLng0 = cos(u_rot.y);

  float px = uv.x;
  float py = cosLat0 * uv.y + sinLat0 * z;
  float pz = -sinLat0 * uv.y + cosLat0 * z;

  float wx = cosLng0 * px + sinLng0 * pz;
  float wy = clamp(py, -1.0, 1.0);
  float wz = -sinLng0 * px + cosLng0 * pz;

  float vTex = 0.5 - asin(wy) / PI;

  // Compute continuous UVs per hemisphere to avoid mipmap seam at 0 / +-180 deg
  float lamA = atan(wx, max(wz, 1e-6));
  float beta = atan(wx, max(-wz, 1e-6));
  float uWest = wz > 0.0 ? (lamA + PI) / PI : -beta / PI;
  float uEast = wz > 0.0 ? lamA / PI : 1.0 - beta / PI;

  vec3 cWest = texture2D(u_texWest, vec2(clamp(uWest, 0.0, 1.0), vTex)).rgb;
  vec3 cEast = texture2D(u_texEast, vec2(clamp(uEast, 0.0, 1.0), vTex)).rgb;
  vec3 col = wx < 0.0 ? cWest : cEast;

  // Gentle 3D spherical lighting & subtle atmospheric limb
  vec3 normal = normalize(vec3(uv.x, uv.y, z));
  vec3 lightDir = normalize(vec3(-0.35, 0.38, 0.85));
  float diff = 0.84 + 0.22 * max(0.0, dot(normal, lightDir));
  float rim = pow(1.0 - z, 3.4);
  col *= diff;
  col = mix(col, vec3(0.76, 0.85, 0.94), rim * 0.20);
  col *= 1.0 - rim * 0.22;

  gl_FragColor = vec4(col * aa, aa);
}
`;

function compileShader(gl, type, src) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createReliefGlContext(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true
  });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, RELIEF_VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, RELIEF_FRAG_SRC);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  const posLoc = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  return {
    gl,
    program,
    buf,
    vs,
    fs,
    texWest: null,
    texEast: null,
    uniforms: {
      res: gl.getUniformLocation(program, 'u_res'),
      dpr: gl.getUniformLocation(program, 'u_dpr'),
      center: gl.getUniformLocation(program, 'u_center'),
      radius: gl.getUniformLocation(program, 'u_radius'),
      rot: gl.getUniformLocation(program, 'u_rot'),
      texWest: gl.getUniformLocation(program, 'u_texWest'),
      texEast: gl.getUniformLocation(program, 'u_texEast')
    }
  };
}

function uploadPowerOfTwoTexture(gl, img) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  const aniso =
    gl.getExtension('EXT_texture_filter_anisotropic') ||
    gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic') ||
    gl.getExtension('MOZ_EXT_texture_filter_anisotropic');
  if (aniso) {
    const maxAniso = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    gl.texParameterf(
      gl.TEXTURE_2D,
      aniso.TEXTURE_MAX_ANISOTROPY_EXT,
      Math.min(4, maxAniso || 1)
    );
  }
  return tex;
}

function plateUrl(path) {
  return path?.startsWith('/') && typeof __BUILD_ID__ !== 'undefined'
    ? `${path}?v=${__BUILD_ID__}`
    : path;
}

export function isSymbolicLocation(loc) {
  return Boolean(loc?.approximate ?? loc?.isSymbolic ?? loc?.precision === 'symbolic');
}

export function formatCoords(lat, lng) {
  if (lat == null || lng == null) return '';
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lng >= 0 ? 'E' : language === 'en' ? 'W' : 'V';
  const fmt = (n) => Math.abs(n).toFixed(4).replace(/(\.\d{2,}?)0+$/, '$1');
  return `${fmt(lat)}° ${ns}, ${fmt(lng)}° ${ew}`;
}

export function normalizeGeoEntries(entries, resolveImage) {
  return (entries || [])
    .map((entry) => {
      const loc = entry?.location;
      const lat =
        loc?.lat != null
          ? Number(loc.lat)
          : Array.isArray(entry?.coords)
            ? Number(entry.coords[0])
            : entry?.lat != null
              ? Number(entry.lat)
              : null;
      const lng =
        loc?.lng != null
          ? Number(loc.lng)
          : Array.isArray(entry?.coords)
            ? Number(entry.coords[1])
            : entry?.lng != null
              ? Number(entry.lng)
              : null;
      if (lat == null || lng == null || Number.isNaN(lat) || Number.isNaN(lng)) {
        return null;
      }
      const symbolic = isSymbolicLocation(loc);
      return {
        id: entry.id,
        order: entry.order,
        era: entry.era,
        title: entry.title,
        category: entry.category,
        region: entry.region,
        thumb: entry.media?.src ? resolveImage(entry.media.src) : null,
        thumbAlt: entry.media?.alt || entry.title,
        lat,
        lng,
        placeName:
          language === 'en' && loc?.nameEn
            ? loc.nameEn
            : loc?.name || entry.region || entry.title,
        approximate: symbolic,
        note: language === 'en' && loc?.noteEn ? loc.noteEn : loc?.note || ''
      };
    })
    .filter(Boolean);
}

function projectPoint(latDeg, lngDeg, rotLatRad, rotLngRad) {
  const phi = latDeg * DEG2RAD;
  const dLam = lngDeg * DEG2RAD - rotLngRad;
  const sinPhi = Math.sin(phi);
  const cosPhi = Math.cos(phi);
  const cosDLam = Math.cos(dLam);
  const sinRotLat = Math.sin(rotLatRad);
  const cosRotLat = Math.cos(rotLatRad);
  const x = cosPhi * Math.sin(dLam);
  const y = cosRotLat * sinPhi - sinRotLat * cosPhi * cosDLam;
  const z = sinRotLat * sinPhi + cosRotLat * cosPhi * cosDLam;
  return [x, y, z];
}

function projectRingVertex(lam, sinPhi, cosPhi, sinRotLat, cosRotLat, rotLngRad) {
  const dLam = lam - rotLngRad;
  const cosDLam = Math.cos(dLam);
  const x = cosPhi * Math.sin(dLam);
  const y = cosRotLat * sinPhi - sinRotLat * cosPhi * cosDLam;
  const z = sinRotLat * sinPhi + cosRotLat * cosPhi * cosDLam;
  return [x, y, z];
}

function horizonIntersect(a, b) {
  const dz = b[2] - a[2];
  const t = Math.abs(dz) < 1e-9 ? 0.5 : -a[2] / dz;
  const x = a[0] + t * (b[0] - a[0]);
  const y = a[1] + t * (b[1] - a[1]);
  const len = Math.hypot(x, y) || 1;
  return [x / len, y / len, 0];
}

function traceClippedRing(ctx, projected, cx, cy, R) {
  const n = projected.length;
  let anyFront = false;
  let allFront = true;
  for (let i = 0; i < n; i++) {
    const z = projected[i][2];
    if (z > 0) anyFront = true;
    if (z < 0) allFront = false;
  }
  if (!anyFront) return false;

  if (allFront) {
    ctx.moveTo(cx + projected[0][0] * R, cy - projected[0][1] * R);
    for (let i = 1; i < n; i++) {
      ctx.lineTo(cx + projected[i][0] * R, cy - projected[i][1] * R);
    }
    ctx.closePath();
    return true;
  }

  // Ring crosses the horizon: split into front-hemisphere segments.
  const segments = [];
  let startIdx = 0;
  while (startIdx < n && projected[startIdx][2] >= 0) startIdx++;
  if (startIdx === n) return false;

  let current = null;
  for (let step = 0; step < n; step++) {
    const i = (startIdx + step) % n;
    const j = (i + 1) % n;
    const a = projected[i];
    const b = projected[j];
    const aIn = a[2] >= 0;
    const bIn = b[2] >= 0;

    if (!aIn && bIn) {
      const entry = horizonIntersect(a, b);
      current = [entry, b];
    } else if (aIn && bIn) {
      if (current) current.push(b);
    } else if (aIn && !bIn) {
      const exit = horizonIntersect(a, b);
      if (current) {
        current.push(exit);
        segments.push(current);
        current = null;
      }
    }
  }
  if (current && current.length >= 2) {
    segments.push(current);
  }
  if (!segments.length) return false;

  for (const seg of segments) {
    const first = seg[0];
    ctx.moveTo(cx + first[0] * R, cy - first[1] * R);
    for (let k = 1; k < seg.length; k++) {
      ctx.lineTo(cx + seg[k][0] * R, cy - seg[k][1] * R);
    }
    // Close segment along the shortest horizon arc back to its own entry point.
    // Canvas y axis points down, so screen angle is atan2(-y, x).
    const last = seg[seg.length - 1];
    const aEnd = Math.atan2(-last[1], last[0]);
    const aStart = Math.atan2(-first[1], first[0]);
    let diff = aStart - aEnd;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    ctx.arc(cx, cy, R, aEnd, aStart, diff < 0);
    ctx.closePath();
  }
  return true;
}

function greatCircleArc(aLat, aLng, bLat, bLng, steps = 36) {
  const toUnit = (lat, lng) => {
    const phi = lat * DEG2RAD;
    const lam = lng * DEG2RAD;
    return [Math.cos(phi) * Math.cos(lam), Math.cos(phi) * Math.sin(lam), Math.sin(phi)];
  };
  const va = toUnit(aLat, aLng);
  const vb = toUnit(bLat, bLng);
  const dot = Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let x;
    let y;
    let z;
    if (sinOmega < 1e-5) {
      x = va[0] + t * (vb[0] - va[0]);
      y = va[1] + t * (vb[1] - va[1]);
      z = va[2] + t * (vb[2] - va[2]);
    } else {
      const wa = Math.sin((1 - t) * omega) / sinOmega;
      const wb = Math.sin(t * omega) / sinOmega;
      x = wa * va[0] + wb * vb[0];
      y = wa * va[1] + wb * vb[1];
      z = wa * va[2] + wb * vb[2];
    }
    const len = Math.hypot(x, y, z) || 1;
    const lat = Math.asin(Math.max(-1, Math.min(1, z / len))) * RAD2DEG;
    const lng = Math.atan2(y / len, x / len) * RAD2DEG;
    pts.push([lat, lng]);
  }
  return pts;
}

function shortestLngDelta(from, to) {
  let d = to - from;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

function OrthographicGlobe({ geoEntries, activeEntry, showRoute, onGroup, onSelectEntry, focusSeq = 0 }) {
  const wrapRef = useRef(null);
  const glCanvasRef = useRef(null);
  const glStateRef = useRef(null);
  const glReadyRef = useRef(false);
  const canvasRef = useRef(null);
  const viewRef = useRef({
    lat: Math.max(-55, Math.min(62, (activeEntry?.lat ?? 30) - 6)),
    lng: activeEntry?.lng ?? 12,
    zoom: 1.0
  });
  const animRef = useRef(null);
  const pinsScreenRef = useRef([]);
  const dragRef = useRef(null);
  const pointersRef = useRef(new Map());
  const pinchRef = useRef(null);
  const [zoomUi, setZoomUi] = useState(1.0);
  const [dragging, setDragging] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [reliefLoaded, setReliefLoaded] = useState(false);

  const drawGlRef = useRef(null);
  drawGlRef.current = (width, height, dpr, cx, cy, R, rotLatRad, rotLngRad) => {
    const state = glStateRef.current;
    const glCanvas = glCanvasRef.current;
    if (!state || !glCanvas || !glReadyRef.current) return false;
    const { gl, uniforms, texWest, texEast } = state;

    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (glCanvas.width !== targetW || glCanvas.height !== targetH) {
      glCanvas.width = targetW;
      glCanvas.height = targetH;
    }
    gl.viewport(0, 0, targetW, targetH);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.uniform2f(uniforms.res, width, height);
    gl.uniform1f(uniforms.dpr, dpr);
    gl.uniform2f(uniforms.center, cx, cy);
    gl.uniform1f(uniforms.radius, R);
    gl.uniform2f(uniforms.rot, rotLatRad, rotLngRad);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texWest);
    gl.uniform1i(uniforms.texWest, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texEast);
    gl.uniform1i(uniforms.texEast, 1);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return true;
  };

  const drawRef = useRef(null);
  drawRef.current = () => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    if (!width || !height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const zoom = viewRef.current.zoom;
    const cx = width / 2;
    const cy = height / 2;
    const baseR = Math.min(width, height) * 0.405;
    const R = baseR * zoom;
    const rotLatRad = viewRef.current.lat * DEG2RAD;
    const rotLngRad = viewRef.current.lng * DEG2RAD;
    const sinRotLat = Math.sin(rotLatRad);
    const cosRotLat = Math.cos(rotLatRad);

    // Intersection bounding box so ocean/limb gradients stay fast at 12x zoom
    const bx0 = Math.max(0, cx - R);
    const by0 = Math.max(0, cy - R);
    const bw = Math.max(0, Math.min(width, cx + R) - bx0);
    const bh = Math.max(0, Math.min(height, cy + R) - by0);

    // Render WebGL physical relief sphere underneath (falls back to 2D vector globe while loading)
    const hasGlRelief = drawGlRef.current?.(width, height, dpr, cx, cy, R, rotLatRad, rotLngRad);

    // Subtle soft shadow behind globe when rim is inside viewport
    if (zoom < 2.2) {
      const shadowGrad = ctx.createRadialGradient(cx, cy + R * 0.08, R * 0.72, cx, cy, R * 1.14);
      shadowGrad.addColorStop(0, 'rgba(13, 28, 46, 0.24)');
      shadowGrad.addColorStop(1, 'rgba(13, 28, 46, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.14, 0, Math.PI * 2);
      ctx.fill();
    }

    // Clip to sphere disk
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    if (!hasGlRelief) {
      // Fallback: deep slate-navy ocean shading
      const ocean = ctx.createRadialGradient(
        cx - R * 0.28,
        cy - R * 0.3,
        R * 0.08,
        cx,
        cy,
        R * 1.04
      );
      ocean.addColorStop(0, '#274c73');
      ocean.addColorStop(0.58, '#162f4b');
      ocean.addColorStop(1, '#0d1d30');
      ctx.fillStyle = ocean;
      ctx.fillRect(bx0, by0, bw, bh);
    }

    // Adaptive graticule lines: 20 deg (<2.5x), 10 deg (<5.5x), 5 deg (>=5.5x)
    const gratStep = zoom >= 5.5 ? 5 : zoom >= 2.5 ? 10 : 20;
    const sampleStep = zoom >= 5.5 ? 1 : 3;
    ctx.lineWidth = zoom >= 4 ? 0.65 : 0.8;
    for (let lat = -80; lat <= 80; lat += gratStep) {
      if (zoom < 2.5 && Math.abs(lat) > 60) continue;
      ctx.strokeStyle = hasGlRelief
        ? lat === 0
          ? 'rgba(255, 244, 214, 0.42)'
          : 'rgba(255, 250, 240, 0.2)'
        : lat === 0
          ? 'rgba(213, 190, 144, 0.34)'
          : 'rgba(213, 190, 144, 0.14)';
      ctx.beginPath();
      let drawing = false;
      for (let lng = -180; lng <= 180; lng += sampleStep) {
        const [x, y, z] = projectPoint(lat, lng, rotLatRad, rotLngRad);
        if (z >= 0) {
          const sx = cx + x * R;
          const sy = cy - y * R;
          if (!drawing) {
            ctx.moveTo(sx, sy);
            drawing = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          drawing = false;
        }
      }
      ctx.stroke();
    }
    for (let lng = -180; lng < 180; lng += gratStep) {
      ctx.strokeStyle = hasGlRelief
        ? lng === 0
          ? 'rgba(255, 244, 214, 0.34)'
          : 'rgba(255, 250, 240, 0.18)'
        : lng === 0
          ? 'rgba(213, 190, 144, 0.26)'
          : 'rgba(213, 190, 144, 0.13)';
      ctx.beginPath();
      let drawing = false;
      for (let lat = -84; lat <= 84; lat += sampleStep) {
        const [x, y, z] = projectPoint(lat, lng, rotLatRad, rotLngRad);
        if (z >= 0) {
          const sx = cx + x * R;
          const sy = cy - y * R;
          if (!drawing) {
            ctx.moveTo(sx, sy);
            drawing = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          drawing = false;
        }
      }
      ctx.stroke();
    }

    if (!hasGlRelief) {
      // Fallback: continents in warm museum parchment (evenodd keeps inland seas/lakes blue)
      ctx.fillStyle = '#ebe0c7';
      ctx.strokeStyle = '#9a7840';
      ctx.lineWidth = Math.max(0.7, Math.min(1.25, 0.8 + (zoom - 1) * 0.04));
      ctx.beginPath();
      for (const ring of LAND_RINGS) {
        const projected = new Array(ring.length);
        for (let i = 0; i < ring.length; i++) {
          const [lam, sinPhi, cosPhi] = ring[i];
          projected[i] = projectRingVertex(lam, sinPhi, cosPhi, sinRotLat, cosRotLat, rotLngRad);
        }
        traceClippedRing(ctx, projected, cx, cy, R);
      }
      ctx.fill('evenodd');
      ctx.stroke();
    } else if (zoom >= 4.0) {
      // Subtle vector coastline accent at high zoom over the relief texture
      ctx.strokeStyle = 'rgba(22, 43, 68, 0.28)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (const ring of LAND_RINGS) {
        const projected = new Array(ring.length);
        for (let i = 0; i < ring.length; i++) {
          const [lam, sinPhi, cosPhi] = ring[i];
          projected[i] = projectRingVertex(lam, sinPhi, cosPhi, sinRotLat, cosRotLat, rotLngRad);
        }
        traceClippedRing(ctx, projected, cx, cy, R);
      }
      ctx.stroke();
    }

    // Great-circle dashed brass track between milestones (when > 1)
    if (showRoute && geoEntries.length > 1) {
      ctx.save();
      ctx.strokeStyle = 'rgba(184, 64, 34, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      for (let i = 0; i < geoEntries.length - 1; i++) {
        const a = geoEntries[i];
        const b = geoEntries[i + 1];
        const arc = greatCircleArc(a.lat, a.lng, b.lat, b.lng, 40);
        ctx.beginPath();
        let drawing = false;
        for (const [lat, lng] of arc) {
          const [x, y, z] = projectPoint(lat, lng, rotLatRad, rotLngRad);
          if (z >= 0) {
            const sx = cx + x * R;
            const sy = cy - y * R;
            if (!drawing) {
              ctx.moveTo(sx, sy);
              drawing = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            drawing = false;
          }
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Gentle atmosphere inner rim (fallback only; WebGL shader renders its own rim lighting)
    if (!hasGlRelief) {
      const limb = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R);
      limb.addColorStop(0, 'rgba(13, 28, 46, 0)');
      limb.addColorStop(1, 'rgba(7, 16, 28, 0.42)');
      ctx.fillStyle = limb;
      ctx.fillRect(bx0, by0, bw, bh);
    }
    ctx.restore();

    // Antique brass outer bezel ring + cardinal ticks (only needed while rim is near viewport)
    if (zoom < 2.2) {
      ctx.strokeStyle = '#b08b4f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(176, 139, 79, 0.55)';
      ctx.lineWidth = 1;
      for (let deg = 0; deg < 360; deg += 30) {
        const a = deg * DEG2RAD;
        const tick = deg % 90 === 0 ? 7 : 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (R + 2), cy + Math.sin(a) * (R + 2));
        ctx.lineTo(cx + Math.cos(a) * (R + 2 + tick), cy + Math.sin(a) * (R + 2 + tick));
        ctx.stroke();
      }
    }

    // Milestone pins (cull off-screen pins when zoomed in)
    const visiblePins = [];
    for (const entry of geoEntries) {
      const [x, y, z] = projectPoint(entry.lat, entry.lng, rotLatRad, rotLngRad);
      if (z <= -0.02) continue;
      const sx = cx + x * R;
      const sy = cy - y * R;
      if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) continue;
      const isActive = entry.id === activeEntry?.id;
      const isHovered = entry.id === hoveredId;
      visiblePins.push({ entry, sx, sy, z, isActive, isHovered });
    }
    // Draw inactive first, active on top
    const pins = groupPins(visiblePins, 34);
    pins.sort((a, b) => (a.isActive ? 1 : b.isActive ? -1 : a.z - b.z));

    for (const pin of pins) {
      const { entry, sx, sy, isActive, isHovered } = pin;
      const grouped = pin.members.length > 1;
      const r = grouped ? 14 : isActive ? 12 : isHovered ? 10 : 8.5;

      if (isActive) {
        ctx.fillStyle = 'rgba(184, 64, 34, 0.25)';
        ctx.beginPath();
        ctx.arc(sx, sy, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(213, 190, 144, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sx, sy, 16, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = isActive ? '#b84022' : grouped ? '#196459' : '#162b44';
      ctx.strokeStyle = isActive ? '#fffaf0' : '#d5be90';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fffaf0';
      ctx.font = `700 ${isActive ? 11 : 9.5}px Inter, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(grouped ? '×' + pin.members.length : String(entry.order ?? '•'), sx, sy + 0.5);

      if (isActive || isHovered) {
        const tag = grouped && !isActive ? tr('Grup de repere') : `${entry.order != null ? `#${entry.order} · ` : ''}${entry.era || entry.placeName}`;
        ctx.font = '600 11.5px Inter, system-ui, sans-serif';
        const textW = ctx.measureText(tag).width;
        const padX = 9;
        const boxW = textW + padX * 2;
        const boxH = 22;
        let bx = sx - boxW / 2;
        let by = sy - 42;
        if (bx < 8) bx = 8;
        if (bx + boxW > width - 8) bx = width - boxW - 8;
        if (by < 8) by = sy + 20;

        ctx.fillStyle = 'rgba(22, 43, 68, 0.93)';
        ctx.strokeStyle = '#d5be90';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, 999);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fffaf0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tag, bx + boxW / 2, by + boxH / 2 + 0.5);
      }
    }

    pinsScreenRef.current = pins;
  };

  const flyTo = useCallback((targetLat, targetLng, targetZoom) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const startLat = viewRef.current.lat;
    const startLng = viewRef.current.lng;
    const startZoom = viewRef.current.zoom;
    const clampedLat = Math.max(-72, Math.min(72, targetLat));
    const dLng = shortestLngDelta(startLng, targetLng);
    const nextZoom =
      targetZoom != null
        ? Math.max(MIN_GLOBE_ZOOM, Math.min(MAX_GLOBE_ZOOM, targetZoom))
        : startZoom;
    const duration = 560;
    const t0 = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      viewRef.current = {
        lat: startLat + (clampedLat - startLat) * ease,
        lng: startLng + dLng * ease,
        zoom: startZoom + (nextZoom - startZoom) * ease
      };
      drawRef.current?.();
      if (p < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setZoomUi(nextZoom);
        animRef.current = null;
      }
    };
    animRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const glCanvas = glCanvasRef.current;
    if (!glCanvas) return;
    let alive = true;
    const state = createReliefGlContext(glCanvas);
    if (!state) return;
    glStateRef.current = state;

    const loadImg = (src) =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = plateUrl(src);
      });

    Promise.all([
      loadImg('/istoria-lumii/images/earth-relief-west.jpg'),
      loadImg('/istoria-lumii/images/earth-relief-east.jpg')
    ])
      .then(([westImg, eastImg]) => {
        if (!alive) return;
        state.texWest = uploadPowerOfTwoTexture(state.gl, westImg);
        state.texEast = uploadPowerOfTwoTexture(state.gl, eastImg);
        glReadyRef.current = true;
        setReliefLoaded(true);
        drawRef.current?.();
      })
      .catch(() => {
        // Keep clean 2D vector globe fallback on load error
      });

    return () => {
      alive = false;
      glReadyRef.current = false;
      const { gl, texWest, texEast, buf, program, vs, fs } = state;
      if (texWest) gl.deleteTexture(texWest);
      if (texEast) gl.deleteTexture(texEast);
      if (buf) gl.deleteBuffer(buf);
      if (program) gl.deleteProgram(program);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      glStateRef.current = null;
    };
  }, []);

  useEffect(() => {
    drawRef.current?.();
  }, [geoEntries, activeEntry?.id, hoveredId, showRoute]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ro = new ResizeObserver(() => drawRef.current?.());
    ro.observe(wrap);

    const onWheel = (e) => {
      e.preventDefault();
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
      const next = Math.max(
        MIN_GLOBE_ZOOM,
        Math.min(MAX_GLOBE_ZOOM, viewRef.current.zoom * Math.exp(-e.deltaY * 0.0014))
      );
      viewRef.current.zoom = next;
      setZoomUi(next);
      drawRef.current?.();
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });

    drawRef.current?.();
    return () => {
      ro.disconnect();
      canvas.removeEventListener('wheel', onWheel);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const prevActiveIdRef = useRef(activeEntry?.id);
  useEffect(() => {
    if (activeEntry && activeEntry.id !== prevActiveIdRef.current) {
      prevActiveIdRef.current = activeEntry.id;
      const latOffset = 6 / (viewRef.current.zoom * viewRef.current.zoom);
      flyTo(Math.max(-55, Math.min(62, activeEntry.lat - latOffset)), activeEntry.lng);
    }
  }, [activeEntry, flyTo]);

  useEffect(() => {
    if (focusSeq > 0 && activeEntry) {
      prevActiveIdRef.current = activeEntry.id;
      flyTo(activeEntry.lat, activeEntry.lng, Math.max(viewRef.current.zoom, FOCUS_GLOBE_ZOOM));
    }
  }, [focusSeq, activeEntry, flyTo]);

  const handlePointerDown = (e) => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    const rect = canvasRef.current.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    pointersRef.current.set(e.pointerId, { x: lx, y: ly });
    canvasRef.current.setPointerCapture?.(e.pointerId);

    if (pointersRef.current.size === 2) {
      const [p1, p2] = [...pointersRef.current.values()];
      pinchRef.current = {
        startDist: Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1,
        startZoom: viewRef.current.zoom
      };
      dragRef.current = null;
      return;
    }

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startLat: viewRef.current.lat,
      startLng: viewRef.current.lng,
      moved: false
    };
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    if (pointersRef.current.has(e.pointerId)) {
      pointersRef.current.set(e.pointerId, { x: lx, y: ly });
    }

    if (pinchRef.current && pointersRef.current.size >= 2) {
      const [p1, p2] = [...pointersRef.current.values()];
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      const next = Math.max(
        MIN_GLOBE_ZOOM,
        Math.min(MAX_GLOBE_ZOOM, pinchRef.current.startZoom * (dist / pinchRef.current.startDist))
      );
      viewRef.current.zoom = next;
      setZoomUi(next);
      drawRef.current?.();
      return;
    }

    if (!dragRef.current) {
      let closest = null;
      let bestDist = 18;
      for (const p of pinsScreenRef.current) {
        const d = Math.hypot(lx - p.sx, ly - p.sy);
        if (d <= bestDist) {
          bestDist = d;
          closest = p;
        }
      }
      setHoveredId(closest ? closest.entry.id : null);
      return;
    }

    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) >= 6) dragRef.current.moved = true;

    const sensitivity = 0.34 / viewRef.current.zoom;
    viewRef.current.lng = dragRef.current.startLng - dx * sensitivity;
    viewRef.current.lat = Math.max(-75, Math.min(75, dragRef.current.startLat + dy * sensitivity));
    drawRef.current?.();
  };

  const handlePointerUp = (e) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchRef.current = null;
    }
    const drag = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    if (!drag || drag.moved) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    let closest = null;
    let bestDist = 20;
    for (const p of pinsScreenRef.current) {
      const d = Math.hypot(lx - p.sx, ly - p.sy);
      if (d <= bestDist) {
        bestDist = d;
        closest = p;
      }
    }
    if (closest?.members.length > 1) {
      const zoom = Math.min(MAX_GLOBE_ZOOM, viewRef.current.zoom * 2.5);
      onGroup(closest.members, zoom > viewRef.current.zoom
        ? () => flyTo(closest.entry.lat, closest.entry.lng, zoom)
        : null);
    } else if (closest) {
      onSelectEntry(closest.entry.id);
    }
  };

  const handleDoubleClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    const hit = pinsScreenRef.current.find((p) => Math.hypot(lx - p.sx, ly - p.sy) <= 22);
    const nextZoom = Math.min(MAX_GLOBE_ZOOM, viewRef.current.zoom * 1.85);
    if (hit) {
      flyTo(hit.entry.lat, hit.entry.lng, nextZoom);
    } else {
      flyTo(viewRef.current.lat, viewRef.current.lng, nextZoom);
    }
  };

  const adjustZoom = (factor) => {
    const next = Math.max(
      MIN_GLOBE_ZOOM,
      Math.min(MAX_GLOBE_ZOOM, Math.round(viewRef.current.zoom * factor * 100) / 100)
    );
    flyTo(viewRef.current.lat, viewRef.current.lng, next);
  };

  const viewWorld = () => {
    flyTo(22, activeEntry?.lng ?? 12, 1.0);
  };

  const zoomToActive = () => {
    if (!activeEntry) return;
    flyTo(activeEntry.lat, activeEntry.lng, FOCUS_GLOBE_ZOOM);
  };

  return (
    <div ref={wrapRef} className="wh-globe-stage">
      <canvas ref={glCanvasRef} className="wh-globe-gl" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className={`wh-globe-canvas${dragging ? ' is-dragging' : ''}${hoveredId ? ' is-pointer' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={handleDoubleClick}
        onPointerCancel={(e) => {
          pointersRef.current.delete(e.pointerId);
          pinchRef.current = null;
          dragRef.current = null;
          setDragging(false);
        }}
        onPointerLeave={() => {
          if (!dragRef.current) setHoveredId(null);
        }}
        aria-label={tr('Glob 3D')}
      />
      <div className="wh-map-controls">
        <span className="wh-zoom-badge" aria-live="polite">
          {zoomUi.toFixed(1)}×
        </span>
        <button
          type="button"
          onClick={() => adjustZoom(1.45)}
          disabled={zoomUi >= MAX_GLOBE_ZOOM - 0.05}
          aria-label={tr('Mărește')}
          title={tr('Mărește')}
        >
          <Plus size={15} />
        </button>
        <button
          type="button"
          onClick={() => adjustZoom(1 / 1.45)}
          disabled={zoomUi <= MIN_GLOBE_ZOOM + 0.02}
          aria-label={tr('Micșorează')}
          title={tr('Micșorează')}
        >
          <Minus size={15} />
        </button>
        <button type="button" className="wh-map-ctrl-label" onClick={viewWorld}>
          <Globe size={14} />
          <span>{tr('Toată lumea')}</span>
        </button>
        {activeEntry && (
          <button type="button" className="wh-map-ctrl-label" onClick={zoomToActive}>
            <LocateFixed size={14} />
            <span>{tr('Zoom pe reper')}</span>
          </button>
        )}
      </div>
      <p className="wh-globe-hint">
        {tr('Trage pentru a roti · rotița sau +/− pentru zoom (până la 12×)')}
      </p>
      {reliefLoaded && (
        <span className="wh-relief-credit">Relief: US National Park Service · Natural Earth</span>
      )}
    </div>
  );
}

function ReliefLeafletMap({ geoEntries, activeEntry, showRoute, onGroup, onSelectEntry }) {
  const containerRef = useRef(null);
  const stateRef = useRef(null);
  const groupRef = useRef(onGroup);
  groupRef.current = onGroup;
  const routeRef = useRef(showRoute);
  routeRef.current = showRoute;
  const selectRef = useRef(onSelectEntry);
  selectRef.current = onSelectEntry;
  const activeRef = useRef(activeEntry);
  activeRef.current = activeEntry;
  const entriesRef = useRef(geoEntries);
  entriesRef.current = geoEntries;

  const drawMarkers = useCallback(() => {
    const s = stateRef.current;
    if (!s) return;
    const { L, layer, map } = s;
    layer.clearLayers();
    const list = entriesRef.current;
    const cur = activeRef.current;

    if (routeRef.current && list.length > 1) {
      const coords = list.map((e) => [e.lat, e.lng]);
      L.polyline(coords, {
        color: '#b84022',
        weight: 2,
        opacity: 0.72,
        dashArray: '6 6',
        interactive: false
      }).addTo(layer);
    }

    const projected = list.map((entry) => {
      const { x, y } = map.latLngToLayerPoint([entry.lat, entry.lng]);
      return { entry, sx: x, sy: y, isActive: entry.id === cur?.id };
    });
    for (const { entry, members, isActive } of groupPins(projected)) {
      const grouped = members.length > 1;
      const size = grouped || isActive ? 34 : 26;
      const label = grouped ? `×${members.length}` : entry.order ?? '•';
      const icon = L.divIcon({
        className: `wh-leaflet-pin${isActive ? ' is-active' : ''}${grouped ? ' is-cluster' : ''}`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        html: `<span>${label}</span>`
      });
      const marker = L.marker([entry.lat, entry.lng], {
        icon,
        title: grouped ? `${tr('Grup de repere')} ${label}` : `${entry.placeName} — ${entry.title}`,
        zIndexOffset: isActive ? 1000 : 100
      }).addTo(layer);
      marker.on('click', () => {
        if (!grouped) return selectRef.current(entry.id);
        const zoom = Math.min(map.getMaxZoom(), map.getZoom() + 2);
        groupRef.current(members, zoom > map.getZoom()
          ? () => map.flyTo([entry.lat, entry.lng], zoom)
          : null);
      });
    }
  }, []);

  useEffect(() => {
    let alive = true;
    import('leaflet').then(({ default: L }) => {
      if (!alive || !containerRef.current) return;
      const start = activeRef.current || entriesRef.current[0];
      const map = L.map(containerRef.current, {
        center: start ? [start.lat, start.lng] : [35, 15],
        zoom: start ? 6 : 2,
        minZoom: 2,
        maxZoom: 13,
        zoomControl: false,
        scrollWheelZoom: false,
        worldCopyJump: true,
        attributionControl: true
      });
      map.attributionControl.setPrefix(false);
      L.tileLayer(EARTH_TOPO_URL, {
        maxZoom: 16,
        attribution: 'Tiles © Esri, HERE, Garmin, Intermap, © OpenStreetMap'
      }).addTo(map);
      const layer = L.layerGroup().addTo(map);
      const observer = new ResizeObserver(() => map.invalidateSize());
      observer.observe(containerRef.current);
      stateRef.current = { L, map, layer, observer };
      map.on('zoomend', drawMarkers);
      drawMarkers();
    });
    return () => {
      alive = false;
      stateRef.current?.observer.disconnect();
      stateRef.current?.map.off('zoomend', drawMarkers);
      stateRef.current?.map.remove();
      stateRef.current = null;
    };
  }, [drawMarkers]);

  useEffect(drawMarkers, [geoEntries, activeEntry?.id, showRoute, drawMarkers]);

  useEffect(() => {
    if (stateRef.current && activeEntry) {
      const { map } = stateRef.current;
      map.flyTo([activeEntry.lat, activeEntry.lng], Math.max(map.getZoom(), 5), {
        duration: 0.6
      });
    }
  }, [activeEntry?.id]);

  const zoomIn = () => stateRef.current?.map.zoomIn();
  const zoomOut = () => stateRef.current?.map.zoomOut();
  const viewWorld = () => stateRef.current?.map.flyTo([25, 15], 2, { duration: 0.6 });
  const zoomToActive = () => {
    if (activeEntry && stateRef.current) {
      stateRef.current.map.flyTo([activeEntry.lat, activeEntry.lng], 9, { duration: 0.7 });
    }
  };

  return (
    <div className="wh-globe-stage wh-relief-stage">
      <div ref={containerRef} className="wh-relief-map" aria-label={tr('Hartă relief')} />
      <div className="wh-map-controls">
        <button type="button" onClick={zoomIn} aria-label={tr('Mărește')} title={tr('Mărește')}>
          <Plus size={15} />
        </button>
        <button
          type="button"
          onClick={zoomOut}
          aria-label={tr('Micșorează')}
          title={tr('Micșorează')}
        >
          <Minus size={15} />
        </button>
        <button type="button" className="wh-map-ctrl-label" onClick={viewWorld}>
          <Globe size={14} />
          <span>{tr('Toată lumea')}</span>
        </button>
        {activeEntry && (
          <button type="button" className="wh-map-ctrl-label" onClick={zoomToActive}>
            <LocateFixed size={14} />
            <span>{tr('Zoom pe reper')}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function WorldGlobeMap({
  epochId,
  entries,
  activeId,
  focusSeq = 0,
  onSelectEntry,
  onJumpToCard,
  resolveImage
}) {
  const [mode, setMode] = useState('globe');
  const [showRoute, setShowRoute] = useState(false);
  const [group, setGroup] = useState(null);
  const dialogRef = useRef(null);
  const openGroup = (members, zoom) => {
    setGroup({ members: [...members].sort((a, b) => a.order - b.order), zoom });
    dialogRef.current.showModal();
  };

  useEffect(() => {
    if (focusSeq > 0) setMode('globe');
  }, [focusSeq]);

  const geoEntries = useMemo(
    () => normalizeGeoEntries(entries, resolveImage),
    [entries, resolveImage]
  );

  if (!geoEntries.length) return null;

  const activeIdx = Math.max(
    0,
    geoEntries.findIndex((e) => e.id === activeId)
  );
  const activeEntry = geoEntries[activeIdx];
  const hasMultiple = geoEntries.length > 1;

  const stepMilestone = (delta) => {
    const nextIdx = (activeIdx + delta + geoEntries.length) % geoEntries.length;
    onSelectEntry(geoEntries[nextIdx].id);
  };

  return (
    <section id="wh-atlas" className="wh-atlas-section" aria-label={tr('Atlas geografic · Navigare prin repere')}>
      <div className="wh-atlas-header">
        <div>
          <small className="wh-atlas-eyebrow">
            {tr('Atlas geografic · Navigare prin repere')}
          </small>
        </div>

        <div className="sea-switch wh-atlas-switch" role="group" aria-label={tr('Mod hartă')}>
          <button
            type="button"
            aria-pressed={mode === 'globe'}
            onClick={() => setMode('globe')}
          >
            <Globe size={14} />
            <span>{tr('Glob 3D')}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'map'}
            onClick={() => setMode('map')}
          >
            <MapIcon size={14} />
            <span>{tr('Hartă relief')}</span>
          </button>
        </div>
      </div>

      {hasMultiple && (
        <div className="wh-atlas-options">
          <span>{tr('Apasă pe un grup (×) pentru a vedea reperele.')}</span>
          <label>
            <input type="checkbox" checked={showRoute} onChange={(e) => setShowRoute(e.target.checked)} />
            {tr('Traseu cronologic')}
          </label>
        </div>
      )}

      <dialog ref={dialogRef} className="wh-group-dialog" aria-label={tr('Alege un reper')}
        onClose={() => setGroup(null)}>
        <div className="wh-group-heading">
          <h3>{tr('Alege un reper')}</h3>
          <button type="button" aria-label={tr('Închide grupul')} onClick={() => dialogRef.current.close()}>
            ×
          </button>
        </div>
        {group?.members.map((entry) => (
          <button type="button" key={entry.id} aria-pressed={entry.id === activeEntry.id}
            onClick={() => {
              dialogRef.current.close();
              onSelectEntry(entry.id);
            }}>
            <strong>#{entry.order}</strong> {entry.title}
          </button>
        ))}
        {group?.zoom && (
          <button type="button" className="wh-group-zoom" onClick={() => {
            dialogRef.current.close();
            group.zoom();
          }}>
            <Plus size={16} /> {tr('Apropie grupul')}
          </button>
        )}
      </dialog>

      <div className="wh-atlas-body">
        {mode === 'globe' ? (
          <OrthographicGlobe
            key={epochId}
            onGroup={openGroup}
            showRoute={showRoute}
            geoEntries={geoEntries}
            activeEntry={activeEntry}
            focusSeq={focusSeq}
            onSelectEntry={onSelectEntry}
          />
        ) : (
          <ReliefLeafletMap
            key={epochId}
            onGroup={openGroup}
            showRoute={showRoute}
            geoEntries={geoEntries}
            activeEntry={activeEntry}
            onSelectEntry={onSelectEntry}
          />
        )}

        <aside className="wh-atlas-inspector">
          <div className="wh-atlas-nav">
            <span className="wh-atlas-counter">
              {activeIdx + 1} / {geoEntries.length}
            </span>
            {hasMultiple && (
              <div className="wh-atlas-arrows">
                <button
                  type="button"
                  onClick={() => stepMilestone(-1)}
                  aria-label={tr('Reperul anterior')}
                  title={tr('Reperul anterior')}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => stepMilestone(1)}
                  aria-label={tr('Reperul următor')}
                  title={tr('Reperul următor')}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {hasMultiple && (
            <div className="wh-atlas-pills" role="list">
              {geoEntries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  aria-pressed={entry.id === activeEntry.id}
                  onClick={() => onSelectEntry(entry.id)}
                  title={`${entry.order ?? ''} · ${entry.title}`}
                >
                  {entry.order ?? '•'}
                </button>
              ))}
            </div>
          )}

          {activeEntry.thumb && (
            <div className="wh-atlas-thumb">
              <img
                src={plateUrl(activeEntry.thumb)}
                alt={activeEntry.thumbAlt}
                width="1600"
                height="900"
                loading="lazy"
              />
            </div>
          )}

          <div className="wh-atlas-meta">
            {activeEntry.era && <span className="wh-era-badge">{activeEntry.era}</span>}
            {activeEntry.order != null && (
              <span className="wh-order-badge">
                {tr('Reperul')} {activeEntry.order}
              </span>
            )}
          </div>

          <h3>{activeEntry.title}</h3>

          <div className="wh-atlas-loc">
            <div className="wh-atlas-loc-title">
              <MapPin size={15} aria-hidden="true" />
              <strong>{activeEntry.placeName}</strong>
            </div>
            <div className="wh-atlas-loc-coords">
              <span>{formatCoords(activeEntry.lat, activeEntry.lng)}</span>
              <span className={`wh-atlas-loc-badge${activeEntry.approximate ? ' is-approx' : ''}`}>
                {activeEntry.approximate
                  ? tr('Locație simbolică')
                  : tr('Locație exactă')}
              </span>
            </div>
            {activeEntry.note && <p className="wh-atlas-note">{activeEntry.note}</p>}
          </div>

          <button
            type="button"
            className="wh-atlas-jump"
            onClick={() => onJumpToCard(activeEntry.id)}
          >
            {tr('Mergi la fișa reperului ↓')}
          </button>
        </aside>
      </div>
    </section>
  );
}
