import { tr } from '../i18n'
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, ImageOff } from 'lucide-react';
import { eras, imageFor } from '../data/bucuresti';

// Progress t: 0 = azi (2026), 0.5 = +300 (2326), 1 = +1000 (3026).
export const MARKS = [
  { t: 0, year: 2026, label: tr("Azi") },
  { t: 0.5, year: 2326, label: tr("+300 ani") },
  { t: 1, year: 3026, label: tr("+1000 ani") },
];
export const yearAt = t => Math.round(t <= 0.5 ? 2026 + 600 * t : 2326 + 1400 * (t - 0.5));
const PLAY_MS = 7000;
const ease = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2); // ease-in-out cubic

const sourcesFor = (place, era) => [imageFor(place.id, era), era === 'azi' && place.photo?.src].filter(Boolean);

// Resolves with the first source that loads (CORS-clean, so WebGL may use it), or null.
function loadImage(sources) {
  return new Promise(resolve => {
    const next = i => {
      if (i >= sources.length) return resolve(null);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => resolve(img));
      img.onerror = () => next(i + 1);
      img.src = sources[i];
    };
    next(0);
  });
}

const VERT = `attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;

// Two organic masks (one per stage) from domain-warped multi-octave simplex noise.
// Patches open first near the borders and along fine "cracks", then spread with a soft, mossy front.
const FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D A,B,C;
uniform vec3 asp;
uniform float view,t;
vec3 m3(vec3 x){return x-floor(x*(1./289.))*289.;}
vec2 m2(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 perm(vec3 x){return m3(((x*34.)+1.)*x);}
float sn(vec2 v){
  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=m2(i);
  vec3 p=perm(perm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
  vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.*dot(m,g);
}
float fbm(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*sn(q);q=q*2.03+17.1;a*=.5;}return s;}
float field(vec2 uv,vec2 seed){
  vec2 q=vec2(uv.x*view,uv.y)*2.4+seed;
  vec2 w=vec2(fbm(q*1.3+seed.yx),fbm(q*1.3-seed+4.7));
  float n=fbm(q+.55*w)*.62+.5;
  n+=.04*sn(q*9.);
  float e=min(min(uv.x,1.-uv.x)*view,min(uv.y,1.-uv.y));
  n-=.2*(1.-smoothstep(0.,.2,e));
  return clamp(n,0.,1.);
}
// The darker (greener, shadier) parts of the next picture take over a little earlier.
float mask(vec2 uv,float p,vec2 seed,vec3 next){
  const float w=.1;
  float n=clamp(field(uv,seed)+.16*(dot(next,vec3(.3,.59,.11))-.42),0.,1.);
  float th=mix(-w,1.+w,p);
  return 1.-smoothstep(th-w,th+w,n);
}
vec2 cover(vec2 uv,float ia){float r=ia/view;if(r>1.)uv.x=(uv.x-.5)/r+.5;else uv.y=(uv.y-.5)*r+.5;return uv;}
void main(){
  vec3 a=texture2D(A,cover(v,asp.x)).rgb,b=texture2D(B,cover(v,asp.y)).rgb,c=texture2D(C,cover(v,asp.z)).rgb;
  float m;vec3 col;
  if(t<.5){m=mask(v,t*2.,vec2(3.1,7.7),b);col=mix(a,b,m);}
  else{m=mask(v,t*2.-1.,vec2(11.3,2.9),c);col=mix(b,c,m);}
  float f=m*(1.-m)*4.;
  col=mix(col,col*vec3(.82,.92,.7),.25*f);
  gl_FragColor=vec4(col,1.);
}`;

function initGL(canvas, imgs) {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  ['A', 'B', 'C'].forEach((name, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, imgs[i]);
    gl.uniform1i(gl.getUniformLocation(prog, name), i);
  });
  gl.uniform3f(gl.getUniformLocation(prog, 'asp'), ...imgs.map(im => im.naturalWidth / im.naturalHeight));
  const uT = gl.getUniformLocation(prog, 't'), uView = gl.getUniformLocation(prog, 'view');
  return {
    draw(t) {
      const w = canvas.width, h = canvas.height;
      gl.viewport(0, 0, w, h);
      gl.uniform1f(uView, w / h);
      gl.uniform1f(uT, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

// Fallback (no WebGL, or a picture still missing): the three pictures stacked, faded with CSS opacity.
function Layer({ place, era, opacity }) {
  const sources = sourcesFor(place, era.id);
  const [step, setStep] = useState(0);
  const style = { opacity };
  if (step >= sources.length) {
    return <div className="bp-layer bp-missing" data-era={era.id} style={style}>
      <ImageOff size={26} /><b>{era.label}</b><span>{tr("Imagine în lucru")}</span>
      <code>public{sources[0].split('?')[0]}</code>
    </div>;
  }
  return <img className="bp-layer" style={style} src={sources[step]} alt={`${place.name}, ${era.label.toLowerCase()}`}
    draggable={false} onError={() => setStep(n => n + 1)} />;
}

export default function TimeLapse({ place, t, setT }) {
  const [mode, setMode] = useState('loading'); // loading | gl | css
  const [playing, setPlaying] = useState(false);
  const canvas = useRef(null), renderer = useRef(null), imgs = useRef(null), raf = useRef(0), tRef = useRef(t);
  tRef.current = t;

  // Preload all three pictures before anything moves, so the transition never flashes.
  useEffect(() => {
    let live = true;
    setMode('loading');
    Promise.all(eras.map(e => loadImage(sourcesFor(place, e.id)))).then(list => {
      if (!live) return;
      imgs.current = list;
      setMode(list.every(Boolean) && window.WebGLRenderingContext ? 'gl' : 'css');
    });
    return () => { live = false; };
  }, [place.id]);

  useEffect(() => {
    if (mode !== 'gl') return;
    const c = canvas.current;
    try { renderer.current = initGL(c, imgs.current); } catch (err) { console.warn('TimeLapse WebGL:', err); }
    if (!renderer.current) { setMode('css'); return; }
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.min(Math.round(c.clientWidth * dpr), 1920);
      c.width = w;
      c.height = Math.round(w * 9 / 16);
      renderer.current?.draw(tRef.current);
    };
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    fit();
    return () => { ro.disconnect(); renderer.current?.dispose(); renderer.current = null; };
  }, [mode]);

  useEffect(() => { renderer.current?.draw(t); }, [t, mode]);

  const stop = useCallback(() => { cancelAnimationFrame(raf.current); setPlaying(false); }, []);
  useEffect(() => stop, [stop]);

  const animate = (to, ms, isPlay) => {
    cancelAnimationFrame(raf.current);
    const from = tRef.current, start = performance.now();
    if (ms <= 0 || from === to) { setT(to); return; }
    setPlaying(isPlay);
    const tick = now => {
      const k = Math.min(1, (now - start) / ms);
      setT(from + (to - from) * ease(k));
      if (k < 1) raf.current = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf.current = requestAnimationFrame(tick);
  };
  const play = () => {
    if (playing) return stop();
    if (tRef.current >= 1) { setT(0); tRef.current = 0; }
    animate(1, PLAY_MS * (1 - tRef.current), true);
  };

  const ended = t >= 1 && !playing;
  const year = yearAt(t);
  return <div className="bp-tl">
    <div className="bp-tl-view">
      {mode === 'gl'
        ? <canvas ref={canvas} className="bp-layer" role="img" aria-label={`${place.name} ${tr("în anul")} ${year}`} />
        : <>
          <Layer place={place} era={eras[0]} opacity={1} />
          <Layer place={place} era={eras[1]} opacity={mode === 'css' ? Math.min(1, t * 2) : 0} />
          <Layer place={place} era={eras[2]} opacity={mode === 'css' ? Math.max(0, t * 2 - 1) : 0} />
        </>}
      {mode === 'loading' && <span className="bp-tl-wait">{tr("Se încarcă…")}</span>}
      <span className="bp-tl-year" aria-live="off">{year}</span>
    </div>
    <div className="bp-tl-bar">
      <button className="bp-tl-play" onClick={play} disabled={mode === 'loading'}
        aria-label={playing ? tr("Pauză") : ended ? tr("Reia") : tr("Pornește")}>
        {playing ? <Pause size={18} /> : ended ? <RotateCcw size={18} /> : <Play size={18} />}
      </button>
      <div className="bp-tl-track">
        <input type="range" min="0" max="1000" step="1" value={Math.round(t * 1000)}
          aria-label={tr("Timp")} aria-valuetext={`${tr("anul")} ${year}`}
          style={{ '--p': t * 100 + '%' }}
          onPointerDown={stop} onChange={e => { stop(); setT(+e.target.value / 1000); }} />
        <div className="bp-tl-marks">
          {MARKS.map(m => <button key={m.t} style={{ left: m.t * 100 + '%' }}
            className={Math.abs(t - m.t) < 0.02 ? 'on' : ''}
            onClick={() => animate(m.t, 900, false)}>
            <b>{m.label}</b><span>{m.year}</span>
          </button>)}
        </div>
      </div>
    </div>
  </div>;
}
