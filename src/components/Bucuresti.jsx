import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, X, Leaf, MapPin, Maximize2, ImageOff } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './bucuresti.css';
import { places, eras, imageFor } from '../data/bucuresti';

const center = [44.4355, 26.1025];
const bounds = [[44.30, 25.92], [44.56, 26.28]];

function Picture({ place, era, className }) {
  // Try the local file first; for „Azi” fall back to the credited Wikimedia Commons photo.
  const sources = [imageFor(place.id, era.id), era.id === 'azi' && place.photo?.src].filter(Boolean);
  const [step, setStep] = useState(0);
  useEffect(() => setStep(0), [place.id, era.id]);
  if (step >= sources.length) {
    return <div className={'bp-missing ' + (className || '')} data-era={era.id}>
      <ImageOff size={26} />
      <b>{era.label}</b>
      <span>Imagine în lucru</span>
      <code>public{sources[0].split('?')[0]}</code>
    </div>;
  }
  return <img className={className} src={sources[step]} alt={`${place.name}, ${era.label.toLowerCase()}`}
    draggable={false} onError={() => setStep(n => n + 1)} />;
}

// Cross-fade: the future picture fades in over today's as you drag (anywhere on the picture or on the bar).
// When a place or era opens, it plays the change once on its own; touching it stops the animation.
function Compare({ place, before, after }) {
  const [pos, setPos] = useState(0);
  const box = useRef(null), anim = useRef(0);
  useEffect(() => {
    cancelAnimationFrame(anim.current);
    const start = performance.now(), wait = 500, run = 2600;
    setPos(0);
    const tick = now => {
      const t = Math.min(1, Math.max(0, (now - start - wait) / run));
      setPos(100 * (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2));
      if (t < 1) anim.current = requestAnimationFrame(tick);
    };
    anim.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(anim.current);
  }, [place.id, after.id]);
  const stop = () => cancelAnimationFrame(anim.current);
  const move = clientX => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, (clientX - r.left) / r.width * 100)));
  };
  const down = e => {
    stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    move(e.clientX);
  };
  return <div className="bp-fade">
    <div className="bp-compare" ref={box}
      onPointerDown={down} onPointerMove={e => e.buttons && move(e.clientX)}>
      <Picture place={place} era={before} className="bp-layer" />
      <div className="bp-after" style={{ opacity: pos / 100 }}>
        <Picture place={place} era={after} className="bp-layer" />
      </div>
      <span className="bp-tag bp-tag-l" style={{ opacity: 1 - pos / 100 }}>{before.label}</span>
      <span className="bp-tag bp-tag-r" style={{ opacity: .35 + .65 * pos / 100 }}>{after.label}</span>
    </div>
    <div className="bp-bar">
      <span>{before.short}</span>
      <input type="range" min="0" max="100" step="0.5" value={pos}
        aria-label={`Tranziție între ${before.label} și ${after.label}`}
        style={{ '--p': pos + '%' }}
        onPointerDown={stop} onKeyDown={stop} onChange={e => setPos(+e.target.value)} />
      <span>{after.short}</span>
    </div>
  </div>;
}

function Panel({ place, close }) {
  const [future, setFuture] = useState('1000');
  const dialog = useRef(null);
  const after = eras.find(e => e.id === future);
  const index = places.indexOf(place) + 1;
  return <aside className="bp-panel" aria-label={place.name}>
    <header>
      <span className="bp-num">{String(index).padStart(2, '0')}</span>
      <div>
        <small>{place.alias} · {place.built}</small>
        <h2>{place.name}</h2>
      </div>
      <button className="bp-x" onClick={close} aria-label="Închide"><X size={20} /></button>
    </header>
    <div className="bp-eras" role="tablist">
      {eras.slice(1).map(e => <button key={e.id} role="tab" aria-selected={future === e.id}
        className={future === e.id ? 'on' : ''} onClick={() => setFuture(e.id)}>{e.label}</button>)}
    </div>
    <Compare place={place} before={eras[0]} after={after} />
    <button className="bp-big" onClick={() => dialog.current.showModal()}><Maximize2 size={14} /> Ecran mare</button>
    {place.photo && <p className="bp-credit">Foto azi: <a href={place.photo.page} target="_blank" rel="noopener noreferrer">{place.photo.author}</a>, {place.photo.license}, Wikimedia Commons</p>}
    <div className="bp-text">
      <p><b>Azi.</b> {place.azi}</p>
      <p className="bp-future"><b>{after.label}.</b> {place[future]}</p>
    </div>
    <dialog ref={dialog} className="bp-dialog" onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div>
        <button className="bp-x" onClick={() => dialog.current.close()} aria-label="Închide"><X size={22} /></button>
        <Compare place={place} before={eras[0]} after={after} />
        <p>{place.name} · trage ca să treci de la azi la {after.label.toLowerCase()}</p>
      </div>
    </dialog>
  </aside>;
}

function SatMap({ current, pick, wild }) {
  const box = useRef(null), mapRef = useRef(null), markers = useRef({});
  const pickRef = useRef(pick); pickRef.current = pick;
  useEffect(() => {
    const map = L.map(box.current, {
      center, zoom: 13, minZoom: 11, maxZoom: 19, zoomSnap: .25, zoomDelta: .5,
      zoomControl: false, scrollWheelZoom: true, wheelPxPerZoomLevel: 110, wheelDebounceTime: 30,
      maxBounds: bounds, maxBoundsViscosity: 1, attributionControl: false,
    });
    mapRef.current = map;
    L.control.attribution({ prefix: false }).addAttribution(
      'Imagini satelitare © <a href="https://www.esri.com" target="_blank" rel="noopener noreferrer">Esri</a>, Maxar, Earthstar Geographics'
    ).addTo(map);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19, maxNativeZoom: 19, className: 'bp-sat', keepBuffer: 4,
    }).addTo(map);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19, className: 'bp-labels', pane: 'overlayPane',
    }).addTo(map);
    places.forEach((p, i) => {
      const icon = L.divIcon({
        className: 'bp-pin', iconSize: [34, 34], iconAnchor: [17, 17],
        html: `<span>${i + 1}</span><em>${p.name}</em>`,
      });
      markers.current[p.id] = L.marker(p.coords, { icon, title: p.name, riseOnHover: true })
        .on('click', () => pickRef.current(p)).addTo(map);
    });
    return () => map.remove();
  }, []);
  useEffect(() => {
    Object.entries(markers.current).forEach(([id, m]) => {
      m.getElement()?.classList.toggle('on', current?.id === id);
    });
    if (!current) return;
    // Center the place in the part of the map that the side panel (or bottom sheet on phones) leaves free.
    const map = mapRef.current, zoom = Math.max(map.getZoom(), 15), size = map.getSize();
    const phone = size.x <= 820;
    const shift = phone ? L.point(0, Math.min(size.y * .78, 620) / 2) : L.point(-Math.min(500, size.x - 28) / 2 - 7, 0);
    const target = map.unproject(map.project(current.coords, zoom).subtract(shift), zoom);
    map.flyTo(target, zoom, { duration: .8 });
  }, [current]);
  useEffect(() => { box.current.classList.toggle('bp-wild', wild); }, [wild]);
  return <div className="bp-map" ref={box} />;
}

export default function Bucuresti({ back }) {
  const [current, setCurrent] = useState(null);
  const [wild, setWild] = useState(false);
  useEffect(() => {
    const key = e => { if (e.key === 'Escape') setCurrent(null); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  return <div className="bp-page">
    <SatMap current={current} pick={setCurrent} wild={wild} />
    <div className="bp-top">
      <button className="bp-back" onClick={back}><ArrowLeft size={16} /> Kino Loy</button>
      <div className="bp-title">
        <small>ATLAS SPECULATIV</small>
        <h1>București post-apocaliptic</h1>
        <p>Orașul văzut din satelit. Alege un loc și trage de bară ca să vezi ce rămâne din el după sute și mii de ani de sălbăticie.</p>
      </div>
      <button className={'bp-wildbtn' + (wild ? ' on' : '')} onClick={() => setWild(w => !w)} aria-pressed={wild}>
        <Leaf size={15} /> {wild ? 'Harta sălbăticită' : 'Sălbăticește harta'}
      </button>
    </div>
    <nav className="bp-list" aria-label="Locuri">
      {places.map((p, i) => <button key={p.id} className={current?.id === p.id ? 'on' : ''} onClick={() => setCurrent(p)}>
        <span>{i + 1}</span>{p.name}
      </button>)}
    </nav>
    {current
      ? <Panel key={current.id} place={current} close={() => setCurrent(null)} />
      : <div className="bp-hint"><MapPin size={15} /> Apasă pe un punct de pe hartă. Rotița mouse-ului face zoom unde e cursorul.</div>}
  </div>;
}
