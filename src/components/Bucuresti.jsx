import { tr } from '../i18n'
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, X, Leaf, MapPin, Maximize2 } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './bucuresti.css';
import { places, eras } from '../data/bucuresti';
import TimeLapse from './TimeLapse';

const center = [44.4355, 26.1025];
const bounds = [[44.30, 25.92], [44.56, 26.28]];

function Panel({ place, close }) {
  const [t, setT] = useState(0);
  const [big, setBig] = useState(false);
  const dialog = useRef(null);
  const future = t < 0.75 ? '300' : '1000';
  const after = eras.find(e => e.id === future);
  const index = places.indexOf(place) + 1;
  useEffect(() => { if (big) dialog.current.showModal(); }, [big]);
  return <aside className="bp-panel" aria-label={place.name}>
    <header>
      <span className="bp-num">{String(index).padStart(2, '0')}</span>
      <div>
        <small>{place.alias} · {place.built}</small>
        <h2>{place.name}</h2>
      </div>
      <button className="bp-x" onClick={close} aria-label={tr("Închide")}><X size={20} /></button>
    </header>
    {!big && <TimeLapse place={place} t={t} setT={setT} />}
    <div className="bp-meta">
      {place.photo ? <p className="bp-credit">{tr("Foto azi:")} <a href={place.photo.page} target="_blank" rel="noopener noreferrer">{place.photo.author}</a>, {place.photo.license}, {place.photo.source || 'Wikimedia Commons'}</p> : <span />}
      <button className="bp-big" onClick={() => setBig(true)}><Maximize2 size={14} /> {tr("Ecran mare")}</button>
    </div>
    <div className="bp-text">
      <p className={t < 0.25 ? 'bp-now' : ''}><b>{tr("Azi.")}</b> {place.azi}</p>
      <p className={'bp-future' + (t >= 0.25 ? ' bp-now' : '')}><b>{after.label}.</b> {place[future]}</p>
    </div>
    <dialog ref={dialog} className="bp-dialog" onClose={() => setBig(false)}
      onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      {big && <div>
        <button className="bp-x" onClick={() => dialog.current.close()} aria-label={tr("Închide")}><X size={22} /></button>
        <TimeLapse place={place} t={t} setT={setT} />
        <p>{place.name}</p>
      </div>}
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
      tr("Imagini satelitare © <a href=\"https://www.esri.com\" target=\"_blank\" rel=\"noopener noreferrer\">Esri</a>, Maxar, Earthstar Geographics")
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
        <small>{tr("ATLAS SPECULATIV")}</small>
        <h1>{tr("București post-apocaliptic")}</h1>
        <p>{tr("Orașul văzut din satelit. Alege un loc și pornește timpul ca să vezi ce rămâne din el după sute și mii de ani de sălbăticie.")}</p>
      </div>
      <button className={'bp-wildbtn' + (wild ? ' on' : '')} onClick={() => setWild(w => !w)} aria-pressed={wild}>
        <Leaf size={15} /> {wild ? tr("Harta sălbăticită") : tr("Sălbăticește harta")}
      </button>
    </div>
    <nav className="bp-list" aria-label={tr("Locuri")}>
      {places.map((p, i) => <button key={p.id} className={current?.id === p.id ? 'on' : ''} onClick={() => setCurrent(p)}>
        <span>{i + 1}</span>{p.name}
      </button>)}
    </nav>
    {current
      ? <Panel key={current.id} place={current} close={() => setCurrent(null)} />
      : <div className="bp-hint"><MapPin size={15} /> {tr("Apasă pe un punct de pe hartă. Rotița mouse-ului face zoom unde e cursorul.")}</div>}
  </div>;
}
